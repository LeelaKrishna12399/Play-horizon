# Play Horizon — Arcade

A **static** browser hub with three games: **Sudoku**, **Neon Snake**, and **QuizMaster** (timed quiz + **localStorage** leaderboard). Dark neon UI, single-page navigation.

**Stack:** HTML, CSS, ES modules, **React 18** + **lucide-react** loaded from **esm.sh** via an **import map** (no npm build, no bundler). Components use **`React.createElement`**.

---

## Contents

1. [Features](#features)
2. [Run locally](#run-locally)
3. [Deploy (GitHub Pages · Netlify · Vercel)](#deploy-github-pages--netlify--vercel)
4. [Verify after deploy](#verify-after-deploy)
5. [Project layout](#project-layout)
6. [Course reference files](#course-reference-files)
7. [Troubleshooting](#troubleshooting)
8. [Scripts](#scripts)

---

## Features

| Screen | What it does |
|--------|----------------|
| **Home** | Hero + three game cards |
| **Sudoku** | Generated puzzles, difficulties, keyboard & numpad |
| **Snake** | Grid snake, arrows / WASD |
| **Quiz** | 10 questions, timer, scoring by difficulty |
| **Leaderboard** | `localStorage` key `quiz_leaderboard` |

---

## Run locally

You need **HTTP** (not `file://`). **Do not** open `http://[::]:5173/` — use **`http://localhost:5173`** or **`http://127.0.0.1:5173`**.

### npm

```bash
cd quiz-game
npm start
```

From the **repository root** (if root `package.json` exists):

```bash
npm start
```

### Python

```bash
cd quiz-game
python -m http.server 5173
```

### Requirements

- **Network** in the browser (for `esm.sh` and remote images).
- A **modern browser** (import maps + ES modules).

---

## Deploy (GitHub Pages · Netlify · Vercel)

All three serve the **`quiz-game`** folder as the **site root** (where `index.html` lives). No build command.

| Platform | Config in this repo | What you do |
|----------|---------------------|-------------|
| **GitHub Pages** | [`.github/workflows/deploy-pages.yml`](../.github/workflows/deploy-pages.yml) | Enable **Actions** as Pages source, push to `main` or `master`. |
| **Netlify** | [`netlify.toml`](../netlify.toml) (`publish = "quiz-game"`) | Connect repo → deploy (reads `netlify.toml` automatically). |
| **Vercel** | [`quiz-game/vercel.json`](./vercel.json) | Connect repo → set **Root Directory** to **`quiz-game`** → Deploy. |

---

### GitHub Pages

1. Push the repo to GitHub (include `.github/workflows/` and `quiz-game/`).
2. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
3. Push to **`main`** or **`master`** (both are in the workflow). Or run the workflow manually under **Actions**.
4. After a green run, open the URL shown under **Settings → Pages** (often `https://<user>.github.io/<repo>/`).

**Note:** `quiz-game/.nojekyll` disables Jekyll so static files are served as-is.

---

### Netlify

1. [Netlify](https://www.netlify.com/) → **Add new site** → **Import an existing project** → connect this GitHub repo.
2. Netlify reads **[`netlify.toml`](../netlify.toml)** at the repo root: **`publish = "quiz-game"`**. Leave default branch as your main branch.
3. **Build command:** empty (not required). Deploy.

**Site URL:** Netlify assigns a random name (e.g. `random-name-123.netlify.app`); you can change it under **Domain settings**.

---

### Vercel

1. [Vercel](https://vercel.com/) → **Add New** → **Project** → import this GitHub repository.
2. **Root Directory:** set to **`quiz-game`** (required so `index.html` is the app root).  
   - Framework preset: **Other** (or “No framework”).
   - Build command: **empty** / leave default off.
   - Output: not needed when the root *is* the static folder.
3. **Deploy.** Optional headers are in [`quiz-game/vercel.json`](./vercel.json).

**Site URL:** `https://<project>.vercel.app` (or your custom domain).

---

### Which should I use?

| | GitHub Pages | Netlify | Vercel |
|---|--------------|---------|--------|
| **Config in repo** | Workflow + `.nojekyll` | `netlify.toml` | Dashboard root + optional `vercel.json` |
| **Good for** | Same place as code on GitHub | Fast static hosting, forms later | Fast static + easy previews |
| **HTTPS** | Yes | Yes | Yes |

All three work with this project; pick one for your assignment or use GitHub Pages to keep everything on GitHub.

---

## Verify after deploy

1. Open the live URL with **HTTPS**.
2. You should see **Play Horizon**, the three game cards, and the **footer** (Sudoku · Snake · QuizMaster).
3. Open DevTools → **Network**: `main.js` and CSS load with **200**; `esm.sh` requests succeed (**needs internet**).
4. Play one **Quiz** round and check **Leaderboard** (same browser = same `localStorage`).

---

## Project layout

```
quiz-game/
├── .nojekyll              # GitHub Pages: skip Jekyll
├── vercel.json            # Optional security headers (Vercel)
├── index.html             # Import map + app shell
├── package.json           # Local static server only
├── css/styles.css
├── assets/                # bg.png, dark_logo.png
├── js/                    # App + components (createElement)
│   ├── main.js
│   ├── App.js
│   ├── syllabus-loops.js
│   ├── data/questions.js
│   └── components/
└── course/                # Extra HTML labs (optional)
```

Repo root also has:

- **`netlify.toml`** — Netlify publish path.
- **`.github/workflows/deploy-pages.yml`** — GitHub Pages deploy.

Legacy **`src/`** (old JSX) is **not** used by the current `index.html`.

---

## Course reference files

| Topic | Files |
|--------|--------|
| Internet / HTML semantics | `course/internet-terms.html` |
| Forms, canvas, vanilla JS | `course/vanilla-lab.html`, `course/vanilla-lab.js` |
| React-style UI | `js/App.js`, `js/components/*.js` |

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| **`ERR_ADDRESS_INVALID` for `[::]`** | Use **http://localhost:5173** only. |
| **`npm` ENOENT at repo root** | `cd quiz-game` or use root `npm start` that prefixes `quiz-game`. |
| **Blank page on deploy** | Confirm **site root** is **`quiz-game`** (Vercel root dir; Netlify publish; GH Pages artifact path). |
| **Modules fail offline** | `esm.sh` requires internet on every load. |

---

## Scripts

Inside **`quiz-game`**:

| Command | Effect |
|---------|--------|
| `npm start` | `npx serve` on port **5173** |
| `npm run dev` | Same as `npm start` |

No `npm install` is required for the app itself; `npx` may download **`serve`** once.

---

## License

Use and modify for your course / portfolio as needed.
