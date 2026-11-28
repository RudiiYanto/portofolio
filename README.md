# Rudi Yanto — Portfolio

A buildless English portfolio. Serve this folder with a static HTTP server; no backend or package installation is required.

## Project navigation

The four Cover folders scroll to Work, restore the All filter, and select the matching project card. The selected card has a persistent colored outline and badge, with a short entrance animation when it reaches the viewport. Reduced-motion preferences are respected.

Work cards open a native dialog with the application’s purpose, workflow, capabilities, languages, frameworks, and architecture. Previous/Next controls browse the four descriptions. Escape, Close, or clicking the backdrop closes the dialog. Project cards do not navigate to external demos.

## Publication

Publish index.html, styles.css, script.js, assets/, and the images referenced by the HTML. Exclude .backup/ and published-demos/. GitHub Pages serves the portfolio from main / (root). The four application master folders are maintained separately and are not modified by portfolio updates.

## Checks

Run `node check.mjs` and `node demos/check.mjs`. Legacy standalone demos remain separate from the portfolio’s project navigation.

## Interface restrictions

The page suppresses the context menu, image dragging, and common Inspect, View Source, and Save Page shortcuts when the browser allows the event to be canceled. Normal selection, copying contact text, Copy Email, zoom, and keyboard navigation remain available. These are browser interaction deterrents, not access controls: public HTML, assets, and this public repository can still be downloaded, and browsers may reserve shortcuts or offer other ways to inspect a page. No credentials or private data should be placed in the published files.
