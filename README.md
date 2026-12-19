# MoveForward — Journeo-inspired React + Tailwind mini-project

A responsive corporate transport-technology landing page inspired by the structure and visual direction of Journeo's homepage. This is an original learning-project implementation with sample copy, branding and image references.

## 1. Requirements
- Node.js 20 or later (recommended)
- VS Code
- Internet connection for remote demo images

## 2. Install and run

Open this folder in VS Code, then open Terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## 3. Build for production

```bash
npm run build
npm run preview
```

## 4. Project structure

```text
journeo-inspired-react/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── SectionHeading.jsx
        ├── Solutions.jsx
        ├── Products.jsx
        ├── Challenges.jsx
        ├── CaseStudy.jsx
        ├── Insights.jsx
        └── Footer.jsx
```

## 5. What to study
- `App.jsx`: combines page sections into one homepage.
- `Navbar.jsx`: React state controls the responsive menu and search panel.
- `Hero.jsx`: hero layout, image background, gradient overlay and CTA links.
- `Solutions.jsx`: array data + `.map()` to render reusable cards.
- `Challenges.jsx`: `useState()` controls the selected challenge.
- `index.css`: Tailwind v4 import and a few reusable global styles.

## 6. Customization
- Replace the MoveForward name/logo with your own project branding.
- Replace the remote image URLs with your own licensed images.
- Change the text and card data in each component.
- Update the email address in `Footer.jsx` before using a real contact link.

## Note
This is a front-end mini-project. The search field, navigation and challenge selector are client-side demonstrations; no backend or real search service is connected.
