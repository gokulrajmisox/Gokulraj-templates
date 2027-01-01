// Page chrome shared by every world: failure-proof preloader, static poster fallback,
// cursor, magnetic buttons, collection navigator.
import { gsap } from 'gsap';
import { WORLDS } from './worlds.js';
import './ui.css';

const HARD_LOADER_CAP_MS = 15000;
const STALL_NOTICE_MS = 2500;
const EXIT_ANIM_CAP_MS = 1800;

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

export function inferWorldSlug() {
  if (typeof location === 'undefined') return null;
  const m = location.pathname.match(/\/examples\/([^/]+)\/?/);
  return m ? m[1] : null;
}

/**
 * Dismiss any loader immediately and display the world's static poster behind the real HTML content.
 * Used for prefers-reduced-motion, missing WebGL, or user-chosen static recovery after critical errors.
 */
export function activateStaticPoster({ slug = inferWorldSlug(), reason = 'static', theme = 'dark' } = {}) {
  const base = import.meta.env.BASE_URL;
  document.documentElement.classList.add('tw-static-fallback');
  document.documentElement.dataset.fallbackReason = reason;

  // Remove any active loader overlays immediately.
  document.querySelectorAll('.loader, .tw-loader-error').forEach(node => node.remove());

  const world = WORLDS.find(w => w.slug === slug) || WORLDS[0];
  if (world && !document.querySelector('.tw-static-poster')) {
    const poster = document.createElement('div');
    poster.className = 'tw-static-poster';
    poster.setAttribute('aria-hidden', 'true');
    const img = document.createElement('img');
    img.src = `${base}img/index/${world.slug}.webp`;
    img.alt = '';
    img.decoding = 'async';
    poster.appendChild(img);
    document.body.prepend(poster);
  }

  if (!document.querySelector('.tw-static-badge')) {
    const badge = document.createElement('div');
    badge.className = 'tw-static-badge';
    badge.setAttribute('role', 'status');
    badge.textContent = reason === 'no-webgl'
      ? 'Static view · WebGL unavailable'
      : reason === 'reduced-motion'
        ? 'Static view · Reduced motion'
        : 'Static view';
    document.body.appendChild(badge);
  }

  if (slug && WORLDS.some(w => w.slug === slug) && !document.querySelector('.tw-nav')) {
    worldNav(slug, { theme });
  }
}

/**
 * Preloader bound to an Assets instance.
 * Guarantees:
 * - Real progress (loaded/total) + stall status ("Waiting on <asset>")
 * - Never blocks longer than maxWaitMs (15s hard cap)
 * - Critical failures show an accessible error + Retry + Static view panel
 * - Reduced-motion exits immediately without blocking animation
 */
