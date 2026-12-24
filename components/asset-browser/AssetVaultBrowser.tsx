"use client";

/**
 * Gokulraj Templates — Searchable 3D Asset Vault Browser
 *
 * Uses lazy-loaded thumbnail grids (paginated) and mounts AT MOST ONE WebGL viewer
 * inside a modal dialog on demand — never spawns 1,000 WebGL contexts simultaneously.
 *
 * Origin: Original MIT implementation
 */

import React, { useMemo, useState } from "react";
import { SmartModelViewer } from "../model-viewer/SmartModelViewer";

export interface VaultIndexEntry {
  id: string;
  n: string; // name
  c: string; // category
  s: string; // source
  f: string; // format
  l: string; // license
  ls: string; // licenseStatus
  sz: number | null; // fileSizeBytes
  p: number | null; // polycount
  a: number; // animated (0 | 1)
  u: string | null; // modelUrl
  lp: string | null; // localPath
  t: string; // thumbnailUrl
  cr: string; // creator
  su: string; // sourceUrl
  tg: string[]; // tags
}

export interface AssetVaultBrowserProps {
  entries: VaultIndexEntry[];
  pageSize?: number;
}

function formatSize(bytes: number | null) {
  if (!bytes) return "—";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function AssetVaultBrowser({ entries, pageSize = 24 }: AssetVaultBrowserProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [license, setLicense] = useState("all");
  const [maxMb, setMaxMb] = useState(0);
  const [animatedOnly, setAnimatedOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<VaultIndexEntry | null>(null);
  const [wireframe, setWireframe] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = useMemo(() => [...new Set(entries.map((e) => e.c))].sort(), [entries]);
  const licenses = useMemo(() => [...new Set(entries.map((e) => e.l))].sort(), [entries]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return entries.filter((e) => {
      if (category !== "all" && e.c !== category) return false;
      if (license !== "all" && e.l !== license) return false;
      if (animatedOnly && !e.a) return false;
      if (maxMb > 0 && e.sz && e.sz > maxMb * 1024 * 1024) return false;
      if (q) {
        const hay = `${e.n} ${e.c} ${e.cr} ${e.s} ${e.tg.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [entries, query, category, license, animatedOnly, maxMb]);

  const visible = filtered.slice(0, page * pageSize);

  const copy = async (text: string, tag: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(tag);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <section aria-label="3D Asset Vault Browser">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))",
          gap: "0.75rem",
          marginBottom: "1.25rem",
        }}
      >
        <input
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          placeholder="Search 3,000+ models..."
          aria-label="Search 3D models"
          style={{ padding: "0.6rem 0.85rem", borderRadius: 8, border: "1px solid rgba(20,20,19,0.2)" }}
        />
        <select value={category} onChange={(e) => { setCategory(e.target.value); setPage(1); }} aria-label="Filter by category">
          <option value="all">All categories ({categories.length})</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={license} onChange={(e) => { setLicense(e.target.value); setPage(1); }} aria-label="Filter by license">
          <option value="all">All licenses</option>
          {licenses.map((l) => <option key={l} value={l}>{l}</option>)}
        </select>
        <select value={maxMb} onChange={(e) => { setMaxMb(Number(e.target.value)); setPage(1); }} aria-label="Filter by max file size">
          <option value={0}>Any file size</option>
          <option value={2}>Under 2 MB</option>
          <option value={5}>Under 5 MB</option>
          <option value={15}>Under 15 MB</option>
        </select>
        <label style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem", fontSize: "0.88rem" }}>
          <input type="checkbox" checked={animatedOnly} onChange={(e) => { setAnimatedOnly(e.target.checked); setPage(1); }} />
          Animated only
        </label>
      </div>

      <p style={{ fontSize: "0.86rem", color: "#5a5750", marginBottom: "1rem" }}>
        Showing {visible.length} of {filtered.length} matching models
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
        {visible.map((m) => (
          <article
            key={m.id}
            style={{
              border: "1px solid rgba(20,20,19,0.12)",
              borderRadius: 12,
              overflow: "hidden",
              background: "#fff",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <img
              src={m.t}
              alt={m.n}
              loading="lazy"
              decoding="async"
              style={{ width: "100%", aspectRatio: "4 / 3", objectFit: "cover", background: "#f3f2ef" }}
            />
            <div style={{ padding: "0.85rem", display: "flex", flexDirection: "column", gap: "0.35rem", flex: 1 }}>
              <strong style={{ fontSize: "0.95rem" }}>{m.n}</strong>
              <span style={{ fontSize: "0.75rem", color: "#5a5750", fontFamily: "ui-monospace, monospace" }}>
                {m.c} · {m.f} · {m.l} · {formatSize(m.sz)}
              </span>
              <button
                type="button"
                onClick={() => { setSelected(m); setWireframe(false); }}
                style={{
                  marginTop: "auto",
                  padding: "0.45rem 0.75rem",
                  borderRadius: 8,
                  border: "1px solid #141413",
                  background: "#141413",
                  color: "#f7f5f0",
                  cursor: "pointer",
                  fontSize: "0.82rem",
                }}
              >
                Inspect 3D
              </button>
            </div>
          </article>
        ))}
      </div>

      {visible.length < filtered.length && (
        <div style={{ marginTop: "1.5rem", textAlign: "center" }}>
          <button
            type="button"
            onClick={() => setPage((p) => p + 1)}
            style={{ padding: "0.65rem 1.4rem", borderRadius: 9999, border: "1px solid #141413", background: "transparent", cursor: "pointer" }}
          >
            Load more models ({filtered.length - visible.length} remaining)
          </button>
        </div>
      )}

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Inspect ${selected.n}`}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(20,20,19,0.68)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "1rem",
            zIndex: 1000,
          }}
        >
          <div style={{ background: "#fff", borderRadius: 16, padding: "1.25rem", width: "min(760px, 100%)", maxHeight: "92vh", overflowY: "auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }}>
              <h2 style={{ margin: 0, fontSize: "1.2rem" }}>{selected.n}</h2>
              <button type="button" onClick={() => setSelected(null)} aria-label="Close preview">✕</button>
            </div>

            {selected.u ? (
              <SmartModelViewer
                url={selected.u}
                posterUrl={selected.t}
                title={selected.n}
                wireframe={wireframe}
                attribution={`Creator: ${selected.cr} · License: ${selected.l} · Source: ${selected.s}`}
              />
            ) : (
              <p style={{ padding: "1rem", background: "#f3f2ef", borderRadius: 8 }}>
                Local Git LFS asset: <code>{selected.lp}</code>. Pull LFS object or open source URL.
              </p>
            )}

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "0.85rem" }}>
              <button type="button" onClick={() => setWireframe((w) => !w)}>
                {wireframe ? "Solid material" : "Wireframe"}
              </button>
              {selected.u && (
                <button type="button" onClick={() => copy(selected.u!, "url")}>
                  {copiedId === "url" ? "Copied URL!" : "Copy model URL"}
                </button>
              )}
              {selected.u && (
                <button
                  type="button"
                  onClick={() =>
                    copy(
                      `<SmartModel modelUrl="${selected.u}" posterUrl="${selected.t}" title="${selected.n}" attribution="${selected.cr} (${selected.l})" />`,
                      "react"
                    )
                  }
                >
                  {copiedId === "react" ? "Copied React!" : "Copy React snippet"}
                </button>
              )}
              {selected.u && (
                <a href={selected.u} target="_blank" rel="noreferrer" style={{ padding: "0.35rem 0.6rem" }}>
                  Download ({selected.f})
                </a>
              )}
              <a href={selected.su} target="_blank" rel="noreferrer" style={{ padding: "0.35rem 0.6rem" }}>
                Original source ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AssetVaultBrowser;
