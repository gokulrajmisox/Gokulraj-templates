// Asset loading with one shared progress stream, per-asset timeouts, LFS-pointer detection,
// real loaded/total counters, stall reporting, and graceful non-critical fallbacks.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';

export const BASE = import.meta.env.BASE_URL;
export const url = p => (p.startsWith('http') ? p : BASE + p.replace(/^\//, ''));

const LFS_PREFIX = 'version https://git-lfs.github.com/';
const DEFAULT_TIMEOUT_MS = 10000;

function isLfsPointerBuffer(buffer) {
  if (!buffer || buffer.byteLength > 1024 || buffer.byteLength < LFS_PREFIX.length) return false;
  const head = new TextDecoder('utf-8', { fatal: false }).decode(new Uint8Array(buffer, 0, Math.min(buffer.byteLength, 64)));
  return head.startsWith(LFS_PREFIX);
}

function makeFallbackTexture({ srgb = true, repeat = null, flipY = true } = {}) {
  // Neutral 1x1 pixel: flat normal (128, 128, 255) for linear normal maps, dark charcoal for albedo.
  const data = srgb ? new Uint8Array([36, 36, 40, 255]) : new Uint8Array([128, 128, 255, 255]);
  const t = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.flipY = flipY;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  t.needsUpdate = true;
  t.__fallback = true;
  return t;
}

function makeFallbackGltf(err, path) {
  const scene = new THREE.Group();
  scene.name = `fallback:${path}`;
  return {
    scene,
    scenes: [scene],
    animations: [],
    cameras: [],
    asset: {},
    __fallback: true,
    __error: err,
  };
}

/**
 * Wait for fonts with a hard timeout so blocked/offline Google Fonts can never stall a loader.
 */
export function waitForFonts(specs = [], timeoutMs = 2000) {
  if (typeof document === 'undefined' || !document.fonts) return Promise.resolve();
  const tasks = specs.length
    ? specs.map(s => (Array.isArray(s) ? document.fonts.load(...s) : document.fonts.load(s)).catch(() => null))
    : [document.fonts.ready.catch(() => null)];
  return Promise.race([
    Promise.all(tasks),
    new Promise(r => setTimeout(r, timeoutMs)),
  ]).catch(() => {});
}

export class Assets {
  constructor(onProgress, { timeout = DEFAULT_TIMEOUT_MS } = {}) {
    this.manager = new THREE.LoadingManager();
    this.timeout = timeout;
    this.progress = 0;
    this._listeners = onProgress ? [onProgress] : [];
    // Byte-weighted progress: GLBs dominate load time, so count bytes where the server reports them.
    this._bytes = new Map();
    this._active = new Map(); // key -> { path, kind, startedAt }
    this.failed = [];
    this.manager.onProgress = () => this._emit();
    this.gltfLoader = new GLTFLoader(this.manager);
    this.gltfLoader.setMeshoptDecoder(MeshoptDecoder);
    this.tex = new THREE.TextureLoader(this.manager);
    this.cache = new Map();
    this._pending = 0;
    this._done = 0;
    this._modelTotal = 0;
    this._modelFailed = 0;
    this.lastActivityAt = performance.now();
  }

  get total() { return this._pending; }
  get loaded() { return this._done; }
  get allModelsFailed() { return this._modelTotal > 0 && this._modelFailed >= this._modelTotal; }
  get hasLfsPointerError() { return this.failed.some(f => f.isLfsPointer); }
  get hasCriticalFailure() { return this.failed.some(f => f.critical) || this.allModelsFailed; }

  /** Name of the oldest still-pending asset (or null once all queued loads have settled). */
  getWaitingOn() {
    let oldest = null;
    for (const entry of this._active.values()) {
      if (!oldest || entry.startedAt < oldest.startedAt) oldest = entry;
    }
    return oldest ? oldest.path : null;
  }

  getStatus() {
    return {
      progress: this.progress,
      loaded: this._done,
      total: this._pending,
      failed: this.failed.slice(),
      waitingOn: this.getWaitingOn(),
      stalledMs: Math.max(0, performance.now() - this.lastActivityAt),
      allModelsFailed: this.allModelsFailed,
      hasCriticalFailure: this.hasCriticalFailure,
      hasLfsPointerError: this.hasLfsPointerError,
    };
  }

  onProgress(f) { this._listeners.push(f); }

  _emit() {
    this.lastActivityAt = performance.now();
    let loaded = 0, total = 0;
    for (const v of this._bytes.values()) { loaded += v.loaded; total += v.total || v.loaded || 1; }
    const byteP = total ? Math.min(loaded / total, 1) : 0;
    const countP = this._pending ? Math.min(this._done / this._pending, 1) : 1;
    this.progress = this._pending && this._done >= this._pending
      ? 1
      : Math.min(total ? (byteP * 0.8 + countP * 0.2) : countP, 1);
    for (const f of this._listeners) f(this.progress, this.getStatus());
  }

  _begin(key, path, kind) {
    this._pending++;
    if (kind === 'model') this._modelTotal++;
    this._bytes.set(key, { loaded: 0, total: 0 });
    this._active.set(key, { path, kind, startedAt: performance.now() });
    this._emit();
  }

  _finishOk(key) {
    const prev = this._bytes.get(key);
    if (prev) this._bytes.set(key, { loaded: prev.total || prev.loaded || 1, total: prev.total || prev.loaded || 1 });
    this._active.delete(key);
    this._done++;
    this._emit();
  }

  _finishErr(key, path, kind, err, critical) {
    const prev = this._bytes.get(key);
    if (prev) this._bytes.set(key, { loaded: prev.total || prev.loaded || 1, total: prev.total || prev.loaded || 1 });
    this._active.delete(key);
    this._done++;
    if (kind === 'model') this._modelFailed++;
    const isLfsPointer = Boolean(err?.isLfsPointer);
    this.failed.push({ path, kind, reason: err?.message || String(err), critical, isLfsPointer });
    this._emit();
  }

  async _fetchBufferWithProgress(u, key, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(new Error(`Timed out after ${Math.round(timeoutMs / 1000)}s`)), timeoutMs);
    try {
      const res = await fetch(u, { signal: controller.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status} loading ${u}`);
      const contentLength = Number(res.headers.get('content-length')) || 0;
      if (contentLength) this._bytes.set(key, { loaded: 0, total: contentLength });

      if (!res.body || typeof res.body.getReader !== 'function') {
        const buf = await res.arrayBuffer();
        this._bytes.set(key, { loaded: buf.byteLength, total: contentLength || buf.byteLength });
        this._emit();
        return buf;
      }

      const reader = res.body.getReader();
      const chunks = [];
      let received = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.byteLength;
        this._bytes.set(key, { loaded: received, total: contentLength || received });
        this._emit();
      }
      const out = new Uint8Array(received);
      let offset = 0;
      for (const c of chunks) { out.set(c, offset); offset += c.byteLength; }
      return out.buffer;
    } catch (e) {
      if (controller.signal.aborted) {
        const reason = controller.signal.reason;
        throw reason instanceof Error ? reason : new Error(`Timed out after ${Math.round(timeoutMs / 1000)}s loading ${u}`);
      }
      throw e;
    } finally {
      clearTimeout(timer);
    }
  }

  gltf(path, { critical = false, timeout = this.timeout } = {}) {
    const u = url(path);
    if (this.cache.has(u)) return this.cache.get(u);
    this._begin(u, path, 'model');

    const p = (async () => {
      try {
        const buffer = await this._fetchBufferWithProgress(u, u, timeout);
        if (isLfsPointerBuffer(buffer)) {
          const lfsErr = new Error(`Git LFS pointer stub found for "${path}" — run "git lfs pull" to download real 3D binaries.`);
          lfsErr.isLfsPointer = true;
          throw lfsErr;
        }
        const resourcePath = u.slice(0, u.lastIndexOf('/') + 1);
        const gltf = await new Promise((res, rej) => {
          const parseTimer = setTimeout(() => rej(new Error(`Timed out parsing "${path}"`)), timeout);
          this.gltfLoader.parse(
            buffer,
            resourcePath,
            g => { clearTimeout(parseTimer); res(g); },
            err => { clearTimeout(parseTimer); rej(err instanceof Error ? err : new Error(String(err))); },
          );
        });
        this._finishOk(u);
        return gltf;
      } catch (err) {
        this.cache.delete(u); // Allow clean retry on subsequent calls
        this._finishErr(u, path, 'model', err, critical);
        if (critical) throw err;
        console.warn(`[dioramas] Skipped failed model "${path}":`, err?.message || err);
        return makeFallbackGltf(err, path);
      }
    })();

    this.cache.set(u, p);
    return p;
  }

  texture(path, { srgb = true, repeat = null, flipY = true, critical = false, timeout = this.timeout } = {}) {
    const u = url(path);
    const key = `tex:${u}:${this._pending}`;
    this._begin(key, path, 'texture');

    return new Promise((res, rej) => {
      let settled = false;
      const doneFail = err => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        const e = err instanceof Error ? err : new Error(`Failed to load texture "${path}"`);
        this._finishErr(key, path, 'texture', e, critical);
        if (critical) { rej(e); return; }
        console.warn(`[dioramas] Skipped failed texture "${path}":`, e.message);
        res(makeFallbackTexture({ srgb, repeat, flipY }));
      };
      const timer = setTimeout(() => doneFail(new Error(`Timed out after ${Math.round(timeout / 1000)}s loading "${path}"`)), timeout);

      this.tex.load(
        u,
        t => {
          if (settled) { t.dispose?.(); return; }
          settled = true;
          clearTimeout(timer);
          if (srgb) t.colorSpace = THREE.SRGBColorSpace;
          t.flipY = flipY;
          if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
          t.anisotropy = 8;
          this._finishOk(key);
          res(t);
        },
        undefined,
        () => doneFail(new Error(`HTTP/decode error loading texture "${path}"`)),
      );
    });
  }

  hdr(path, { critical = false, timeout = this.timeout } = {}) {
    const u = url(path);
    const key = `hdr:${u}:${this._pending}`;
    this._begin(key, path, 'hdr');

    return new Promise((res, rej) => {
      let settled = false;
      const doneFail = err => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        const e = err instanceof Error ? err : new Error(`Failed to load HDR "${path}"`);
        this._finishErr(key, path, 'hdr', e, critical);
        if (critical) { rej(e); return; }
        console.warn(`[dioramas] Skipped failed HDR "${path}":`, e.message);
        res(null);
      };
      const timer = setTimeout(() => doneFail(new Error(`Timed out after ${Math.round(timeout / 1000)}s loading "${path}"`)), timeout);

      new RGBELoader(this.manager).load(
        u,
        t => {
          if (settled) { t.dispose?.(); return; }
          settled = true;
          clearTimeout(timer);
          t.mapping = THREE.EquirectangularReflectionMapping;
          this._finishOk(key);
          res(t);
        },
        e => {
          if (!settled && e && (e.loaded || e.total)) {
            this._bytes.set(key, { loaded: e.loaded || 0, total: e.total || e.loaded || 1 });
            this._emit();
          }
        },
        () => doneFail(new Error(`HTTP/decode error loading HDR "${path}"`)),
      );
    });
  }
}

/** First mesh in a glTF scene (Meshy exports a single textured mesh). */
export function firstMesh(root) {
  let m = null;
  root?.traverse?.(o => { if (!m && o.isMesh) m = o; });
  return m;
}

/**
 * Sample N points on a mesh surface, in the mesh's world space, with the texture colour at each point.
 * Returns { position: Float32Array(3N), normal, color, uv }.
 */
export function sampleSurface(mesh, count, { colors = true } = {}) {
  const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3), col = new Float32Array(count * 3), uvs = new Float32Array(count * 2);
  if (!mesh || !mesh.geometry?.attributes?.position) {
    col.fill(1);
    return { position: pos, normal: nor, color: col, uv: uvs };
  }
  mesh.updateMatrixWorld(true);
  const sampler = new MeshSurfaceSampler(mesh).build();
  const p = new THREE.Vector3(), n = new THREE.Vector3(), c = new THREE.Color(), uv = new THREE.Vector2();
  const nm = new THREE.Matrix3().getNormalMatrix(mesh.matrixWorld);
  let pixels = null, tw = 0, th = 0;
  const map = mesh.material?.map;
  if (colors && map?.image && map.image.width && map.image.height) {
    const img = map.image;
    tw = Math.min(img.width, 1024); th = Math.min(img.height, 1024);
    const cv = document.createElement('canvas'); cv.width = tw; cv.height = th;
    const cx = cv.getContext('2d', { willReadFrequently: true });
    cx.drawImage(img, 0, 0, tw, th);
    pixels = cx.getImageData(0, 0, tw, th).data;
  }
  for (let i = 0; i < count; i++) {
    sampler.sample(p, n, c, uv);
    p.applyMatrix4(mesh.matrixWorld);
    n.applyMatrix3(nm).normalize();
    pos.set([p.x, p.y, p.z], i * 3);
    nor.set([n.x, n.y, n.z], i * 3);
    uvs.set([uv.x, uv.y], i * 2);
    if (pixels) {
      const u = ((uv.x % 1) + 1) % 1, v = ((uv.y % 1) + 1) % 1;
      const x = Math.floor(u * (tw - 1)), y = Math.floor((map.flipY ? 1 - v : v) * (th - 1));
      const k = (y * tw + x) * 4;
      c.setRGB(pixels[k] / 255, pixels[k + 1] / 255, pixels[k + 2] / 255, THREE.SRGBColorSpace);
      col.set([c.r, c.g, c.b], i * 3);
    } else col.set([1, 1, 1], i * 3);
  }
  return { position: pos, normal: nor, color: col, uv: uvs };
}