export function preloader({ assets, el, onValue, minTime = 900, exit = null, maxWaitMs = HARD_LOADER_CAP_MS }) {
  const t0 = performance.now();
  const reduced = prefersReducedMotion();
  let shown = 0;
  let metaEl = null;
  let finishPromise = null;
  const state = { done: false, failed: false };

  if (el && !el.querySelector('.tw-loader-meta')) {
    metaEl = document.createElement('p');
    metaEl.className = 'tw-loader-meta';
    metaEl.setAttribute('aria-live', 'polite');
    el.appendChild(metaEl);
  } else if (el) {
    metaEl = el.querySelector('.tw-loader-meta');
  }

  const updateMeta = () => {
    if (!metaEl || state.done || state.failed) return;
    const st = assets?.getStatus ? assets.getStatus() : { loaded: 0, total: 0, waitingOn: null, stalledMs: 0 };
    const countLabel = st.total > 0 ? `${st.loaded} / ${st.total} assets` : '';
    if (st.stalledMs >= STALL_NOTICE_MS) {
      if (st.waitingOn) {
        metaEl.textContent = `Waiting on ${st.waitingOn}${countLabel ? ` (${countLabel})` : ''}`;
      } else if (st.total > 0 && st.loaded >= st.total) {
        metaEl.textContent = `Preparing scene (${countLabel})`;
      } else {
        metaEl.textContent = countLabel ? `Loading (${countLabel})` : 'Loading scene…';
      }
    } else if (countLabel) {
      metaEl.textContent = countLabel;
    }
  };

  const cleanupListeners = () => {
    clearTimeout(hardTimer);
    clearInterval(metaTimer);
    window.removeEventListener('unhandledrejection', onFatalRejection);
    window.removeEventListener('error', onFatalError);
  };

  const showError = (title, detail) => {
    if (state.done || state.failed) return;
    state.failed = true;
    cleanupListeners();
    if (el) el.style.display = 'none';

    const existing = document.querySelector('.tw-loader-error');
    if (existing) existing.remove();

    const wrap = document.createElement('div');
    wrap.className = 'tw-loader-error';
    wrap.setAttribute('role', 'alert');
    wrap.innerHTML = `
      <div class="tw-loader-error-card">
        <h2>${title}</h2>
        <p>The interactive 3D scene could not finish loading. You can retry or continue in static view.</p>
        ${detail ? `<div class="tw-loader-error-detail"></div>` : ''}
        <div class="tw-loader-error-actions">
          <button type="button" class="tw-loader-btn tw-loader-btn--primary" data-tw-retry>Retry</button>
          <button type="button" class="tw-loader-btn" data-tw-static>Continue in static view</button>
        </div>
      </div>`;
    if (detail) wrap.querySelector('.tw-loader-error-detail').textContent = detail;
    wrap.querySelector('[data-tw-retry]').addEventListener('click', () => location.reload());
    wrap.querySelector('[data-tw-static]').addEventListener('click', () => {
      wrap.remove();
      activateStaticPoster({ reason: 'static-recovery' });
    });
    document.body.appendChild(wrap);
    wrap.querySelector('[data-tw-retry]')?.focus?.();
  };

  const assetErrorDetail = fallbackMsg => {
    const st = assets?.getStatus ? assets.getStatus() : null;
    if (st?.hasLfsPointerError) {
      return '3D model files are Git LFS pointers. Run "git lfs pull" in the repository to download real GLB assets.';
    }
    if (st?.failed?.length) {
      return st.failed[0].reason;
    }
    return fallbackMsg;
  };

  const onFatalRejection = ev => {
    if (state.done || state.failed) return;
    const raw = ev?.reason?.message || String(ev?.reason || 'Asset or scene initialization failed.');
    console.error('[dioramas] Critical boot failure:', ev?.reason);
    ev.preventDefault?.();
    showError('Unable to load 3D scene', assetErrorDetail(raw));
  };

  const onFatalError = ev => {
    if (state.done || state.failed) return;
    const raw = ev?.error?.message || ev?.message || 'Scene initialization error.';
    console.error('[dioramas] Critical runtime error during load:', ev?.error || ev);
    showError('Unable to load 3D scene', assetErrorDetail(raw));
  };

  window.addEventListener('unhandledrejection', onFatalRejection);
  window.addEventListener('error', onFatalError);

  const metaTimer = setInterval(updateMeta, 300);

  // Hard 15-second safety cap: never leave the user trapped on an infinite loader.
  const hardTimer = setTimeout(() => {
    if (state.done || state.failed) return;
    const st = assets?.getStatus ? assets.getStatus() : null;
    if (st?.hasCriticalFailure) {
      const firstErr = st.failed[0]?.reason || 'Critical 3D assets failed to load.';
      showError('Unable to load 3D scene', firstErr);
      return;
    }
    const waiting = st?.waitingOn ? ` (still waiting on ${st.waitingOn})` : '';
    console.warn(`[dioramas] Loader reached ${Math.round(maxWaitMs / 1000)}s safety cap${waiting} — entering scene.`);
    state.done = true;
    cleanupListeners();
    onValue?.(1);
    if (el) {
      el.style.transition = 'opacity 220ms ease-out';
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
      setTimeout(() => el.remove(), 240);
    }
  }, maxWaitMs);

  const tick = () => {
    if (state.done || state.failed) return;
    const target = assets?.progress ?? 0;
    shown += (target - shown) * (reduced ? 1 : 0.16);
    onValue?.(shown);
    updateMeta();
    requestAnimationFrame(tick);
  };
  tick();

  return {
    fail(err) {
      const msg = err?.message || String(err || 'Critical loading error.');
      showError('Unable to load 3D scene', msg);
    },
    async finish() {
      if (state.failed) return;
      if (finishPromise) return finishPromise;
      finishPromise = (async () => {
        const st = assets?.getStatus ? assets.getStatus() : null;
        if (st?.hasCriticalFailure) {
          const detail = st.hasLfsPointerError
            ? '3D model files are Git LFS pointers. Run "git lfs pull" in the repository to download real GLB assets.'
            : (st.failed[0]?.reason || 'Critical 3D assets failed to load.');
          showError('3D scene assets unavailable', detail);
          return;
        }

        const effectiveMin = reduced ? 0 : Math.min(minTime, 1200);
        const wait = Math.max(0, effectiveMin - (performance.now() - t0));
        if (wait > 0) await new Promise(r => setTimeout(r, wait));
        if (state.done || state.failed) return;

        state.done = true;
        cleanupListeners();
        onValue?.(1);

        if (!reduced && el) {
          // Race exit animation against a strict cap so slow WebGL frames never freeze loader dismissal.
          const anim = exit
            ? Promise.resolve(exit()).catch(() => {})
            : Promise.resolve(gsap.to(el, { autoAlpha: 0, duration: 0.75, ease: 'power2.inOut' })).catch(() => {});
          await Promise.race([anim, new Promise(r => setTimeout(r, EXIT_ANIM_CAP_MS))]);
        }
        el?.remove?.();
      })();
      return finishPromise;
    },
  };
}

