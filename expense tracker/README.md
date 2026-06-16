# Expense Tracker

A simple and clean expense tracker web app built using HTML, CSS, and Vanilla JavaScript. This was one of my beginner-level JavaScript projects where I practiced DOM manipulation, form validation, and working with localStorage.

---

## Project Overview

This app lets you record and keep track of your daily income and expenses. You can add a transaction with a description, amount, and category, see your running balance, and delete entries when needed. Everything is saved in the browser so your data stays even after you close the tab.

---

## Features

- Add income or expense transactions
- View total balance, total income, and total expenses
- Filter transactions by type (All / Income / Expense)
- Delete individual transactions with a confirmation prompt
- Clear all transactions at once
- Data saved using localStorage (no backend needed)
- Fully responsive — works on mobile and desktop

---

## Technologies Used

- **HTML5** — Semantic markup, accessible form elements
- **CSS3** — Custom properties (variables), Flexbox, CSS Grid, media queries
- **Vanilla JavaScript** — DOM manipulation, localStorage, form validation, event handling
- **Google Fonts** — Inter font family

No frameworks, no libraries, no build tools.

---

## Project Structure

```
expense-tracker/
├── index.html     # App structure and markup
├── style.css      # All styles, dark theme, responsive design
├── script.js      # App logic, localStorage, DOM updates
└── README.md      # Project documentation
```

---

## How to Run

1. Clone or download this repository.
2. Open `index.html` in any modern web browser.
3. No installations or setup required.

---

## What I Learned

- How to store and retrieve data using the **Web Storage API** (`localStorage`)
- How to **dynamically create and insert HTML elements** using JavaScript
- Form validation without any third-party library
- How to use **CSS custom properties** to manage a consistent design system
- Building accessible UI with `aria-label`, `role`, `aria-live`, and semantic HTML
- Writing cleaner, modular JavaScript with separate functions for each responsibility
- Preventing XSS by escaping user-input HTML before rendering it into the DOM
- Responsive layouts using **CSS Grid** and **media queries**

---

## Future Improvements

- Add a date picker so users can set custom dates for older transactions
- Add a simple bar chart or pie chart to visualize spending by category
- Allow editing an existing transaction instead of only delete
- Export transaction history as a CSV file
- Add currency selection (INR, EUR, etc.) for international use
- Add monthly or weekly view to filter transactions by time period

---

## Screenshots

> Open `index.html` in a browser to see the live version.

---

## Author

**Bhavishya Kumar**  
Frontend Developer (Learning)  
[GitHub](https://github.com/Bhavishya000kumar)

---

*This project was built as part of my JavaScript learning journey at the beginner level.*
