/**
 * =========================================================
 *  01-Digital-Clock — script.js
 *  Real-time Digital Clock using Vanilla JavaScript
 * =========================================================
 *
 *  How it works:
 *  1. On page load we call updateClock() immediately so the
 *     clock shows the correct time without a 1-second delay.
 *  2. We then use setInterval() to call updateClock() every
 *     1000 ms (1 second) to keep the display up-to-date.
 *  3. Inside updateClock() we:
 *       a) Create a new Date object to get the current time.
 *       b) Extract hours, minutes, seconds.
 *       c) Convert to 12-hour format and get AM/PM.
 *       d) Pad single-digit numbers with a leading zero.
 *       e) Update the DOM elements.
 *       f) Display the current date in a readable format.
 *       g) Show the user's local timezone.
 */

// =========================================================
//  DOM ELEMENT REFERENCES
//  Grab all the elements we need to update every second.
// =========================================================
const hoursEl      = document.getElementById("hours");
const minutesEl    = document.getElementById("minutes");
const secondsEl    = document.getElementById("seconds");
const ampmEl       = document.getElementById("ampm-badge");
const dateTextEl   = document.getElementById("date-text");
const timezoneEl   = document.getElementById("timezone-text");

// =========================================================
//  HELPER FUNCTION — padZero
//  Adds a leading zero to numbers less than 10.
//  Example:  padZero(7)  → "07"
//            padZero(12) → "12"
// =========================================================
function padZero(number) {
  return number < 10 ? "0" + number : String(number);
}

// =========================================================
//  HELPER FUNCTION — tickAnimate
//  Briefly adds a CSS class to a time-value element to
//  trigger a small scale animation each second.
// =========================================================
function tickAnimate(element) {
  // Remove the class first (in case it was already there)
  element.classList.remove("tick");

  // Force a reflow so the browser registers the removal
  // before we add the class again.
  void element.offsetWidth;

  // Add it back — this triggers the @keyframes "tickAnim"
  element.classList.add("tick");
}

// =========================================================
//  MAIN FUNCTION — updateClock
//  Called immediately on load, then every 1000ms.
// =========================================================
function updateClock() {

  // ----- Step 1: Get current date and time -----
  const now = new Date();

  // ----- Step 2: Extract raw time parts -----
  let hours   = now.getHours();   // 0–23 (24-hour format)
  const minutes = now.getMinutes();   // 0–59
  const seconds = now.getSeconds();   // 0–59

  // ----- Step 3: Determine AM or PM -----
  const amOrPm = hours >= 12 ? "PM" : "AM";

  // ----- Step 4: Convert to 12-hour format -----
  // 0 hours  (midnight) → 12 AM
  // 12 hours (noon)     → 12 PM
  // 13 hours            → 1 PM
  hours = hours % 12;   // gives 0 for midnight, so fix below:
  hours = hours || 12;  // if hours is 0, make it 12

  // ----- Step 5: Pad single digits with leading zero -----
  const displayHours   = padZero(hours);
  const displayMinutes = padZero(minutes);
  const displaySeconds = padZero(seconds);

  // ----- Step 6: Update the Time in the DOM -----
  hoursEl.textContent   = displayHours;
  minutesEl.textContent = displayMinutes;
  secondsEl.textContent = displaySeconds;

  // Animate each value on every tick
  tickAnimate(hoursEl);
  tickAnimate(minutesEl);
  tickAnimate(secondsEl);

  // ----- Step 7: Update AM / PM badge -----
  ampmEl.textContent = amOrPm;

  // ----- Step 8: Build the Date String -----
  // Example output: "Monday, June 16, 2025"
  const dateOptions = {
    weekday: "long",   // e.g. "Monday"
    year:    "numeric", // e.g. "2025"
    month:   "long",   // e.g. "June"
    day:     "numeric", // e.g. "16"
  };

  // toLocaleDateString formats the date for the user's locale
  const formattedDate = now.toLocaleDateString("en-US", dateOptions);
  dateTextEl.textContent = formattedDate;

  // ----- Step 9: Display the User's Timezone -----
  // Intl.DateTimeFormat gives us the timezone name (e.g. "Asia/Kolkata")
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // Also compute UTC offset (e.g. "+05:30")
  const offsetMinutes  = -now.getTimezoneOffset(); // getTimezoneOffset() is inverted
  const offsetHours    = Math.floor(Math.abs(offsetMinutes) / 60);
  const offsetMins     = Math.abs(offsetMinutes) % 60;
  const offsetSign     = offsetMinutes >= 0 ? "+" : "-";
  const utcOffset      = `UTC${offsetSign}${padZero(offsetHours)}:${padZero(offsetMins)}`;

  timezoneEl.textContent = `${timezone}  (${utcOffset})`;
}

// =========================================================
//  START THE CLOCK
//  1. Call once immediately so the page doesn't show "00"
//     for the first second.
//  2. Then schedule it to run every 1000ms (1 second).
// =========================================================
updateClock(); // Immediate call on page load

setInterval(updateClock, 1000); // Repeat every second
