# Paradise Nursery

**Paradise Nursery** is an online plant shop built with React. It is the final
project for the IBM / Coursera course *Developing Front-End Applications with
React*.

The app greets visitors with a photo-backed welcome screen, then switches to a
catalogue of eighteen houseplants, succulents and tropical foliage grouped into
three categories. Visitors add plants to a shopping cart, adjust quantities and
move on to checkout.

![Paradise Nursery landing page](public/background.jpg)

## What it is

- A **landing page** with the heading `Welcome to Paradise Nursery`, a short
  tagline and a **Get Started** button that reveals the product listing.
- A **product listing** (`plantsArray`) grouped into three categories —
  Succulents, Tropical Foliage, Flowering and Herbs — with six plants each.
  Every plant shows its picture, name and price.
- An **Add to Cart** button on every plant, which is disabled once that plant
  has been added and then reads *Added to Cart*.
- A **shopping cart** with a quantity stepper (`+` / `-`), a *Delete* button,
  a per-line total, a cart total and **Checkout** / **Continue Shopping**
  buttons.
- An **About Us** section with the company story, mission, address and contact
  details.
- A **navigation bar** (`navbar`) with **Home**, **Plants** and **Cart**, plus a
  live cart quantity indicator (`cart_quantity_count`). It is rendered outside
  the catalogue / cart switch, so it stays visible on both screens.

## Tech stack

| Concern | Choice |
| --- | --- |
| Build tool | [Vite](https://vitejs.dev/) 5 + `@vitejs/plugin-react` |
| UI | [React](https://react.dev/) 18 |
| State | [Redux Toolkit](https://redux-toolkit.js.org/) + [React Redux](https://react-redux.js.org/) |
| Routing | Component state (`showProductList` / `showCart`); `react-router-dom` is installed and a `HashRouter` wraps the app in `src/main.jsx` |
| Styling | Plain CSS (`src/index.css` global styles, `src/App.css` component styles) |
| Assets | Real JPEG images generated with Pillow (`public/`) |

## Features

- **Redux Toolkit cart slice** (`src/features/cart/CartSlice.jsx`) with three
  reducers:
  - `addItem` — adds a plant to the cart, or increases the quantity when that
    plant is already in the cart.
  - `removeItem` — removes a plant from the cart, addressed by plant name.
  - `updateQuantity` — sets an explicit quantity for a cart line, called with
    `{ name, quantity }`.
- **Derived selectors** for the cart items, item count and total.
- **Responsive layout** — the catalogue reflows to fewer columns and the cart
  stacks on small screens.
- **Accessible markup** — labelled buttons, `aria-label`s on the stepper
  controls and a semantic landmark structure.

## Project structure

```
paradise-nursery/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── public/
│   ├── background.jpg          # landing page background photograph
│   └── images/                 # one photograph per plant (18)
├── src/
│   ├── main.jsx                # ReactDOM root, <Provider>, <HashRouter>
│   ├── App.jsx                 # welcome screen, "Get Started" button, routes
│   ├── App.css                 # background-image rule + component styles
│   ├── index.css               # global styles
│   ├── store.js                # configureStore with the cart slice
│   ├── components/
│   │   ├── AboutUs.jsx         # company details
│   │   ├── ProductList.jsx     # plantsArray, navbar, catalogue
│   │   └── CartItem.jsx        # cart lines, totals, checkout
│   └── features/cart/
│       └── CartSlice.jsx       # addItem / removeItem / updateQuantity
└── README.md
```

## Application flow

1. `src/App.jsx` holds `showProductList`. The landing page renders
   `Welcome to Paradise Nursery` and a **Get Started** button whose
   `handleGetStartedClick` sets `showProductList` to `true`, which mounts
   `ProductList`.
2. `src/components/ProductList.jsx` holds `showCart` and renders the `navbar`
   plus either the plant catalogue or `<CartItem />`.
3. `src/components/CartItem.jsx` reads the cart from the store, adjusts
   quantities and hands control back to the catalogue through the
   `onContinueShopping` prop.

## Getting started

Requires [Node.js](https://nodejs.org/) 18 or newer (developed on Node 24).

```bash
git clone https://github.com/brewtechsolutions/paradise-nursery.git
cd paradise-nursery
npm install
npm run dev
```

The dev server prints the local URL (by default <http://127.0.0.1:8770/>);
open it in a browser to browse the shop.

## Available scripts

| Command | What it does |
| --- | --- |
| `npm install` | Install all dependencies |
| `npm run dev` | Start the Vite dev server with hot module reloading |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Serve the production build locally to preview it |

## Credits

Built by Wesley Lim ([@brewtechsolutions](https://github.com/brewtechsolutions))
for the IBM / Coursera *Developing Front-End Applications with React* course.
