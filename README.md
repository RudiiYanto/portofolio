# Rudi Yanto — Portfolio

A buildless English portfolio with four browser demos. Serve this directory as static files; no backend or package installation is required.

## Local preview

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`. The cover folders and Work cards navigate directly, in the same tab, to the selected project’s public GitHub Pages demo.

## GitHub Pages

Publish `index.html`, `styles.css`, `script.js`, `demos/`, `assets/`, and all image assets referenced by the HTML. GitHub Pages can serve these files from the root of the selected branch. Exclude `.backup/` and `published-demos/`, which contain local working copies and publication checkouts. Project links point to the dedicated GitHub Pages demos. Local asset imports remain relative.

The demo page uses an `app` query parameter: `demos/index.html?app=email`, `hardware`, `labels`, or `refill`. Refreshing the demo restores the sample state. There are no accounts, production connections, or persistent visitor records. Unknown app names fall back to Email.

## Application flow and original source review

| Portfolio demo | Browser experience | Original application |
| --- | --- | --- |
| Email / Giken Cloud | Inbox and folders, message search, read/reply, draft editing, simulated send, archive/star/trash/restore | C# .NET 8 WinForms hosting an HTML interface in WebView2. IPC connects the interface to native services, MailKit and SQLite. Office preview and Windows integrations require native services. An HTML copy alone cannot send or retrieve real mail. |
| Hardware Management | Sample inventory, search/status filters, asset editing, maintenance status, equipment requests, approvals, activity | Next.js 16 + React 19 + TypeScript with server API routes and MySQL. The original needs a running Next.js server and database; GitHub Pages cannot execute its API routes. |
| Label System / Multi-Project Label Printing | Sample project/model and work-order selection, serial range validation, batch preview, generation history, reprint using existing serials, CSV export and browser printing | C# .NET 9 WPF with MySQL/SQLite, project-specific master data, generation/reprint validation, print files and Windows integrations. The demo's fictional serials and simplified labels are not production templates. |
| Material Refill Automation | Sample CSV inputs or local CSV uploads, part-number matching, unmatched-part review, line selection, optional 70/100-row padding, demo CSV export | C# .NET Framework 4.8 WinForms. The active form calls `Transformer.Transform`: Excel part list + loading CSV → part/designator and substitute/supplier resolution → refill CSV, with line selection, row padding and optional Bluetti format. The browser demo deliberately supports CSV templates and a simplified output schema rather than claiming identical production transformation. |

Source review covered project files, entry points, bridge/service boundaries, Hardware Management types/API routes, label workflow resources, and the refill form and transformer. No production applications, databases, environment files, or network shares were launched or copied into the portfolio.

To publish an actual production app later: host Hardware Management on a server that runs Next.js with a separate database; adapt the email native bridge into an authenticated web backend; port the WPF/WinForms interfaces and required services for label/refill workflows. Link to those deployed HTTPS endpoints only after they exist. Embedding an external hosted app also requires the app to allow framing; a local `D:` path cannot be opened by a visitor to GitHub Pages.

## Checks

Project covers in `assets/project-thumbnails/` are self-contained SVGs built around the current source identities: Giken Cloud's `brand-mail.png`, the Lucide Package mark used in Hardware Management's sidebar, PCBA Label System's `assets/app.png`, and the icon in Material Refill's form resources. Copies live in `assets/project-icons/`, with the Lucide license retained. Embedded PNG data in the SVGs avoids broken image dependencies on GitHub Pages. Covers are shown without cropping. Category badges use the ordered project numbers 1–4, while the footer reports the number of visible results.

```powershell
node check.mjs
node demos/check.mjs
```

The checks cover local assets, HTML/script references, animation behavior, CSV quoting and formula protection, refill matching/padding, label ranges, and the four demo destinations.

## Live project destinations

- [Hardware Management](https://rudiiyanto.github.io/hardware-management/)
- [Multi-Project Label Printing](https://rudiiyanto.github.io/print-label-system/)
- [Material Refill Automation](https://rudiiyanto.github.io/reffil-automation/)
- [Giken Cloud Email](https://rudiiyanto.github.io/email/)
