# Saurav Luitel — Week 13.2

This folder contains two separate parts based on the Week 13.2 reference folder:

- `course-catalog/` — React + Vite + React Router course catalog.
- `practice-exercises.html` — the four React Router written practice exercises.

Student: Saurav Luitel  
Student ID: 202537255  
Major: Computer Engineering, Gachon University

## Run the Course Catalog locally

Open a terminal in `course-catalog` and run:

```bash
npm install
npm run dev
```

## Build for GitHub Pages

The Vite base path is configured for this repository location:

`/Web-programming/week13_2/course-catalog/`

Run:

```bash
npm run build
```

The production website is generated in `course-catalog/dist/`. If the repository's GitHub Pages source is set to `main` / root, the built app can be opened at:

`https://saurav702-ui.github.io/Web-programming/week13_2/course-catalog/dist/`

The practice page is a standalone HTML file and can be opened at:

`https://saurav702-ui.github.io/Web-programming/week13_2/practice-exercises.html`

Note: The Course Catalog uses `HashRouter`, matching the reference project's routing approach and avoiding server-side route rewrite requirements.
