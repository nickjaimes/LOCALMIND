# Wave Plan — LOCALMIND

This repo was Wave 1 of the multimodal foundations program.

Program plan: PROGRAM.md in the founder's workspace; Waves 2–3 cover the other repos in the program.

## Done in Wave 1

- Original pure-JS lexical retrieval core (`qa-core.js`): chunking, BM25-style scoring, top-k retrieval, extractive answers with citations. Works offline, in browser and Node.
- Browser demo (`index.html` + `app.js`): file picker and drag-drop for TXT/MD (native), PDF (pdf.js CDN), images (tesseract.js CDN).
- Original sample library plus a real sample PDF with extractable text.
- Node test harness: 6/6 passed on the sample questions.

## Next steps for this repo

- Verify the browser demo end-to-end on a phone and an old tablet, including PDF and image loading.
- Add an optional on-device embedding model only if it stays light and free.
- Cache the CDN libraries for offline reuse after first load.
