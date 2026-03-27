# Shkelzen Duci — Portfolio v3

Documentary-feel, image-forward, warm earthy tone (terracotta + linen).

## Stack
React 18 + Vite · CSS Modules · Zero external animation libs

## Quick start
```bash
npm install
npm run dev
```

## Replacing placeholder images

Every scene has a gradient placeholder. Replace with real photos by finding the comment in each file:

| Scene       | File              | CSS class       | Recommended photo               |
|-------------|-------------------|-----------------|---------------------------------|
| Hero        | `Hero.module.css` | `.img`          | Dramatic portrait or OR shot    |
| About       | `About.module.css`| `.portraitPlaceholder` | Professional portrait     |
| Philosophy  | `Philosophy.module.css` | `.imgFill` | Atmospheric detail shot       |
| Contact     | `Contact.module.css`    | `.imgFill` | Warm clinic / consultation    |
| Gallery     | `data/content.js` | `gallery[].g`   | Replace `g:` with `src:` path  |

### Example — Hero background:
```css
/* In Hero.module.css, replace .img background with: */
.img {
  position: absolute; inset: -5%;
  background-image: url('/images/hero.jpg');
  background-size: cover;
  background-position: center top;
  will-change: transform;
  transition: transform 0.12s linear;
}
```

### Example — Gallery cards:
```js
// In data/content.js, change gallery items to:
{ id: 1, cat: 'Rhinoplasty', label: 'Facial Balance', src: '/images/gallery-1.jpg' }

// In Gallery.jsx, replace the gradient div:
<div className={s.cardImg}>
  <img src={item.src} alt={item.label} draggable={false}
    style={{ width:'100%', height:'100%', objectFit:'cover' }} />
  ...
</div>
```

## Connect the contact form
In `Contact.jsx`, replace the `submit` handler:
```js
// Formspree example:
const submit = async (e) => {
  e.preventDefault()
  await fetch('https://formspree.io/f/YOUR_ID', {
    method: 'POST',
    body: JSON.stringify(form),
    headers: { 'Content-Type': 'application/json' }
  })
  setSent(true)
}
```

## Transition timing
In `TransitionEngine.jsx`:
```js
const IN = 380    // wipe-in ms
const HOLD = 50   // black hold ms
const OUT = 440   // wipe-out ms
```

## Project structure
```
src/
├── components/
│   ├── TransitionEngine.jsx   Film-cut wipe system
│   ├── SceneRouter.jsx        Scene state + wheel/touch/key nav + dots + bar
│   ├── Cursor.jsx             Terracotta cursor + lagging ring
│   ├── Navbar.jsx / .css
│   ├── Hero.jsx / .css        Full-bleed image + bottom-left title card
│   ├── About.jsx / .css       Split: portrait + bio + timeline
│   ├── Philosophy.jsx / .css  Split: atmospheric image + 3 pillars
│   ├── Work.jsx / .css        Accordion specialty list
│   ├── Gallery.jsx / .css     Draggable horizontal strip
│   ├── Contact.jsx / .css     Split: image info + form
│   └── Footer.jsx / .css
├── data/content.js            All copy — edit here
├── styles/globals.css         CSS variables + reset
├── App.jsx
└── main.jsx
```

## Deploy
```bash
npm run build   # → dist/
```
Deploy `dist/` to Vercel, Netlify, or any static host.
