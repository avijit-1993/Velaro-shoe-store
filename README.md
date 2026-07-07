# Velaro Athletic — E-Commerce Prototype

A 6-screen React prototype for **Velaro Athletic**, a fictional sports shoe brand: Landing, Product Listing (PLP), Product Detail (PDP), Cart, Checkout, and Order Confirmation.

## Run it locally

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## Stack

- React 18 + Vite
- Tailwind CSS (utility classes + a small brand token set in `src/App.jsx`)
- [lucide-react](https://lucide.dev/) for icons

## Structure

```
src/
  App.jsx       # all 6 screens, product catalog, and cart logic
  main.jsx      # React entry point
  index.css     # Tailwind directives + font import
```

## Notes

- All product photography is a generic placeholder shoe silhouette (`ShoeGraphic`), recolored per product/colorway — no real brand imagery is used.
- A small pill menu in the bottom-right corner lets you jump directly between screens for review/grading purposes; it isn't part of the real storefront UI and can be deleted from `App.jsx` (search for "Grading aid") before shipping.
- Reviews and social-proof copy are placeholder text, per the assignment's "honest persuasion" rule — replace with real customer data before launch.
