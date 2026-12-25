# Gradient Psychology Presets (CSS Custom Properties)

> **Important:** Gradients are for subtle **brand surfaces and atmospheric tinting**, NEVER a substitute for real photography or product imagery (see [30k-website-rules.md](30k-website-rules.md)).

```css
/* 1. WARM — peach / coral / rust on cream */
.gk-grad-warm {
  --gk-grad-base: #fcf6ef;
  --gk-grad-stop-1: #f9d8c2;
  --gk-grad-stop-2: #e89b78;
  --gk-grad-stop-3: #a84d32;
  --gk-grad-text: #2a1812;
  background: radial-gradient(120% 90% at 18% 15%, var(--gk-grad-stop-1) 0%, transparent 58%),
              radial-gradient(100% 80% at 88% 82%, var(--gk-grad-stop-2) 0%, transparent 60%),
              var(--gk-grad-base);
  color: var(--gk-grad-text);
}

/* 2. TRUSTWORTHY — turquoise / teal / navy on mint-ice */
.gk-grad-trust {
  --gk-grad-base: #f0f7f7;
  --gk-grad-stop-1: #bfe7e2;
  --gk-grad-stop-2: #3b8ea5;
  --gk-grad-stop-3: #14364a;
  --gk-grad-text: #0f2430;
  background: radial-gradient(120% 90% at 20% 20%, var(--gk-grad-stop-1) 0%, transparent 58%),
              radial-gradient(90% 80% at 85% 78%, rgba(59, 142, 165, 0.28) 0%, transparent 62%),
              var(--gk-grad-base);
  color: var(--gk-grad-text);
}

/* 3. EXPENSIVE — oatmeal / taupe / charcoal on ivory */
.gk-grad-expensive {
  --gk-grad-base: #f7f4ee;
  --gk-grad-stop-1: #e4ddd0;
  --gk-grad-stop-2: #a89f91;
  --gk-grad-stop-3: #2b2926;
  --gk-grad-text: #1c1a18;
  background: radial-gradient(120% 90% at 15% 15%, var(--gk-grad-stop-1) 0%, transparent 60%),
              radial-gradient(100% 80% at 90% 85%, rgba(168, 159, 145, 0.28) 0%, transparent 62%),
              var(--gk-grad-base);
  color: var(--gk-grad-text);
}

/* 4. FUTURISTIC — sky blue / lilac / electric blue on ice */
.gk-grad-futuristic {
  --gk-grad-base: #f3f6fc;
  --gk-grad-stop-1: #cfe2ff;
  --gk-grad-stop-2: #d8ccf8;
  --gk-grad-stop-3: #2563eb;
  --gk-grad-text: #131c31;
  background: radial-gradient(120% 90% at 15% 18%, var(--gk-grad-stop-1) 0%, transparent 56%),
              radial-gradient(100% 80% at 85% 80%, rgba(216, 204, 248, 0.55) 0%, transparent 60%),
              var(--gk-grad-base);
  color: var(--gk-grad-text);
}
```

| Preset | Base | 3 Stops | Recommended Text | When to Use | When to Avoid |
|---|---|---|---|---|---|
| **Warm** | `#fcf6ef` | `#f9d8c2` / `#e89b78` / `#a84d32` | `#2a1812` | Bakeries, florists, hospitality, food, wellness | Cold fintech, cybersecurity, clinical tools |
| **Trustworthy** | `#f0f7f7` | `#bfe7e2` / `#3b8ea5` / `#14364a` | `#0f2430` | Healthcare, finance, B2B SaaS, education | Luxury fashion editorials, artisan craft |
| **Expensive** | `#f7f4ee` | `#e4ddd0` / `#a89f91` / `#2b2926` | `#1c1a18` | Architecture, fashion, jewelry, furniture, galleries | Playful kids apps, gaming dashboards |
| **Futuristic** | `#f3f6fc` | `#cfe2ff` / `#d8ccf8` / `#2563eb` | `#131c31` | Developer tools, hardware, spatial/research tools | Never default for unrelated businesses (avoid AI-slop purple/blue bias!) |
