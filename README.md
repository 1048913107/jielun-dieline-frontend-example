# Jielun Dieline Library — Frontend Example

A small, dependency-free HTML, CSS and JavaScript example for a packaging-template catalogue.

**[Open the free dieline library →](https://www.isquare.xin/en/?utm_source=github&utm_medium=referral&utm_campaign=frontend_example)**

[简体中文说明](README.zh-CN.md) · [English website](https://www.isquare.xin/en/) · [简体中文网站](https://www.isquare.xin/zh-hans/) · [繁體中文網站](https://www.isquare.xin/zh-hant/)

## What this example does

- Presents six original, conceptual packaging illustrations in a responsive card grid.
- Filters cards by structure and searches names or English/Chinese keywords.
- Includes keyboard focus styles, labelled controls, a live result count and a reduced-motion preference.
- Links to the real online library, where users can choose a published dieline, adjust available dimensions, preview nesting and download DXF, SVG or layered PDF.

The website currently permits downloads without signing in. Model parameters and process layers vary by template; review dimensions, material, fit and manufacturing requirements before production.

## Run locally

Open `index.html` directly in a modern browser. No install, build step, external font, API key or account is needed for this example.

Alternatively, serve this folder with Python:

```sh
python -m http.server 8080
```

Then visit `http://localhost:8080`. Stop the local server with Ctrl+C.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Static content, links and original conceptual SVG illustrations |
| `styles.css` | Responsive layout and accessible focus states |
| `app.js` | Local search and category filtering |

Search and filtering operate on the cards already in the document. The example makes no background network requests. Links navigate to the website only when a user chooses them. The main library links include `utm_source=github` for future referral analysis; the labels themselves do not prove visits or conversions.

## Scope of the public code

This repository contains an independently written frontend example. Its drawings are **concept illustrations, not production dielines or scale-accurate manufacturing files**. It does not contain the production website source, a CAD generator, a solver, a nesting engine, CAD originals, parameter formulas, constraints, account records or server configuration.

The production service is separate. Its availability as a free tool does not mean its backend is open source. The [MIT license](LICENSE) applies only to the original example code in this repository, not to the production service, its models or its branding.

## Frequently asked questions

### Can I generate a production dieline from this example?

No. Use the [online dieline library](https://www.isquare.xin/en/) for the available models, dimensions and actual exports. This example teaches a small catalogue UI.

### Which export format should I use?

DXF, SVG and layered PDF serve different receiving applications and workflows. Read the [file export guide](https://www.isquare.xin/en/guides/dxf-svg-layered-pdf), then check the result and a known physical dimension in your receiving application.

### What does the nesting preview help me compare?

The online tool lets you review layouts using quantities, spacing, margins and supported quarter-turn rotations. Read the [nesting guide](https://www.isquare.xin/en/guides/nesting-gap-and-paper). Recommended layouts should be checked against the job's production requirements; they are not a promise of a globally optimal arrangement.

## Contributing

Useful contributions include simpler UI code, accessibility improvements and clearer translations. Keep contributions limited to this public example. Do not submit credentials, original customer files, private models or production configuration in issues or pull requests.

This project is maintained by the operators of Jielun Dieline Library. Clear documentation and useful code are the purpose of this repository; no search ranking, crawler inclusion or AI citation is promised.
