# Monitoring findings

- [x] Correct and verify the three outdated business names in homepage and About structured data.
- [x] Verify review count finding: false positive; prior conversation explicitly confirmed 29 in both homepage schemas.

# Current request

- [x] Center the portrait only on mobile on both homepages; move the phone block into the map column only on the Romanian desktop homepage, preserving the English phone position and mobile spacing; browser checks at 390/1024/1280 px and build pass.

- [x] Match the desktop map frame height to the portrait on both homepages and add 32 px right spacing only to the Romanian five-sentence paragraph; verified at 390/1024/1280 px with equal 396.03 px desktop heights, unchanged mobile layout and build OK.

- [x] Add the standard lawyer photo, bio and Google review block immediately after Despre autor on both complaint articles, preserving nofollow on every external link; verify mobile, desktop, tests and build.
- [x] Remove the visible publication date from both complaint article heroes, remove the secondary models link from the first hero and make its three primary actions full width on mobile; verify desktop, downloads, form, metadata, tests and build.
- [x] Apply the approved refinements to the two complaint articles: external nofollow, verbal and numeric wording, page keywords, beige actions and highlights, smooth same-page anchors; regenerate and verify the form, tests, build and browsers.
- [x] Add a calm, case-specific CTA to all ten representative cases, alternating phone, WhatsApp and contact form, and verify desktop, mobile, tests and build.

