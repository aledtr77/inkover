# Inkover

**Correction tape, but black: an installable app that covers the personal data in
PDF, Word and text documents. The document never leaves your computer.**

[Open and install the app](https://inkover.pages.dev) ·
[Report a bug](https://github.com/aledtr77/inkover/issues)

![An invented letter with names, addresses and codes covered, and the list of the data found beside it](docs/screenshot.png)

## What it does

1. You open a PDF, a Word file or a text.
2. The app finds names, places, addresses, phone numbers, emails, tax codes, IBANs
   and other codes, and covers them.
3. You check the list, uncover or add what you want, and save the copy.

The interface is in Italian or English, depending on the browser. The rules for codes
and addresses are written mainly for Italian documents.

## Always reread the copy

The app can miss something. Barcodes, QR codes, signatures, photos and scans are not
covered on their own: in a PDF you cover them by drawing a box. A person can also stay
recognisable without a name.

## Install it

Open the address above in Chrome or Edge and press **Prepara l'app** (Set up the app),
then **Installa l'app** (Install the app). The first time it downloads 153 MB; after
that it also works offline. Browsers that cannot install web apps can still use it in
a normal tab.

## How it works

- **Names and places** are found by a small language model,
  [DistilBERT multilingual NER](https://huggingface.co/Xenova/distilbert-base-multilingual-cased-ner-hrl),
  which runs on the processor through ONNX Runtime Web.
- **Data with a fixed format** is found by plain rules, in
  [personal-data-rules.js](src/document-cover/personal-data-rules.js).
- **The document** opens in a sandboxed frame whose policy closes the network. The
  window around it never receives the document.

## Run it on your computer

It needs Node.js 22.13 or later. The first build downloads the model and checks its
SHA-256; the model is not stored in this repository.

```bash
npm ci
npm start
```

Then open <http://localhost:5300>.

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the app in `dist/` |
| `npm test` | Checks the rules that decide what gets covered |
| `npm run test:browser` | Builds the app and drives it in Chrome, offline included |
| `npm run deploy` | Runs every check, then publishes to Cloudflare Pages |

`src/app` is the window, the installation and the offline part. `src/document-cover`
is the isolated page that opens and covers the document.

## Licence

The code is under the [MIT License](LICENSE). The model, PDF.js, the fonts and the
other libraries keep their own licences, which the build collects in
`document-cover/LICENSES.txt`.
