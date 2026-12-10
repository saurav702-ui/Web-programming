# Saurav Luitel — Week 13.2

Student: Saurav Luitel  
Student ID: 202537255  
Major: Computer Engineering, Gachon University

## Folder contents

- `course-catalog/` — React + Vite + React Router course catalog source.
- `course-catalog/dist/` — included production build, ready for GitHub Pages branch deployment.
- `practice-exercises.html` — separate Week 13.2 practice exercises.

## GitHub Pages deployment (Deploy from a branch)

Upload the entire `week13_2` folder into the root of your `Web-programming` repository.
Keep the folder structure unchanged.

Set GitHub repository Settings → Pages:
- Source: Deploy from a branch
- Branch: `main`
- Folder: `/ (root)`

The Course Catalog root page redirects to the included production build.

Course Catalog:
https://saurav702-ui.github.io/Web-programming/week13_2/course-catalog/

Built app direct URL:
https://saurav702-ui.github.io/Web-programming/week13_2/course-catalog/dist/

Practice exercises:
https://saurav702-ui.github.io/Web-programming/week13_2/practice-exercises.html

## Rebuilding the React source later

Open a terminal inside `course-catalog` and run:

```bash
npm install
npm run build
```

Vite regenerates `course-catalog/dist/`. Commit the updated `dist` folder to GitHub as well.

Note: The `dist` folder is included so the deployed site works immediately with GitHub Pages branch deployment. GitHub Pages does not execute React JSX source files directly.
