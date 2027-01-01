# 🧠 Dependency Network Metrics in Software Defect Prediction — Interactive Bilingual Slides

🎓 Interactive 15-slide academic presentation (English & Persian / RTL) based on **Gong et al., IEEE Transactions on Software Engineering (2021)** (*"Revisiting the Impact of Dependency Network Metrics on Software Defect Prediction"*).

Slides 1–4 introduce the review budget, research questions and prior studies. Slides 5–7 compare code, ego and global network metrics and the two ways of combining them. On slide 6, remove the direct call from Web to Billing and watch the density and raw betweenness change while the degree of Orders stays fixed.

Slides 8–13 cover prediction tasks, training contexts, all 11 evaluation measures, the nine repositories, preprocessing and model selection. The example files, predictions and review curve are fictional. The example uses a probability threshold of 0.5 and ranks files by probability per line.

Slide 14 compares the published results. Select a context and **All measures** to explore Table 4. For Table 7, select **Cross-version**, a count measure and a file subset. Rankscore summarizes relative performance. A win counts one dataset with a significant improvement over Code after Bonferroni correction and an absolute Cliff’s delta of at least 0.33. Slide 15 answers the three research questions using Table 8.

For printable slides, open [English](http://localhost:3000/?print=en) or [Persian](http://localhost:3000/?print=fa) on the local server and print to PDF with browser headers and footers disabled. The transcript export remains separate.

## 🔗 Links

- 🚀 **Live Slides (GitHub Pages):** https://exploit-io.github.io/dependency-network-slides/
- 💻 **Repository:** https://github.com/exploit-io/dependency-network-slides
- ⚙️ **Deploy Workflow:** https://github.com/exploit-io/dependency-network-slides/actions/workflows/deploy.yml

## ✨ Features

- 🌐 Bilingual English / Persian (فارسی) with automatic RTL support
- 🎛️ Keyboard-driven classroom navigation
- 🗒️ Presenter notes drawer
- 🗺️ 15-slide overview grid
- 📄 Slide-by-slide transcript modal with PDF export
- 🌙 Light / dark theme and fullscreen mode
- 🕸️ Interactive dependency-network visuals

## 🎮 Classroom Controls

| Key / UI | Action |
| --- | --- |
| `←` / `→` or `Space` | ⬅️➡️ Navigate slides |
| `L` | 🌐 Switch instantly between English and Persian (فارسی) |
| `N` | 🗒️ Toggle Speaker Notes |
| `O` | 🗺️ Open 15-slide Overview Grid |
| `T` | 📄 Open Transcript & PDF Export |
| `Esc` | ✖️ Close open overlays |

## 🛠️ Run Locally with Node.js

```bash
npm install --include=dev
npm run dev
```

Then open 🌐 **http://localhost:3000**.

### 📦 Build & Verify

```bash
npm run lint      # TypeScript typecheck
npm run build     # Production build into dist/
npm run preview   # Preview the production build
npm run clean     # Remove dist/ and server.js
```

## 🐳 Run with Docker (Recommended for Offline Classroom Use)

```bash
docker compose up --build
```

Then open 🌐 **http://localhost:8080**.

Or build and run directly with Docker CLI:

```bash
docker build -t dependency-network-slides .
docker run -d -p 8080:80 --name slides dependency-network-slides
```

## 🚀 Deployment (GitHub Pages)

Every push to `main` triggers the **Deploy to GitHub Pages** GitHub Actions workflow (`.github/workflows/deploy.yml`), which installs dependencies, runs `npm run lint`, builds with `npm run build`, and publishes `dist/` to GitHub Pages.

The site is built with a relative Vite `base` (`./`) so it works under the project subpath:

🔗 https://exploit-io.github.io/dependency-network-slides/

> ℹ️ The "Download ZIP" button calls the Node server endpoint `/api/download-zip`, so it works when running locally or with Docker, and shows an error message on static GitHub Pages hosting.

---

## 🇮🇷 اجرا با داکر (فارسی)

```bash
docker compose up --build
```

سپس در مرورگر نشانی 🌐 **http://localhost:8080** را باز کنید.

🔗 نسخه آنلاین: https://exploit-io.github.io/dependency-network-slides/
