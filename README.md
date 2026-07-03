# HP — Dev Dashboard

Modern Admin Dashboard built with React + Vite.

A dark-themed developer dashboard featuring:

- **Overview** — coding hours chart, contribution heatmap, tasks, and project progress
- **Users** — searchable team directory with roles and status
- **Products** — inventory table with stock status
- **Settings** — account preferences
- Live search across projects and products

## Tech stack

- [React 18](https://react.dev/)
- [Vite](https://vitejs.dev/)
- Plain CSS (CSS variables, no framework)

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL in your browser.

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
├── public/          # static assets
├── src/
│   ├── App.jsx       # main dashboard app
│   ├── main.jsx       # React entry point
│   └── index.css       # styles
├── index.html
├── vite.config.js
└── package.json
```
