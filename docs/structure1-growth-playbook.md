# Structure1 Builds — DFW growth and website quality

## Business context and local search rollout

Structure1 serves Dallas–Fort Worth for patio covers, concrete and outdoor living. Use the service pages for service intent, `/service-areas` as the DFW coverage hub, city guides for distinct local intent, and original project pages as proof. Do not add city × service permutations. The current inventory has 10 city guides and 21 communities in the service area list; a city mention does not establish an office, an indexed page, or a rank.

1. **Strengthen first:** Dallas and Fort Worth for metro reach; Plano and McKinney have named local projects ready to link; add documented Frisco and Prosper jobs. Keep the existing Arlington, Allen, Carrollton and Flower Mound guides current. Score service/city pairs using Search Console impressions/clicks, project evidence, and production capacity before changing priorities.
2. **Next candidates:** Richardson already appears in the service list; Highland Park and University Park require coverage confirmation. Use official municipal guidance plus local project or customer evidence, practical scope details, and a direct estimate path. Check [Richardson's patio cover permit guide](https://www.cor.net/departments/building-inspection/residential/permit-types/patio-cover) and [Highland Park's permit portal](https://www.hptx.org/583/Online-Permits-Inspections). Timelines or requirements vary by scope and jurisdiction.
3. **Broader coverage:** Evaluate Irving, Lewisville, Mansfield (already listed), and Southlake, Coppell, Grapevine, Little Elm, Celina, The Colony, Keller, Rockwall after operations confirms coverage. The catalog already has named work in Lewisville, Watauga and Forney; link proof before creating new guides. Sample local competitors per service/city, then prioritize using 90-day nonbranded query data, public demographics and drive times, local demand, proof availability, and booked site walks. Expansion priorities are hypotheses until validated. No thin or duplicated city pages ([Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies)).

## Reviews and identity

Do not feature Aribah or SouthernSauceBoss in website testimonials. A candidate needs its original link or owner-provided original record, exact quote and rating, author/account identity and approval to republish, and verified project/location if shown. Keep consent records outside the public repo. No synthetic quotes, copied names from unverified snippets, or rating/count inferred from a hand-picked set. Do not use self-serving LocalBusiness review markup ([Google review guidance](https://developers.google.com/search/docs/appearance/structured-data/review-snippet)). Verify business hours and whether the mailing address serves customers before editing Maps or organization schema.

## Analytics and conversion verification

| Signal | What counts | Verification |
|---|---|---|
| Discovery | Search impressions/clicks and GBP actions | Search Console and GBP Performance; analyze brand vs nonbrand, query, page and device |
| Intent | CTA use, form start, telephone tap | Browser and sanctioned debug tools; never count a tap as a connected call |
| Estimate lead | One confirmed accepted submission; no lead on validation, failure, timeout or opening a thank-you page | Mock success/error/retry locally. With approval, use one clearly tagged test per distinct production delivery path and reconcile platform receipt, notification and CRM |
| Lead quality | Qualified/unique inquiry, booked site walk, won job | CRM dispositions, duplicates excluded, measured by source and city |
| Paid attribution | Cost per qualified lead/site walk and won revenue where joined reliably | Use authorized GA4/Ads and Meta access; check consent, event mapping, event-ID dedupe if browser and server both send, attribution windows and click-ID handling |

Current code sends Meta `Lead` after a successful HTTP response and `Contact` on a phone tap; supported first-touch source fields accompany the form. Verify actual delivery and Meta receipt separately. Do not add new tags, server events, call forwarding, or consent behavior without confirming intended accounts and privacy requirements. No contact details in general analytics; do not record test leads as real leads. Keep GA4/Ads, Meta CAPI, and CRM status as unverified until checked in the intended accounts. No passwords, tokens or personal submissions in logs.

## Release checklist

- [ ] Build, lint, unit and browser suites; keyboard/focus, representative mobile and desktop, and reduced-motion behavior.
- [ ] Crawl every public route in sitemap: HTTP 200, titles/descriptions, canonical, index directives, one H1, alt text quality and broken internal links; check 404 and redirects separately. Eligibility does not prove indexing.
- [ ] Log lab setup and Lighthouse findings. Aim for Performance/Accessibility/Best Practices 95+, SEO 100 where achievable. Field p75 targets: LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1, split by device ([Web Vitals](https://web.dev/articles/vitals)). Do not infer field performance from lab tests.
- [ ] Protect design and real project media: defer below-fold requests; verify cache, response times, headers, accessibility, JS errors and no overflow. Check form failure/retry/double submit and tracking independently of production inbox delivery.
- [ ] Release only after owner approval; verify deployed revision, exact routes, form and analytics evidence, and note rollback. Publish a report separating code changes, lab results, field results, and unresolved access.

## Change log and verified lessons

- First DFW growth draft: existing city guides retained; service-area hub surfaces existing community coverage and named projects in Watauga, Lewisville and Forney. Patio Covers hero now links to the existing preselected estimate offer; mobile regression checks ensure UTMs survive the transition.
- Reels: defer poster and video until near the viewport; do not translate reduced initial requests into an assumed Lighthouse/field win. Keep the original reel framing and verify behavior when scrolled.
- Reviews: replace five hardcoded quotes without documented sources with two owner-approved, source-verified Google reviews on the homepage. Preserve exact quotes, names and individual ratings, link to the source profile, and do not infer the reviewer's city or publish a curated aggregate. Aribah and SouthernSauceBoss are excluded from website testimonials.
- Validation: production build, lint, 93 unit tests and 37 browser checks passed locally. All 47 sitemap pages returned 200 with matching canonicals, one H1 and unique titles/descriptions. No failed requests among 58 distinct internal link targets found in sitemap HTML (HTTP route checks, not an audit of every anchor fragment).
- Before/after lab check: 3 fresh Chrome mobile-emulated loads per target, 390 × 844 at DPR 2, third-party origins blocked, no throttling, Resource Timing sampled 1.8 seconds after load and before scrolling. Live site requested 3 reel posters per run (340,253 bytes transferred); local production build requested 0. The draft browser regression also confirms the first poster and video are activated on scroll. This comparison measures the specific deferred assets, not CDN speed, Lighthouse or field Web Vitals.
- Analytics tests intercepted form endpoints and Meta. No actual production test lead, inbox/CRM receipt, ad-account conversion, or field metrics verified. No production or account changes in this draft.
