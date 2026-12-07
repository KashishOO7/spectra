<div align="center">

# Spectra

**A free security playbook.** Clear steps to protect your accounts, money, devices and privacy,
before anything goes wrong or right after it has.

[![CI](https://github.com/KashishOO7/spectra/actions/workflows/ci.yml/badge.svg)](https://github.com/KashishOO7/spectra/actions/workflows/ci.yml)
[![Code: AGPL-3.0](https://img.shields.io/badge/code-AGPL--3.0-blue)](LICENSE)
[![Content: CC BY-SA 4.0](https://img.shields.io/badge/content-CC%20BY--SA%204.0-blue)](LICENSE-CONTENT)
![No accounts](https://img.shields.io/badge/accounts-none-brightgreen)
![No analytics](https://img.shields.io/badge/analytics-none-brightgreen)

**[spectra.fpszero.com](https://spectra.fpszero.com/)** · by [FPS Zero](https://fpszero.com)

<img src="static/comic/door-wrong.svg" alt="Something went wrong" width="30%" /> <img src="static/comic/door-checkup.svg" alt="Do a checkup" width="30%" /> <img src="static/comic/door-setup.svg" alt="Set up a new device" width="30%" />

</div>

---

## What it does

| | What you get |
|---|---|
| 🩹 **Something went wrong** | Seven guides for the first hour: a hacked account, a scam payment, a stolen phone, a data breach, a bad link, a phone that may be watched, a child contacted by a stranger. |
| 🧭 **A checkup** | Five short questions put the step that matters most for you at the top. |
| 📱 **Set up a new device** | For you, your child, your parent or someone you help, one step at a time. |
| 📖 **60 steps in 9 chapters** | Each opens on a short comic of how the attack happens, then says what to do, with its sources. |
| 🎯 **Real or scam, and a quiz** | Practise spotting tricks. A trick that fools you moves its step earlier in your list. |
| 🖨️ **Print and move** | Print your list with tick boxes, or move your progress to another device with a short code or a QR. |

## Private by design

- **No account, no server, no analytics.** Your progress lives in your own browser (IndexedDB).
- **The browser enforces it.** The page ships `connect-src 'self'`, so it cannot send data anywhere.
- **Codes stay with you.** A setup code or QR travels in the URL fragment, which browsers never send.
- **No product placement.** Spectra never tells you which app to go and get.

## How it works

```mermaid
flowchart LR
    W["wiki/*.md<br/>every word on the site"] -->|build time| G["Content graph"]
    G --> E["Scoring engine"]
    P[("Your browser<br/>IndexedDB")] <--> E
    E --> L["Your ordered list"]
    style P stroke:#f59e0b,stroke-width:3px
    style L stroke:#14b8a6,stroke-width:2px
```

The order comes from your answers: what worries you and who you worry about. The weights are
judgement against a written rubric, not measured risk, and [SCORING.md](SCORING.md) says so.

**Stack:** SvelteKit 2 · Svelte 4 · TypeScript · Tailwind · static build on GitHub Pages · installable as a PWA.

## Run it

Needs Node.js 20+.

```bash
git clone https://github.com/KashishOO7/spectra.git
cd spectra
npm ci
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Local dev server on port 5173 |
| `npm run validate` | Content rules. Blocking, runs in CI |
| `npm run check` | Type check |
| `npm run build` | Static build into `build/` |
| `npm run check:links` | Opens every source link |

## Where things are

```
wiki/        every word the site shows: steps, comics, guides, pages, glossary
src/lib/     engine (scoring, storage, setup codes), components, comic
src/routes/  the pages
static/      icons, comic drawings, Iris's recorded lines
scripts/     content checks run by CI
```

## Contributing

Not open yet. The content is still being rewritten, so pull requests will not be merged for now.

## License

Code: [AGPL-3.0-only](LICENSE) · Words (`wiki/`) and drawings (`static/comic/`): [CC BY-SA 4.0](LICENSE-CONTENT)

© 2026 Kashish (FPS Zero)
