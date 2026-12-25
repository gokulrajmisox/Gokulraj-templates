# 10 Niche Implementation Hacks (Apply in ALL Templates)

1. **Disable submit + change label while request runs** — prevents double-submit/double-charge (`disabled={pending}`, `"Saving…"` / `"Placing order…"`).
2. **44px hit areas via pseudo-element (`inset: -10px`)** on compact icon buttons so visuals stay crisp without shrinking mobile tap targets:
   ```css
   .icon-btn { position: relative; }
   .icon-btn::after { content: ""; position: absolute; inset: -10px; }
   ```
3. **Dark-mode theme set in a blocking `<head>` script** — eliminates flash of wrong theme (FOUC) on refresh:
   ```html
   <script>
     (function(){try{var t=localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');document.documentElement.dataset.theme=t;}catch(e){}})();
   </script>
   ```
4. **Always declare `aspect-ratio` or `width` + `height` on every `<img>`/`<video>`** — eliminates Cumulative Layout Shift (CLS).
5. **Wrap inputs in `<form onSubmit>`** so pressing **Enter** submits natively without brittle keydown hacks.
6. **Set `scroll-margin-top` = sticky header height** on all anchored headings (`h2[id], h3[id], section[id] { scroll-margin-top: 84px; }`) so anchor jumps never hide titles under the bar.
7. **Validate on `blur` / `submit`; re-check on `change` only *after* an error has been shown** (`InlineValidation.tsx`) — never scold users mid-typing on their first pass.
8. **Failed requests show clear error + Retry button** — never leave an infinite spinner or blank screen.
9. **Toasts pause their auto-dismiss timer on `mouseenter` / `focusin`** so users can finish reading or clicking Undo.
10. **Include Open Graph image metadata (`og:image`, `og:title`, `og:description`)** on every shareable page.
