# Worked Example: Content-Preserving Redesign with UI Arsenal + 3D Vault + SmartImage

Suppose you are redesigning an **independent industrial design studio** website whose existing repo has:
- Hero headline + logo + product photo ✅
- About copy (photo missing) ⚠️
- 3 real portfolio projects with screenshots ✅
- Genuine client testimonials ✅
- Contact details ✅

## Step 1: Map Original Content (Rule #0)

| Original Slot | Destination | Asset Strategy |
|---|---|---|
| Brand name & logo | Header / Footer | Keep verbatim |
| Hero headline & photo | Template Hero | Keep verbatim |
| About section | Editorial Split | Keep copy verbatim; fetch context image via Openverse/Wikimedia (`"industrial design studio workbench natural light"`) |
| 3 Projects | `InteractiveCard` (`mode="image-reveal"`) | Keep real screenshots & links |
| Testimonials | Clean editorial quote list | Keep verbatim — never invent quotes |
| Hero CTA | `PremiumButton` (`variant="arrow-reveal"`) | Preserve destination href |

## Step 2: Select Optional Contextual 3D (Only If It Adds Value)

```bash
node scripts/search-registry.mjs --vault --category industrial --license CC0-1.0 --limit 5
```

## Step 3: Integrate with Zero Bloat

```tsx
import { GokulrajCursor } from "./components/cursors/GokulrajCursor";
import { PremiumButton } from "./components/buttons/GokulrajButtons";
import { InteractiveCard } from "./components/cards/GokulrajCards";
import { SmartImage } from "./components/smart-image/SmartImage";
import { SmartModel } from "./components/smart-model/SmartModel";

export function StudioPage({ original }: { original: any }) {
  return (
    <main>
      <GokulrajCursor mode="smooth-follow" accentColor={original.brandAccent} />
      <section>
        <h1>{original.heroHeadline}</h1>
        <SmartImage src={original.heroImageUrl} alt={original.heroImageAlt} aspectRatio="16 / 9" />
        <PremiumButton variant="arrow-reveal" accentColor={original.brandAccent}>
          {original.primaryCtaLabel}
        </PremiumButton>
      </section>
      <section>
        <SmartImage
          src={original.aboutImageUrl}
          fallbackSrc={original.verifiedFallbackAbout?.url}
          metadata={original.verifiedFallbackAbout}
          showAttribution
          alt="Studio workbench"
          placeholderLabel="Studio photograph"
        />
      </section>
      <section>
        {original.projects.map((p: any) => (
          <InteractiveCard
            key={p.id}
            mode="image-reveal"
            title={p.title}
            description={p.summary}
            imageUrl={p.screenshotUrl}
            imageAlt={p.title}
          />
        ))}
      </section>
    </main>
  );
}
```
