<!-- # React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project. -->


# Portfolio (React JSX + Tailwind only)

Plain React (no TypeScript) + Tailwind CSS portfolio.
Pages: Home, About, Projects, Contact (form).
Colors: Soft Beige `#D8C4BD` and Dusty Brown `#6D5C59`.
Includes typewriter role animation, fade/float/shimmer animations,
responsive layout, and footer with GitHub / LeetCode / LinkedIn + Resume.

## Quick start (Vite)

```bash
npm create vite@latest my-portfolio -- --template react
cd my-portfolio
npm i react-router-dom lucide-react
npm i -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Then:
1. Replace `tailwind.config.js`, `src/index.css`, `src/main.jsx`, `src/App.jsx`
   with the files in this folder.
2. Copy `src/components/*` and `src/pages/*` into your project.
3. Place your `resume.pdf` inside `public/`.
4. `npm run dev`.

## Files
- tailwind.config.js
- src/index.css
- src/main.jsx
- src/App.jsx
- src/components/Layout.jsx
- src/pages/Home.jsx
- src/pages/About.jsx
- src/pages/Projects.jsx
- src/pages/Contact.jsx