- [x] Add and verify direct PDF download for the Romanian compensation calculator.
- [x] Integrate schema-pagini-informative.ts on the sitemap, terms, GDPR and cookie pages; fix the sitemap page counter.
- [x] Integrate schema-en.ts on the 69 English pages and apply the three English link corrections.
- [x] Add the first-offense section to the Romanian drunk-driving page and align the solution list and FAQ answer.
- [x] Build the Romanian "Cazuri reprezentative" page and integrate it in the menu, footer, homepage, profile, sitemap and schema.
- [x] Request publication of the current version on the Lovable-managed URL and verify the page links in preview.
- [x] Remove the npm peer-dependency conflict (jest-dom 8 vs vitest 2) that made a clean npm install fail since the Cazuri reprezentative commit; clean npm and bun builds both produce the page.
- [x] Verify avocatpenalbucuresti.ro serves /cazuri-reprezentative (200), menu, footer, homepage, sitemap.xml and /harta-site.
- [x] Make the three WhatsApp case CTAs green with the WhatsApp glyph, matching the rest of the site; verified in browser on desktop and mobile.
- [x] Build /blog/plangere-penala and /blog/plangere-prealabila from the Plangeri package: verbatim texts, 32 downloads, sandboxed online complaint form (DOCX + PDF), three-month calculator, schema, sitemap, hub and 9 internal links; build, unit tests and browser tests (Chromium + WebKit, 360-1440 px) pass.
- [x] Verify on avocatpenalbucuresti.ro both URLs (200, canonical, index), /blog, /harta-site, sitemap.xml, homepage link, current generator fixes and all 32 downloads (status, SHA256, MIME, noindex). Rich Results Test and Schema.org Validator remained blocked by CAPTCHA.
- [ ] After this refinement commit reaches Netlify: verify the new nofollow attributes, page keywords, beige styling, smooth anchors and regenerated form on avocatpenalbucuresti.ro. Waits on the deploy that starts after this turn ends.
- [ ] After the hero refinement commit reaches Netlify: verify both heroes, the three mobile actions and preserved publication metadata on avocatpenalbucuresti.ro. Waits on the deploy that starts after this turn ends.
- [ ] After the author bio commit reaches Netlify: verify both author blocks, photos, review rows and Google Maps nofollow attributes on avocatpenalbucuresti.ro. Waits on the deploy that starts after this turn ends.
- [x] Hero contact block on both complaint articles: one block with two states (article text, then the owner's follow-up after a hero Word/PDF download), no duplicate message; unit tests and browser checks at 360/390/768/1440 px pass.
- [ ] After the hero contact block commit reaches Netlify: verify on avocatpenalbucuresti.ro the initial state, Word, PDF, repeated clicks, reload, tel link and no duplicates on both pages. Waits on the deploy that starts after this turn ends.
- [x] Hero actions on /blog/plangere-penala: one filled download button with a three-option list (Word, PDF, all 12 models) and an outline online-form button with its note; tests, browser checks at 360/390/768/1440 px and build.
- [ ] After the hero actions commit reaches Netlify: verify on avocatpenalbucuresti.ro the download list (open/close, Word, PDF, #modele), the online button and note, the three links in the served HTML and the single contact block. Waits on the deploy that starts after this turn ends.
- [x] Language switcher RO/EN in the header: beige active state, readable inactive state, accessible names starting with the visible text; axe (color-contrast, label-content-name-mismatch) clean at 1440 and 390 px on 7 pages.
- [ ] After the language switcher commit reaches Netlify: rerun the same axe checks on avocatpenalbucuresti.ro. Waits on the deploy that starts after this turn ends.
- [ ] Complaint-article event tracking (models list, downloads, online start, phone clicks): discussed, not implemented; waits on the user asking to resume it.
- [x] WhatsApp contact block at the end of the online filing section on /blog/plangere-penala (owner's text, exact wa.me link, rel without nofollow, AA green); tests, browser checks at 360/390/768/1440 px and build.
- [ ] After the WhatsApp block commit reaches Netlify: verify on avocatpenalbucuresti.ro its position, photo, link and presence in the served HTML. Waits on the deploy that starts after this turn ends.
- [ ] Verify live on avocatpenalbucuresti.ro the 43 wording corrections (36 in the two complaint articles, 7 in the online form) from /tmp/pairs.json-style old/new check, plus form export. Waits on the Netlify deploy that starts after this turn ends.
- [x] Calculator on /blog/plangere-prealabila: three calendar months moved past weekends and legal holidays (2026-2030), 2027 bridge days flagged as a possible extension, urgency indicator, permanent disclaimer and legal basis; unit tests, browser checks at 360/390/768/1440 px and build.
- [ ] After the calculator commit reaches Netlify: repeat the five owner scenarios, the disclaimer in the served HTML and the section title on avocatpenalbucuresti.ro. Waits on the deploy that starts after this turn ends.
- [x] Hero on /blog/plangere-prealabila: one download button with Word/PDF list, separate Calculează termenul action, full-width mobile actions and a beige deadline guidance paragraph; 121 tests, browser checks at 390/1440 px and the full build pass.
- [ ] After this hero commit reaches Netlify: verify on avocatpenalbucuresti.ro the Descarcă model list, both downloads, Calculează termenul, full-width mobile actions and the beige guidance paragraph. Waits on the deploy that starts after this turn ends.
- [x] Hero photo on both complaint articles: the lawyer portrait links to the homepage; 124 tests, browser checks at 390/1280 px (click reaches /, keyboard focus, no horizontal overflow) and the full build pass.
- [ ] After the hero photo link commit reaches Netlify: verify on avocatpenalbucuresti.ro that the portrait in both heroes links to the homepage and opens it in the same tab. Waits on the deploy that starts after this turn ends.
- [x] Hide the author line below the title only on mobile on both complaint articles; keep it and its /despre-mine link unchanged from md upward. 126 tests and browser checks at 390/1280 px pass.
- [ ] After this mobile author-line commit reaches Netlify: verify on avocatpenalbucuresti.ro that it is hidden on mobile and remains visible with its link on desktop. Waits on the deploy that starts after this turn ends.
- [x] Add the owner's exact author line immediately below the hero photo on mobile on both complaint articles, linking only the name to /despre-mine; desktop, photo link and all other content unchanged. 126 tests and browser checks at 390/1280 px pass.
- [ ] After the mobile photo-caption commit reaches Netlify: verify on avocatpenalbucuresti.ro the exact text, both links and unchanged desktop layout on both complaint articles. Waits on the deploy that starts after this turn ends.
- [x] Center only the first yellow phone button in the /blog/plangere-penala hero on mobile; preserve its size, icon, link, vertical position and desktop alignment. 127 tests and browser measurements at 390/1280 px pass; the other complaint page is unaffected.
- [ ] After this phone-button commit reaches Netlify: verify on avocatpenalbucuresti.ro its mobile centering and unchanged desktop alignment. Waits on the deploy that starts after this turn ends.
- [x] Replace every office address variant with the exact approved address and Google Maps link in visible content and JSON-LD; verified on all affected pages at 390 px and 1280 px, on 12 rendered JSON-LD routes, with 127 passing tests and build OK.
- [ ] Verify the new address and Google Maps link on avocatpenalbucuresti.ro after Netlify deploys this commit.

- [x] Reorganize the presentation below services on both homepages: two desktop columns, supplied map with quote below, compact mobile stack, all original content and links preserved; browser checks at 360/390/1280 px and tests pass, build OK. Google Maps satellite tiles were also confirmed visually in the desktop browser.
- [ ] Verify the Google Maps visual content and the new presentation on both published homepages after Netlify deploys this commit.

- [x] Build the 7 Romanian-only international criminal law pages from the approved document (verbatim text), link them in /servicii, footer, both sitemaps and JSON-LD, add the two sentences in the old pages; 144 tests, full build with SEO validation (152 routes), prerendered HTML compared with the document, Chromium at 390/1440 px with router journey and axe-core, all 10 external links confirmed.
- [ ] After Netlify deploys this commit: run `python3 /tmp/verify/static.py https://avocatpenalbucuresti.ro`-style checks on the 7 production URLs (real content, canonical, no noindex incl. X-Robots-Tag), /servicii, /harta-site, sitemap.xml and the live mobile view. Waits on the deploy that starts after this turn ends. Schema.org Validator and Google Rich Results Test could not be run from the sandbox.


- [x] Beige background (#faf0e6) on the "În ce situație te afli?" section of /servicii/drept-penal-international and /servicii/interpol; inner cards and text unchanged.

- [x] /servicii ItemList now generated from the same data as the visible cards (66 entries, same order, build check + vitest); WhatsApp text buttons moved to #147A3E / hover #106633 from one Tailwind definition. 147 tests, full build (0 SEO errors), Chromium + axe-core at 390/1440 px on 19 pages: no colour-contrast flag on any WhatsApp button.
- [ ] After Netlify deploys this commit: repeat the ItemList order and WhatsApp contrast checks on avocatpenalbucuresti.ro and report local vs LIVE in a table. Schema.org Validator could not be run from the sandbox.

- [x] 15 contextual internal links added on eight Romanian service pages (exact sentences and anchors from the owner's document); "Servicii conexe" on the six international subpages kept fixed. 164 tests, full build (0 SEO errors), before/after comparison of the prerendered pages, Chromium at 390/1440 px with axe-core.
- [ ] After Netlify deploys this commit: confirm on avocatpenalbucuresti.ro the 15 links in the served HTML and HTTP 200 without redirects for the six destinations.

- [x] Add "Drept penal internațional" to the Romanian main services menu immediately after "Măsuri preventive" and before "Criminalitate economică"; real mobile href links, prerendered closed desktop dropdown, low-height scrolling and one footer occurrence. 167 tests, full build with SEO validation, static HTML checks and Chromium desktop/mobile/low-height checks pass.
- [ ] After Netlify deploys this commit: verify on avocatpenalbucuresti.ro the desktop dropdown, prerendered header HTML, mobile navigation, single footer link and unchanged English menu. Waits on the deploy that starts after this turn ends.

- [x] Seven English international criminal law pages (pairs of the Romanian ones) built from `content/international-criminal-law/source.md`: routes, language pairs with reciprocal hreflang, English menu/footer entry, `/en/services` card, four contextual paragraphs on older English pages, sitemaps, schema-en. 188 tests, full build (159 routes, 0 SEO errors), static checks on `dist`, Chromium at 390/1440 px with axe-core.
- [ ] After Netlify deploys this commit: confirm on avocatpenalbucuresti.ro, for each of the seven `/en/services/*` URLs, HTTP 200 without redirect, own title/canonical, hreflang pair, full text without JavaScript, plus the menu entry, the card, sitemap.xml (159 URLs) and the four older pages. Waits on the deploy that starts after this turn ends.
- [ ] Not run from this environment: Schema.org Validator and Google Rich Results Test for the seven English pages.

# Keywords on international criminal law pages

- [x] Remove keywords only on the 14 RO/EN pages: 208 tests, full production build, all 160 prerendered pages compared (14 lose keywords only; 146 keep identical metadata), rendered bodies unchanged apart from existing random animation IDs; Chromium checks direct entry on all 14, language pairs, history, six contextual links and restoration on explicit/inherited/default pages pass.
- [ ] Verify the 14 production URLs after the saved commit reaches the existing Netlify deployment. All 14 currently return their own page with keywords still present; waits on the code transfer after this turn ends and Netlify deployment. No connected Netlify service is available here.
- [x] Build the 10 Romanian court defence pages (pillar + 9) from the approved document, the /servicii card and regrouping, RO menu and footer, 11 links in 9 old pages, schema, sitemaps; 273 tests, full build (169 routes, 0 errors), static checks on dist, Chromium at 1440 and 390 px with axe-core.
- [ ] After the court defence commit reaches Netlify: verify on avocatpenalbucuresti.ro the 10 URLs (200, full text without JavaScript, canonical, index, no keywords), /servicii, menu, footer, sitemap.xml (169), /harta-site (168), the 11 old-page links and the 14 international pages. Waits on the deploy that starts after this turn ends.
- [ ] Schema.org Validator and Google Rich Results Test for the 10 new URLs: not run (need the live URLs; previously blocked by CAPTCHA).

# Criminal trials and appeals (EN)

- [x] Ten English pages (pairs of the Romanian court defence pages) built from `content/criminal-trials-appeals/source.md`: routes, reciprocal language pairs, English menu/footer entry, `/en/services` first group renamed with four cards in a 2x2 grid, ten links in nine older English pages, sitemaps, schema-en, FAQ accordion. Owner confirmed the four restored article citations. 321 tests, full build (179 routes, 0 SEO errors), BeautifulSoup checks on `dist` (90 links = 47 + 43), Chromium at 390/1440 px with axe-core, 20 language switches, legal sources compared with the cited articles.
- [ ] After Netlify deploys this commit: confirm on avocatpenalbucuresti.ro each of the ten `/en/services/*` URLs (200 without redirect, own title/canonical, hreflang pair, full text without JavaScript), the ten Romanian pairs' hreflang, `/en/services`, menu, footer, sitemap.xml (179), `/harta-site` (178), `/en/sitemap` (95) and the nine older pages. Waits on the deploy that starts after this turn ends.
- [ ] Schema.org Validator and Google Rich Results Test for the ten English URLs: need the live URLs.

# Sentence enforcement and rehabilitation (RO)

- [x] Ten Romanian pages built from `content/executare-pedepse/sursa.md`: four calculators, isolated online rehabilitation form, 7 models in Word and PDF, fifth card on /servicii, RO menu and footer, ten links in eight older pages, schema, sitemaps. 428 tests, full build (189 routes, 0 errors), BeautifulSoup checks on `dist` (90 links = 42 + 48; 179 older pages compared), Chromium at 1440/390 px with axe-core, 14 downloads, form export while offline.
- [x] Live check of the ten URLs, files, form, menus and sitemaps: confirmed by the owner's audit of 29 December 2026.
- [ ] Schema.org Validator and Google Rich Results Test for the ten URLs: need the live URLs.
- [ ] Owner review: interface texts of the calculators and form, and the two JURIDICE.ro links (art. 161 and 91 Cod penal) that show an older form of the law.

# Corrections after the audit of 29 December 2026 (sentence enforcement, RO)

- [x] Rehabilitation form checks the term and the periods against the request date and marks drafts; 7 models rebuilt with separate rubrics, tick boxes, writing lines and annexes; audit wording on the ten pages. All tests, full build (189 routes, 0 errors), old and new builds compared (only the ten pages differ), form exported in Chromium at 1440/390 px.
- [ ] After Netlify deploys this commit: confirm on avocatpenalbucuresti.ro the new texts of the ten pages, the content of the 14 files and the form with fictitious data (12, 13 and 14 March 2029). Waits on the deploy that starts after this turn ends.
- [ ] Owner review of the wording that is not in the audit, highlighted in the review document in Files.

- [x] Build the 10 English "Sentence enforcement and rehabilitation" pages from the approved archive: verbatim texts, four calculators, isolated application form, 14 supplied Word/PDF files, card, menu, footer, language pairs, sitemaps, JSON-LD and ten links in the older pages; tests, full build (199 routes) and browser checks at 390/1440 px pass, all other pages unchanged.
- [ ] After Netlify deploys this commit ("verifică live"): on avocatpenalbucuresti.ro check the 10 pages (H1 and content, not only 200), 20 language switches, calculators, form, 28 downloads with headers and bytes, the three sitemaps (86/198/105/199), Schema.org Validator and Google Rich Results Test. Waits on the deploy that starts after this turn ends.

# Rehabilitation PDF pagination
- [x] Reproduce EN and RO exports with fictitious data; both could put only the final date/signature on page 3. Preserve Word and static-file baselines.
- [x] Implement isolated measured PDF pagination, grouped date/signature plus substantive tail, orphan/widow rules including blank-line paragraph separators; Word, complaint form and 28 static files unchanged.
- [x] Regression tests and full build pass (503 tests, 199 routes, 0 SEO errors); real PDFs inspected, Word/text parity checked for all 24 real browser exports and desktop/mobile/offline browser scenarios pass. Full-repository lint has 49 pre-existing errors; changed-file lint passes.
- [ ] Verify final planner byte-for-byte on avocatpenalbucuresti.ro after the existing Netlify flow publishes the final commit. The currently live version passed 12 standard/draft/long exports on desktop/mobile/offline; all 28 static downloads return 200 with the same text (EN files and RO PDFs byte-identical; RO DOCX packaging differs), but its generator differs from the final local version; no connected Netlify service can trigger the final deploy during this turn. Standard and draft sample PDFs prepared with fictional data.

# Infracțiuni contra patrimoniului (RO)
- [x] Ten Romanian pages from `content/patrimoniu/sursa.md` with the two approved corrections, theft calculator (two modes) and guide, ten downloads, full-width card in "Alte cauze penale", menu and footer, 12 sentences with 15 links on nine older pages. All tests, full build (209 routes, 0 errors), old and new builds compared (English content unchanged), Chromium at 1440/390 px with axe-core.
- [ ] After Netlify deploys this commit ("verifică live"): on avocatpenalbucuresti.ro check the ten pages (H1 and content, not only 200), 90 links, 15 editorial links, calculator, guide, ten downloads with headers, sitemaps (96/208/209), Schema.org Validator and Google Rich Results Test. Waits on the deploy that starts after this turn ends.
- [ ] Owner review: the added paragraph about Decizia ICCJ nr. 36/2024.

# Property crimes (EN)
- [x] Ten English pages from `content/property-crimes/source.md` (only the Criminal Code address changed to the version in force), paired both ways with the Romanian ones; two calculators, guide, ten supplied downloads, card, menu, footer, 14 paragraphs with 15 links on 11 older pages. 578 tests, full build (219 routes, 0 errors), old and new builds compared, Chromium at 1440/390 px with axe-core.
- [ ] After Netlify deploys this commit ("verifică live"): on avocatpenalbucuresti.ro check the ten pages (H1 and content, not only 200), 20 language switches, 90 + 15 links, tools, ten downloads with headers and checksums, totals 96/218/115/219, Schema.org Validator and Google Rich Results Test. Waits on the deploy that starts after this turn ends.

# Consultanță și asistență juridică penală (RO)
- [x] Ten Romanian-only pages from `content/consultanta/sursa.md`, two questionnaires and the request generator in isolated frames, eight supplied downloads, card, menu, footer, 15 links on 12 older pages, schema and sitemaps. All tests, full build (229 routes, 0 errors), old and new builds compared (English unchanged), Chromium at 1440/390 px with axe-core.
- [ ] After Netlify deploys this commit ("verifică live"): on avocatpenalbucuresti.ro check the ten pages (H1 and content, not only 200), 90 + 10 + 15 links, instruments, eight downloads with headers and checksums, totals 106/228/229 (EN 96/115), Schema.org Validator and Google Rich Results Test. Waits on the deploy that starts after this turn ends.
- [x] Three "Nu" answers in the questionnaires show no message of their own: confirmed as intended.

# Criminal law consultations and legal assistance (EN)
- [x] Ten English pages from `content/consultations/source.md` (only the Criminal Code address and the long dashes changed), paired both ways with the Romanian ones; two checklists and the request generator in isolated frames, eight supplied downloads, card, menu, footer, 15 links on 12 older pages. All tests, full build (239 routes, 0 errors), old and new builds compared, Chromium at 1440/390/320 px with axe-core.
- [ ] After Netlify deploys this commit ("verifică live"): on avocatpenalbucuresti.ro check the ten pages (H1 and content, not only 200), 20 language switches, 90 + 10 + 15 links, tools, eight downloads with headers and checksums, totals 106/238/125/239, Schema.org Validator and Google Rich Results Test. Same round: the Romanian consultation pages. Waits on the deploy that starts after this turn ends.
