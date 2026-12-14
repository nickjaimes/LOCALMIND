# LOCALMIND

A fully browser-native multimodal AI system: PDFs, images, audio, video and text are handled entirely on the visitor's own device, with zero server cost and privacy by design.

## The QUENNE direction

This is the SG VAULT way in a new shape — the work happens on your own device and your files never leave it. It also fits SMART CONNECTIVITY: light doors that run in a browser, even where the signal is weak.

## Upstream credit

This foundation studies and prepares around an open-source work that is **not ours**:

- **Upstream project:** LocalMind (NakliTechie)
- **Upstream home:** https://github.com/NakliTechie/LocalMind
- **Upstream license:** MIT License

All credit for the upstream work belongs to its authors. No upstream code is copied into this repository, and nothing here presents their work as ours. Before any future use, the upstream license must be read and followed in full.

Ours vs upstream: `qa-core.js`, `index.html`, `app.js`, the sample documents, and the test harness in this repository are original work for this edition, written for QUENNE. They are not upstream LocalMind code.

## Status

**Working edition — small scale**

What works: a browser-native, fully client-side document Q&A demo. Load TXT/MD files natively, PDF files via pdf.js, and images via tesseract.js OCR; ask a question and get an extractive answer composed from the retrieved passages, with source citations shown.

How to run: open `index.html` in a browser, or serve this folder (for example `python3 -m http.server`) and open the page. The built-in sample library (disaster guide, QUENNE fleet note, healthy meals note) loads by default when the folder is served. A real sample PDF with extractable text is in `samples/sample-guide.pdf` for testing the PDF picker.

What was actually tested: the lexical core was tested in Node with `node test/run-tests.mjs` — 6 prepared questions against the sample documents, checking the expected document ranks in the top results and expected keywords appear. Real result: **6/6 passed**.

What needs internet on first load vs fully offline: the lexical engine (`qa-core.js`) works 100% offline with zero downloads — that is the guaranteed path, and it is what the Node test verified. PDF extraction (pdf.js) and image OCR (tesseract.js) are loaded from CDNs, so they need internet on first load. The browser demo, CDN loading, and OCR were not verified in the build VM (CPU-only, no browser test); only the Node-tested lexical core is the verified claim.

## In this repository

- `qa-core.js` — pure-JS retrieval core (chunking, BM25-style scoring, top-k retrieval, extractive answer with citations); works in browser and Node
- `index.html` + `app.js` — the demo page
- `samples/` — original sample documents, plus `sample-guide.pdf`
- `test/run-tests.mjs` — Node test harness
- `docs/FOUNDATION-NOTES.md` — founding notes
- `docs/WAVE-PLAN.md` — Wave 1 plan and next steps
- `LICENSE-NOTE.md` — whose words are whose, in plain language

---

*Founded by Nick Santiago · QUENNE Initiative · December 14, 2026. Working edition built December 15, 2026.*
