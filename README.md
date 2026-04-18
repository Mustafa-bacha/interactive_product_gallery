# Assignment 2 – Interactive Product Card Gallery

This project implements the full Assignment 2 requirements using **Bootstrap 5** and **Vanilla JavaScript (ES6+)**.

## Tech Choice

- Framework option used: **Bootstrap** (CDN)
- JavaScript: **Vanilla ES6+**

## Features Implemented

- Responsive navbar
- Product gallery in responsive grid:
  - 1 column on mobile
  - 3 columns on desktop (`lg`)
- At least 3 initial product cards with image, title, description, price badge, and button
- Add New Product form with validation
- Dynamic rendering from array using arrow functions and `map`
- Add product with spread operator
- Delete product with `filter`
- Async sample loader with `async/await` + `setTimeout`
- Loading alert while fetching data
- Bonus: `try/catch` error handling

## Files

```text
interactive_product_gallery/
├── index.html
├── screenshots/
│   └── assignment2-gallery.png
├── script.js
└── README.md
```

## Screenshot

Save your attached screenshot in:

- `screenshots/assignment2-gallery.png`

Then it will render directly below:

![Assignment 2 Product Gallery](./screenshots/assignment2-gallery.png)

## How to Run

Open `index.html` in a browser, or serve this folder using any static server.

## Rubric Mapping

- Bootstrap implementation (navbar, responsive grid, cards, badges, buttons): ✅
- Form with validation: ✅
- Dynamic rendering from array (`map`, arrow function): ✅
- Add product functionality (spread operator): ✅
- Delete product functionality (`filter` method): ✅
- Async/await with fake API delay (`setTimeout`): ✅
- Loading indicator during async operation: ✅
- Code quality/readability: ✅
