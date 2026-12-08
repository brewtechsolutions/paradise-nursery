# Paradise Nursery

**Paradise Nursery** is an online plant shop built with React. It is the final
project for the IBM / Coursera course *Developing Front-End Applications with
React*.

The app presents a small greenhouse of ten houseplants, succulents and tropical
foliage. Visitors land on a photo-backed hero page, browse the product grid, add
plants to a shopping cart and adjust quantities before checkout.

![Paradise Nursery landing page](public/background.jpg)

## What it is

- A landing page with the **Paradise Nursery** name, a short tagline and a
  **Get Started** button that routes to the product listing.
- A **product listing** of ten plants showing an image, name, price and category,
  each with an *Add to Cart* button.
- A **shopping cart** with per-item quantity controls, a remove button, a live
  order total and a friendly empty-cart state.
- An **About Us** page with the company story, mission, address and contact
  details.
- A navigation bar with **Home**, **About Us** and **Cart** (with a live item
  count badge).

## Tech stack

| Concern | Choice |
| --- | --- |
| Build tool | [Vite](https://vitejs.dev/) 5 + `@vitejs/plugin-react` |
| UI | [React](https://react.dev/) 18 |
| Routing | [React Router](https://reactrouter.com/) 6 (`HashRouter`) |
| State | [Redux Toolkit](https://redux-toolkit.js.org/) + [React Redux](https://react-redux.js.org/) |
| Styling | Plain CSS (`index.css` global styles, `App.css` component styles) |
| Assets | Real JPEG photography generated with Pillow (`public/`) |

## Features

- **Redux Toolkit cart slice** (`src/features/cart/CartSlice.jsx`) with three
  reducers:
  - `addItem` — adds a plant to the cart, or increases the quantity when that
    plant is already in the cart.
  - `removeItem` — removes a plant from the cart.
  - `updateQuantity` — sets an explicit quantity for a cart line (and drops the
    line when the quantity reaches zero).
- **Derived selectors** for the cart item count and the cart total, so the
  navigation badge and the order summary stay in sync automatically.
- **Responsive layout** — the product grid reflows to fewer columns and the
  cart switches from a two column layout to a stacked one on small screens.
- **Accessible markup** — labelled quantity inputs, `aria-label`s on icon
  buttons and a semantic landmark structure.

## Project structure

```
paradise-nursery/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── public/
│   ├── background.jpg          # landing page background photograph
│   └── images/                 # one photograph per product
├── src/
│   ├── main.jsx                # ReactDOM root, <Provider>, <HashRouter>
│   ├── App.jsx                 # landing page (hero) + routes + nav bar
│   ├── App.css                 # background-image rule + component styles
│   ├── index.css               # global styles
│   ├── store.js                # configureStore with the cart slice
│   ├── components/
│   │   ├── Home.jsx
│   │   ├── NavBar.jsx
│   │   ├── AboutUs.jsx
│   │   ├── ProductList.jsx
│   │   └── CartItem.jsx
│   └── features/cart/
│       └── CartSlice.jsx
└── README.md
```

## Getting started

Requires [Node.js](https://nodejs.org/) 18 or newer (developed on Node 24).

```bash
git clone https://github.com/brewtechsolutions/paradise-nursery.git
cd paradise-nursery
npm install
npm run dev
```

The dev server prints the local URL (by default <http://127.0.0.1:5173/>);
open it in a browser to browse the shop.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm install` | Install all dependencies |
| `npm run dev` | Start the Vite dev server with hot module reloading |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Serve the production build locally to preview it |

## How the routing works

`src/main.jsx` mounts the app inside a `HashRouter`, so routes are addressed
with a hash and work on any static host:

| Route | Component |
| --- | --- |
| `#/` and `#/home` | Landing page (hero in `src/App.jsx`) |
| `#/about` | `src/components/AboutUs.jsx` |
| `#/products` | `src/components/ProductList.jsx` |
| `#/cart` | `src/components/CartItem.jsx` |

## Credits

Built by Wesley Lim ([@brewtechsolutions](https://github.com/brewtechsolutions))
for the IBM / Coursera *Developing Front-End Applications with React* course.
