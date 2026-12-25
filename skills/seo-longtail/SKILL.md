---
name: seo-longtail
description: Google Search Console playbook for finding and fixing high-impression, low-CTR long-tail queries (8+ words) ranking at position 8–15 by strengthening existing pages with exact-question headings, direct 2-sentence answers, and FAQPage JSON-LD schema.
---

# SEO Long-Tail Query Playbook (Google Search Console)

Use this skill to turn **existing impressions** into qualified clicks on any template or live site in Gokulraj Templates that ships with SEO metadata — without creating thin duplicate pages or keyword-stuffing.

Copyable template checklist: [`references/template-seo-checklist.md`](references/template-seo-checklist.md).

## 6-Step Workflow

1. **Open Google Search Console** → **Performance** → **Search results**. Set date range to **Last 16 months**.
2. **Filter to long-tail queries (8+ words):**
   - Click **+ New** → **Query** → **Custom (regex)**
   - Paste:
     ```regex
     ^(\S+\s+){7,}\S+$
     ```
   - This matches only searches containing **8 or more whitespace-separated words**.
3. **Sort by Impressions descending.** Target rows where all three hold:
   - **High impressions** (site-relative: top quartile of filtered rows).
   - **CTR < 1%.**
   - **Average position 8–15** (bottom of page 1 / top of page 2 — one push from the top).
   *Diagnosis:* Google already considers the page relevant, but visitors don't see an immediate, exact answer to their question.
4. **Strengthen the existing ranking page** (for each target query cluster):
   - Add the exact query **word-for-word** as an `<h2>` or `<h3>` heading.
   - Answer it **directly in the first 2 sentences** underneath — zero preamble or fluff before the answer.
   - Preserve the rest of the page's design, structure, brand voice, and identity.
5. **Add `FAQPage` JSON-LD schema** for the added Q&A blocks wherever the template supports structured data:
   ```html
   <script type="application/ld+json">
   {
     "@context": "https://schema.org",
     "@type": "FAQPage",
     "mainEntity": [
       {
         "@type": "Question",
         "name": "Exact long-tail query here?",
         "acceptedAnswer": {
           "@type": "Answer",
           "text": "Direct two-sentence factual answer here."
         }
       }
     ]
   }
   </script>
   ```
6. **Re-check after 2–4 weeks:** Compare **impressions, CTR, and average position** per query against the baseline snapshot. Report exact before/after numbers — **never claim ranking or CTR wins without actual GSC data**.

## Hard Rules

- **Never keyword-stuff.** Use one exact-question heading per genuine query cluster; merge near-duplicate phrasings into the clearest single question.
- **Do not create new pages** for queries an existing page already ranks for — strengthen the ranking page directly.
- **Facts only.** Answers must be accurate and specific to the business. If answering a query requires facts the site does not have (pricing, policy, specs, timelines), **flag it for the owner** instead of inventing details.
- **Respect visual craft.** Style added FAQ/Q&A sections with the host template's existing typography and `Accordion` (`components/primitives/Accordion.tsx`) — never dump raw unstyled walls of text.
