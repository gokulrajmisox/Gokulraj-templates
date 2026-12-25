# Template SEO Long-Tail Audit Checklist

Copy this checklist into any site/template project that ships SEO metadata.

## 1. Baseline Snapshot (Before Edits)
- [ ] Exported Google Search Console → Performance → Search results (**Last 16 months**)
- [ ] Applied custom query regex filter: `^(\S+\s+){7,}\S+$`
- [ ] Sorted by **Impressions** descending
- [ ] Recorded baseline date, top-quartile impression threshold, and target query list:

| Target Query (8+ words) | Ranking URL | Baseline Impressions | Baseline CTR | Baseline Position | Needs Owner Fact? |
|---|---|---:|---:|---:|:---:|
| _(paste query)_ | _(/path)_ | _0_ | _0.0%_ | _0.0_ | _No / Yes_ |

## 2. On-Page Updates
- [ ] Merged near-duplicate queries into one clear heading per cluster (no keyword stuffing)
- [ ] Did **not** create new competing pages for already-ranking queries
- [ ] Added each target query word-for-word as an `<h2>` or `<h3>` on the ranking page
- [ ] Answered directly in the **first 2 sentences** with zero fluff
- [ ] Flagged any missing business facts instead of inventing answers
- [ ] Preserved host page design system, layout rhythm, and brand identity
- [ ] Added valid `FAQPage` JSON-LD matching the exact visible Q&A text (verified with Google Rich Results Test when available)

## 3. 2–4 Week Post-Change Check
- [ ] Re-exported the same filtered query list after **2–4 weeks**
- [ ] Recorded before/after Impressions, CTR, and Average Position honestly — zero unverified win claims
