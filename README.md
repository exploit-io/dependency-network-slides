# 🧠 Dependency Network Metrics in Software Defect Prediction — Interactive Bilingual Slides

🎓 Interactive 10-slide academic presentation (English & Persian / RTL) based on **Gong et al., IEEE Transactions on Software Engineering (2021)** (*"Revisiting the Impact of Dependency Network Metrics on Software Defect Prediction"*).

The slides model file dependencies as a directed graph. Add a direct call from Web to Billing to see how the neighbor density and raw betweenness of Orders change while its degree stays fixed. The deck then compares six metric families across three prediction tasks and three training settings. [Gong et al.](https://doi.org/10.1109/TSE.2021.3131950) found that network metrics helped in five of nine comparisons, including review prioritization in all three settings.

The summary adapts Table 8. The interactive chart uses the cost-effectiveness (CE) and effort reduction (ER) counts in Table 4. Each bar counts datasets where a network model outperformed code alone with a statistically significant effect of at least medium size. The sample call graph and file lengths are fictional.

## 🔗 Links

- 🚀 **Live Slides (GitHub Pages):** https://exploit-io.github.io/dependency-network-slides/
- 💻 **Repository:** https://github.com/exploit-io/dependency-network-slides
- ⚙️ **Deploy Workflow:** https://github.com/exploit-io/dependency-network-slides/actions/workflows/deploy.yml

## ✨ Features

- 🌐 Bilingual English / Persian (فارسی) with automatic RTL support
- 🎛️ Keyboard-driven classroom navigation
- 🗒️ Presenter notes drawer
- 🗺️ 10-slide overview grid
- 📄 Slide-by-slide transcript modal with PDF export
- 🌙 Light / dark theme and fullscreen mode
- 🕸️ Interactive dependency-network visuals

## 🎮 Classroom Controls

| Key / UI | Action |
| --- | --- |
| `←` / `→` or `Space` | ⬅️➡️ Navigate slides |
| `L` | 🌐 Switch instantly between English and Persian (فارسی) |
| `N` | 🗒️ Toggle Speaker Notes |
| `O` | 🗺️ Open 10-slide Overview Grid |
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