/** Custom cursor: a dot plus a lagging ring that swells over interactive elements. */
export function cursor({ color = '#fff', blend = 'difference', size = 34, label = true } = {}) {
  if (prefersReducedMotion() || matchMedia('(pointer: coarse)').matches) return null;
  const root = document.createElement('div');
  root.className = 'tw-cursor';
  root.style.setProperty('--c', color);
  root.style.setProperty('--s', size + 'px');
  root.style.mixBlendMode = blend;
  root.innerHTML = '<div class="tw-cursor-ring"><span class="tw-cursor-label"></span></div><div class="tw-cursor-dot"></div>';
  document.body.appendChild(root);
  document.documentElement.classList.add('tw-has-cursor');
  const ring = root.firstElementChild, dot = root.lastElementChild, lab = ring.firstElementChild;
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y;
  addEventListener('pointermove', e => { x = e.clientX; y = e.clientY; }, { passive: true });
  const loop = () => {
    rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;
    requestAnimationFrame(loop);
  };
  loop();
  const api = {
    root,
    set(state, text = '') { root.dataset.state = state || ''; lab.textContent = label ? text : ''; },
  };
  document.addEventListener('pointerover', e => {
    const t = e.target.closest?.('a,button,[data-cursor]');
    if (t) api.set(t.dataset.cursor ?? 'link', t.dataset.cursorLabel ?? '');
  });
  document.addEventListener('pointerout', e => {
    const t = e.target.closest?.('a,button,[data-cursor]');
    if (t && !t.contains(e.relatedTarget)) api.set('');
  });
  return api;
}

/** Buttons that lean toward the pointer. */
export function magnetic(selector = '[data-magnetic]', strength = 0.35) {
  if (prefersReducedMotion() || matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll(selector).forEach(el => {
    const inner = el.querySelector('[data-magnetic-inner]') ?? el;
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: dx * strength, y: dy * strength, duration: 0.5, ease: 'power3.out' });
      if (inner !== el) gsap.to(inner, { x: dx * strength * 0.4, y: dy * strength * 0.4, duration: 0.5, ease: 'power3.out' });
    });
    el.addEventListener('pointerleave', () => {
      gsap.to([el, inner], { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' });
    });
  });
}

/** Small collection navigator pinned to a corner of every world. */
export function worldNav(slug, { theme = 'dark', corner = 'bl' } = {}) {
  const i = WORLDS.findIndex(w => w.slug === slug);
  const prev = WORLDS[(i - 1 + WORLDS.length) % WORLDS.length];
  const next = WORLDS[(i + 1) % WORLDS.length];
  const base = import.meta.env.BASE_URL;
  const nav = document.createElement('nav');
  nav.className = `tw-nav tw-nav-${theme} tw-nav-${corner}`;
  nav.setAttribute('aria-label', 'Twenty Worlds');
  nav.innerHTML = `
    <a class="tw-nav-home" href="${base}" title="All twenty worlds">
      <svg viewBox="0 0 20 20" aria-hidden="true"><g fill="currentColor">${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${1 + c * 3.8}" y="${2 + r * 4.4}" width="2.2" height="2.2" rx=".6" opacity="${(r * 5 + c) === i ? 1 : 0.38}"/>`).join('')).join('')}</g></svg>
    </a>
    <a href="${base}examples/${prev.slug}/" class="tw-nav-step" title="${prev.name}" aria-label="Previous world: ${prev.name}">‹</a>
    <span class="tw-nav-count">${String(i + 1).padStart(2, '0')}<em>/20</em></span>
    <a href="${base}examples/${next.slug}/" class="tw-nav-step" title="${next.name}" aria-label="Next world: ${next.name}">›</a>`;
  document.body.appendChild(nav);
  return nav;
}
