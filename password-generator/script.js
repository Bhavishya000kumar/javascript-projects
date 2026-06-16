// ============================================
// script.js - Password Generator Logic
// ============================================

// --- Character Sets ---
const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS   = '0123456789';
const SYMBOLS   = '!@#$%^&*()_+-=[]{}|;:,.<>?';

// --- Get References to DOM Elements ---
const passwordOutput = document.getElementById('password-output');
const copyBtn        = document.getElementById('copy-btn');
const generateBtn    = document.getElementById('generate-btn');
const lengthSlider   = document.getElementById('length-slider');
const lengthValue    = document.getElementById('length-value');
const strengthLabel  = document.getElementById('strength-label');

// Checkboxes
const uppercaseCheckbox = document.getElementById('uppercase');
const lowercaseCheckbox = document.getElementById('lowercase');
const numbersCheckbox   = document.getElementById('numbers');
const symbolsCheckbox   = document.getElementById('symbols');

// Strength bar segments
const bar1 = document.getElementById('bar-1');
const bar2 = document.getElementById('bar-2');
const bar3 = document.getElementById('bar-3');


// ============================================
// Update length display when slider moves
// ============================================
lengthSlider.addEventListener('input', function () {
  lengthValue.textContent = this.value;
});


// ============================================
// Generate Password Function
// ============================================
function generatePassword() {
  const length = parseInt(lengthSlider.value);

  // Collect which character types are selected
  const useUppercase = uppercaseCheckbox.checked;
  const useLowercase = lowercaseCheckbox.checked;
  const useNumbers   = numbersCheckbox.checked;
  const useSymbols   = symbolsCheckbox.checked;

  // Make sure at least one option is selected
  if (!useUppercase && !useLowercase && !useNumbers && !useSymbols) {
    passwordOutput.textContent = 'Select at least one option.';
    resetStrengthBars();
    return;
  }

  // Build the pool of characters to use
  let charPool = '';
  if (useUppercase) charPool += UPPERCASE;
  if (useLowercase) charPool += LOWERCASE;
  if (useNumbers)   charPool += NUMBERS;
  if (useSymbols)   charPool += SYMBOLS;

  // Build the password character by character
  // We also make sure at least one character from each selected type is included
  let password = '';

  // Step 1: Guarantee at least one of each selected type
  if (useUppercase) password += pickRandom(UPPERCASE);
  if (useLowercase) password += pickRandom(LOWERCASE);
  if (useNumbers)   password += pickRandom(NUMBERS);
  if (useSymbols)   password += pickRandom(SYMBOLS);

  // Step 2: Fill the rest with random characters from the full pool
  for (let i = password.length; i < length; i++) {
    password += pickRandom(charPool);
  }

  // Step 3: Shuffle the password so the guaranteed chars aren't always first
  password = shuffleString(password);

  // Display the result
  passwordOutput.textContent = password;

  // Update the strength indicator
  updateStrength(length, useUppercase, useLowercase, useNumbers, useSymbols);

  // Reset the copy button label if it was showing "Copied"
  copyBtn.textContent = 'Copy';
  copyBtn.classList.remove('copied');
}


// ============================================
// Pick a Random Character from a String
// ============================================
function pickRandom(str) {
  // Math.random() gives a float between 0 and 1
  // Multiply by the string length and floor it to get a random index
  const index = Math.floor(Math.random() * str.length);
  return str[index];
}


// ============================================
// Shuffle a String (Fisher-Yates Algorithm)
// ============================================
function shuffleString(str) {
  // Convert string to an array so we can swap elements
  const arr = str.split('');

  // Loop from the end backwards
  for (let i = arr.length - 1; i > 0; i--) {
    // Pick a random index from 0 to i
    const j = Math.floor(Math.random() * (i + 1));
    // Swap arr[i] and arr[j]
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr.join('');
}


// ============================================
// Evaluate and Display Password Strength
// ============================================
function updateStrength(length, upper, lower, numbers, symbols) {
  // Count how many character types are active
  const typeCount = [upper, lower, numbers, symbols].filter(Boolean).length;

  // Decide strength level based on length and variety
  // Weak:   short OR only one type
  // Medium: moderate length with some variety
  // Strong: long with multiple types

  let level = '';

  if (length < 10 || typeCount === 1) {
    level = 'weak';
  } else if (length < 16 || typeCount === 2) {
    level = 'medium';
  } else {
    level = 'strong';
  }

  applyStrengthUI(level);
}


// ============================================
// Apply Colors and Labels for Strength Level
// ============================================
function applyStrengthUI(level) {
  // Reset all bars first
  resetStrengthBars();

  if (level === 'weak') {
    bar1.style.backgroundColor = '#e05c5c';
    strengthLabel.textContent  = 'Weak';
    strengthLabel.style.color  = '#e05c5c';

  } else if (level === 'medium') {
    bar1.style.backgroundColor = '#e0a85c';
    bar2.style.backgroundColor = '#e0a85c';
    strengthLabel.textContent  = 'Medium';
    strengthLabel.style.color  = '#e0a85c';

  } else if (level === 'strong') {
    bar1.style.backgroundColor = '#5cb85c';
    bar2.style.backgroundColor = '#5cb85c';
    bar3.style.backgroundColor = '#5cb85c';
    strengthLabel.textContent  = 'Strong';
    strengthLabel.style.color  = '#5cb85c';
  }
}


// ============================================
// Reset Strength Bars to Default (empty) State
// ============================================
function resetStrengthBars() {
  bar1.style.backgroundColor = '';
  bar2.style.backgroundColor = '';
  bar3.style.backgroundColor = '';
  strengthLabel.textContent  = '--';
  strengthLabel.style.color  = '';
}


// ============================================
// Copy Password to Clipboard
// ============================================
copyBtn.addEventListener('click', function () {
  const text = passwordOutput.textContent;

  // Don't copy the placeholder or error messages
  if (!text || text === 'Click generate to create a password' || text === 'Select at least one option.') {
    return;
  }

  // Use the Clipboard API to copy
  navigator.clipboard.writeText(text).then(function () {
    // Give the user visual feedback
    copyBtn.textContent = 'Copied!';
    copyBtn.classList.add('copied');

    // Reset back to "Copy" after 2 seconds
    setTimeout(function () {
      copyBtn.textContent = 'Copy';
      copyBtn.classList.remove('copied');
    }, 2000);

  }).catch(function () {
    // Fallback if clipboard API is not available
    alert('Could not copy. Please copy manually.');
  });
});


// ============================================
// Generate Button Click Event
// ============================================
generateBtn.addEventListener('click', generatePassword);


// ============================================
// Auto-generate a password when the page loads
// ============================================
generatePassword();
