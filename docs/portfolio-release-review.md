# Teaching portfolio release review

## Changes from 2c774af

The published record had a Cambridge placement that the repository default lacked. A clean repository build changed the generated pages and résumé. The local default now includes that same record. The normal build still validates the snapshot, generates the one-page PDF and checks the committed files. A static release can link its own generated PDF even after a content edit. Studio suppresses an outdated default PDF for an edited draft and still respects a custom PDF.

At the time of review the public Supabase content, the local default and both production manifests had the same SHA-256 content digest, `875e06a769404964d11beaeb2c70328419425e83280c790f61696778ab61dc4c`. Each production host identified source `2c774afac8eb`. Both homepages used the primary Vercel canonical URL and lacked the direct PDF link.

Public pages open without signing in. They have no links to editing controls. The existing Studio route still verifies the configured owner before loading the editor. Server-side row and storage policies control writes independently of the navigation. No authentication or policy changes are part of this release.

The portrait-led opening gives the name more room beside the photograph at 390px than the alternative with a larger lesson sheet. Reading areas keep the existing local Manrope and project colours. The alternative and before/after screenshots stay out of the public application.

## Evidence and media

- The [assessment report](../assets/evidence/diagnostic-assessment-report-and-tests.pdf), pages 4 and 9–12, supports the assessment sequence, means, individual comparisons and cautions. The table uses a common 80-mark scale.
- The [discipline report](../assets/evidence/classroom-discipline-action-research.pdf), pages 13–15, supports the observations and proposed changes to record keeping. It provides no measured effect size.
- The Democracy page remains a lesson plan. The gallery link points to a related plan and does not claim that the photographed activity was that lesson.
- A reading pack includes only files with explicit approval. Selection stays in the current page. Links and summaries come from the displayed records. Print or save through the browser.
- The existing internship film has four jump points and English captions describing the music and visible activities. Changing the file removes these annotations until the replacement is reviewed.
- No additional classroom images, private source documents, sign-in data or new third-party services are included.

## Review and recovery

1. Run `npm ci`, `npm run build`, `npm run lint`, `npm test` and the palette, recruiter, browser, identity, performance and accessibility scripts in package.json. Check that regenerating pages, styles, metadata and the PDF leaves a clean diff.
2. Inspect Home, the two reports under Teaching Evidence, the résumé PDF, Contact and the teaching film on the preview. Compare the preview's `release.json` to the reviewed source and published digest. The public canonical stays on Vercel. LinkedIn can restrict automated requests.
3. Check Owner Studio with simulated responses for a stale record, a failed save and different deployed content. A matching digest confirms content on that host only. A successful save does not confirm a new deployment.
4. After approval and successful review, merge and check the primary and backup host manifests, route links and résumé again. GitHub Pages checks for published content on its schedule. Verify Vercel separately.
5. For a faulty deployment, restore the previous known-good Vercel deployment and revert the merge through a reviewed pull request. Run the Pages workflow and verify both manifests again. No database rollback is required for these source changes. If the published record has since changed, review it separately before any data recovery.
