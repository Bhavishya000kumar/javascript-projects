# ⏰ 01-Digital-Clock

A **premium real-time digital clock** built entirely with HTML, CSS, and Vanilla JavaScript — no frameworks, no dependencies, just clean beginner-friendly code with a stunning modern design.

---

## 📸 Preview

> Open `index.html` directly in your browser — no server required.

The clock features a beautiful **glassmorphism dark card** floating over an animated gradient background with glowing orbs.

---

## 📋 Description

**01-Digital-Clock** is the first project in a JavaScript beginner project series. It displays a live, real-time clock that updates every second using the JavaScript `Date` object. The project focuses on core JavaScript concepts while delivering a visually stunning, production-quality user interface.

---

## ✨ Features

- 🕐 **Real-time clock** — updates every second via `setInterval()`
- 🌓 **12-hour format** with dynamic AM/PM indicator
- 📅 **Live date display** — shows full weekday, month, and year
- 🌐 **Timezone detection** — shows your local timezone + UTC offset
- 🎨 **Glassmorphism card** — modern frosted-glass design
- 🌑 **Dark theme** — easy on the eyes
- 🌈 **Animated gradient background** with floating orbs
- ✨ **Tick animation** — subtle scale effect on each second
- 💡 **Blinking colon separators** — classic digital clock feel
- 📱 **Fully responsive** — works on all screen sizes
- ♿ **Accessible** — `aria-live` regions, semantic HTML5
- ⚡ **Zero dependencies** — pure HTML + CSS + JS

---

## 🛠 Technologies Used

| Technology      | Purpose                                |
|-----------------|----------------------------------------|
| HTML5           | Semantic document structure            |
| CSS3            | Glassmorphism design, animations       |
| Vanilla JS      | Date logic, DOM updates, intervals     |
| Google Fonts    | Outfit (UI) + Share Tech Mono (clock) |
| CSS Custom Props| Design token system                    |
| CSS Animations  | Orbs, card entrance, tick, blink       |
| Intl API        | Timezone detection                     |

---

## 📂 Project Structure

```
01-Digital-Clock/
├── index.html   ← Semantic HTML5 structure
├── style.css    ← Glassmorphism styles + animations
├── script.js    ← Clock logic with detailed comments
└── README.md    ← This file
```

---

## 🚀 How to Run

1. **Clone or download** this folder
2. **Open** `index.html` in any modern browser
3. That's it — the clock runs instantly! ✅

No build step, no npm install, no server needed.

---

## 🧠 Learning Objectives

After studying this project you will understand:

- ✅ How to use the JavaScript **`Date`** object
- ✅ How **`setInterval()`** works for repeated execution
- ✅ Converting 24-hour to **12-hour format** with AM/PM
- ✅ **Padding numbers** with leading zeros (`padZero()`)
- ✅ Formatting dates with **`toLocaleDateString()`**
- ✅ Detecting the user's **timezone** using the `Intl` API
- ✅ Manipulating the **DOM** with `textContent`
- ✅ Adding and removing **CSS classes** via JavaScript
- ✅ Writing **readable, commented code**
- ✅ Building **glassmorphism UIs** with CSS
- ✅ Using **CSS custom properties** as a design system
- ✅ Creating **micro-animations** with `@keyframes`
- ✅ Making layouts **responsive** with `clamp()` and media queries

---

## 🔑 Key Concepts Explained

### The `Date` Object
```js
const now = new Date();
now.getHours();    // 0–23
now.getMinutes();  // 0–59
now.getSeconds();  // 0–59
```

### 12-Hour Conversion
```js
let hours = now.getHours();        // e.g. 14
const amOrPm = hours >= 12 ? "PM" : "AM";
hours = hours % 12;                // 14 % 12 = 2
hours = hours || 12;               // fix midnight (0 → 12)
```

### Leading Zero Padding
```js
function padZero(num) {
  return num < 10 ? "0" + num : String(num);
}
padZero(7);  // "07"
```

### setInterval for Live Updates
```js
updateClock();                    // run immediately
setInterval(updateClock, 1000);  // then every 1 second
```

---

## 🔮 Future Improvements

| Feature                        | Difficulty  |
|--------------------------------|-------------|
| ⏱ Stopwatch / Countdown timer | Beginner     |
| 🌍 World clock (multiple zones) | Intermediate |
| 🔔 Alarm functionality          | Intermediate |
| 🎨 Theme switcher (light/dark)  | Beginner     |
| 🔊 Tick sound effect            | Beginner     |
| 💾 LocalStorage for preferences | Intermediate |
| 📦 Progressive Web App (PWA)    | Advanced     |
| 🌐 NTP time sync                | Advanced     |

---

## 📖 Code Highlights

### Glassmorphism Card (CSS)
```css
.clock-card {
  background: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(24px);
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 28px;
  box-shadow: 0 32px 80px rgba(0, 0, 0, 0.55);
}
```

### Gradient Text (CSS)
```css
.time-value {
  background: linear-gradient(135deg, #6c63ff, #00c9ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
```

---

## 👤 Author

**Bhavishya**

- 📁 Project Series: JavaScript Beginner Projects
- 📌 Project: `01-Digital-Clock`
- 🛠 Stack: HTML · CSS · Vanilla JavaScript

---

## 📜 License

This project is open source and available for learning, personal use, and modification. Attribution appreciated! 🙏

---

*Built with ❤️ using pure Vanilla JS — No frameworks needed!*
