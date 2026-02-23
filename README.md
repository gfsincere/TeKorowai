# Te Korowai — Māori Wardens

Non-profit website for the Māori Wardens. Built with **React** (Vite) and themed with **Tino Rangatiratanga** colours (black, red, white).

## Project task list

The full project task list is stored in **Notion**:  
**[TeKorowai — Maori Wardens Website — Project Tasks](https://www.notion.so/31001f6a5e2781399e71f6506c53d06d)**

## Create the GitHub repo (TeKorowai)

GitHub CLI (`gh`) is optional. To create the repo manually:

1. On [GitHub](https://github.com/new), create a new repository named **TeKorowai** (public).
2. Do **not** add a README, .gitignore, or license (this project already has them).
3. In this folder, run:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/TeKorowai.git
   git add .
   git commit -m "Initial commit: React site with Tino Rangatiratanga theme and homepage"
   git branch -M main
   git push -u origin main
   ```

## Local images

Put your images in **`public/images/`**. The homepage expects:

- **`public/images/hero.jpg`** — hero section (or any filename; update `src` in `src/App.jsx`).

Reference them in the app as `/images/your-file.jpg`.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
```

Output is in `dist/`.

## Theme

- **Black** `#000000` — Te Korekore (potential being)
- **Red** `#D50000` — Te Whai Ao (coming into being)
- **White** `#FFFFFF` — Te Ao Mārama (realm of being and light)

CSS variables are in `src/index.css` (`--color-black`, `--color-red`, `--color-white`).
