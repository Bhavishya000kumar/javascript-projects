# Password Generator

A simple browser-based tool to generate secure, customizable passwords. Built as part of my JavaScript practice series.

---

## Project Overview

This is a small front-end project I built to practice working with the DOM, event listeners, and basic JavaScript logic. The app lets you set a password length, choose which character types to include, and then generates a random password that you can copy to clipboard with one click.

There is also a basic strength indicator that evaluates the password based on its length and the number of character types selected.

No external libraries or frameworks are used. Everything is plain HTML, CSS, and JavaScript.

---

## Features

- Set password length between 8 and 32 characters
- Toggle uppercase letters (A–Z)
- Toggle lowercase letters (a–z)
- Toggle numbers (0–9)
- Toggle symbols (!@#$%...)
- Password strength indicator (Weak / Medium / Strong)
- One-click copy to clipboard
- Auto-generates a password on page load
- Mobile responsive layout

---

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript (ES6+)

No build tools, no npm, no frameworks.

---

## What I Learned

- How to read and update DOM elements with `getElementById` and `textContent`
- How to work with `input[type="range"]` and `input[type="checkbox"]`
- How to build a character pool and use `Math.random()` to pick characters
- The Fisher-Yates shuffle algorithm for randomizing a string
- How to use the `navigator.clipboard.writeText()` API
- How to write a custom CSS range slider and checkbox style
- Organizing CSS using custom properties (CSS variables)

---

## File Structure

```
password-generator/
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How to Run

No setup needed. Just open `index.html` in any modern browser.

If you want a local dev server, you can use the VS Code Live Server extension or run:

```bash
npx serve .
```

---

## Future Improvements

- Add a password history list (store last 5 generated passwords)
- Allow the user to exclude ambiguous characters like `0`, `O`, `l`, `1`
- Add a "pronounceable password" mode
- Save user preferences to `localStorage` so settings persist on reload
- Add keyboard shortcut to generate a new password

---

## Author

**Bhavishya**  
Frontend Development Practice Projects  
JavaScript Beginner Series — Project 02
