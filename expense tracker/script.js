/*
 * Expense Tracker - script.js
 * Author: Bhavishya Kumar
 * Description: Handles all app logic including adding transactions,
 *              calculating totals, rendering the list, filtering,
 *              and saving/loading from localStorage.
 */

// =============================================
// 1. CONSTANTS & STATE
// =============================================

// The key used to store transactions in localStorage
const STORAGE_KEY = 'expense_tracker_transactions';

// This array holds all transaction objects in memory
let transactions = [];

// Keeps track of which item is being deleted (used by the modal)
let pendingDeleteId = null;

// Tracks which filter is currently active: 'all', 'income', 'expense'
let activeFilter = 'all';


// =============================================
// 2. DOM ELEMENT REFERENCES
// =============================================

const form            = document.getElementById('transaction-form');
const descInput       = document.getElementById('description');
const amountInput     = document.getElementById('amount');
const categorySelect  = document.getElementById('category');
const descError       = document.getElementById('desc-error');
const amountError     = document.getElementById('amount-error');
const catError        = document.getElementById('cat-error');

const balanceEl       = document.getElementById('balance');
const totalIncomeEl   = document.getElementById('total-income');
const totalExpenseEl  = document.getElementById('total-expense');

const transactionList = document.getElementById('transaction-list');
const emptyState      = document.getElementById('empty-state');
const clearAllBtn     = document.getElementById('clear-all-btn');

const filterBtns      = document.querySelectorAll('.filter-btn');

const modalBackdrop   = document.getElementById('modal-backdrop');
const modalBody       = document.getElementById('modal-body');
const modalCancel     = document.getElementById('modal-cancel');
const modalConfirm    = document.getElementById('modal-confirm');

const toast           = document.getElementById('toast');


// =============================================
// 3. INIT - Load data when the page loads
// =============================================

function init() {
  // Load transactions from localStorage (if any exist)
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      transactions = JSON.parse(saved);
    } catch (e) {
      // If the saved data is corrupted, start fresh
      transactions = [];
    }
  }

  // Render the UI with the loaded data
  renderTransactions();
  updateSummary();
}


// =============================================
// 4. GENERATE UNIQUE ID
// =============================================

/*
 * Creates a simple unique ID using the current timestamp.
 * Good enough for a client-side project like this.
 */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}


// =============================================
// 5. FORMAT CURRENCY
// =============================================

/*
 * Formats a number as a USD currency string.
 * Example: 1234.5 -> "$1,234.50"
 */
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2
  }).format(amount);
}


// =============================================
// 6. FORMAT DATE
// =============================================

/*
 * Converts a timestamp into a readable date string.
 * Example: 1718500000000 -> "Jun 16, 2026"
 */
function formatDate(timestamp) {
  return new Date(timestamp).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}


// =============================================
// 7. SAVE TO LOCALSTORAGE
// =============================================

function saveToStorage() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}


// =============================================
// 8. UPDATE SUMMARY (Balance, Income, Expenses)
// =============================================

function updateSummary() {
  // Calculate total income
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  // Calculate total expenses
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  // Update the DOM
  balanceEl.textContent   = formatCurrency(balance);
  totalIncomeEl.textContent  = formatCurrency(totalIncome);
  totalExpenseEl.textContent = formatCurrency(totalExpense);

  // Change balance color based on positive or negative value
  balanceEl.classList.remove('positive', 'negative');
  if (balance > 0) {
    balanceEl.classList.add('positive');
  } else if (balance < 0) {
    balanceEl.classList.add('negative');
  }
}


// =============================================
// 9. RENDER TRANSACTIONS
// =============================================

function renderTransactions() {
  // Filter the list based on the active filter tab
  const filtered = transactions.filter(t => {
    if (activeFilter === 'all') return true;
    return t.type === activeFilter;
  });

  // Clear the current list
  transactionList.innerHTML = '';

  // Show or hide the empty state message
  if (filtered.length === 0) {
    emptyState.classList.add('visible');
  } else {
    emptyState.classList.remove('visible');
  }

  // Show newest transactions first (reverse order)
  const reversed = [...filtered].reverse();

  // Create and append each transaction item
  reversed.forEach(transaction => {
    const li = createTransactionElement(transaction);
    transactionList.appendChild(li);
  });
}


// =============================================
// 10. CREATE A SINGLE TRANSACTION LIST ITEM
// =============================================

function createTransactionElement(transaction) {
  const li = document.createElement('li');
  li.classList.add('transaction-item');
  li.classList.add(transaction.type === 'income' ? 'income-item' : 'expense-item');
  li.dataset.id = transaction.id;

  // The icon shows the first letter of the category
  const iconLetter = transaction.category.charAt(0).toUpperCase();
  const sign       = transaction.type === 'income' ? '+' : '-';

  li.innerHTML = `
    <div class="transaction-icon" aria-hidden="true">${iconLetter}</div>
    <div class="transaction-info">
      <p class="transaction-description" title="${escapeHtml(transaction.description)}">
        ${escapeHtml(transaction.description)}
      </p>
      <p class="transaction-meta">${escapeHtml(transaction.category)} &middot; ${formatDate(transaction.date)}</p>
    </div>
    <div class="transaction-right">
      <span class="transaction-amount">${sign}${formatCurrency(transaction.amount)}</span>
      <button
        class="btn-icon"
        aria-label="Delete ${escapeHtml(transaction.description)}"
        data-id="${transaction.id}"
      >&#x2715;</button>
    </div>
  `;

  // Attach delete handler to the button inside this item
  const deleteBtn = li.querySelector('.btn-icon');
  deleteBtn.addEventListener('click', () => {
    openDeleteModal(transaction.id, transaction.description);
  });

  return li;
}


// =============================================
// 11. ESCAPE HTML (security: prevent XSS)
// =============================================

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}


// =============================================
// 12. ADD TRANSACTION
// =============================================

function addTransaction(event) {
  event.preventDefault();

  // Clear previous errors
  clearErrors();

  // Read input values
  const type        = document.querySelector('input[name="transaction-type"]:checked').value;
  const description = descInput.value.trim();
  const amountRaw   = amountInput.value.trim();
  const category    = categorySelect.value;

  // Validate inputs
  let isValid = true;

  if (description === '') {
    descError.textContent = 'Please enter a description.';
    descInput.classList.add('input-error');
    isValid = false;
  }

  const amount = parseFloat(amountRaw);
  if (amountRaw === '' || isNaN(amount) || amount <= 0) {
    amountError.textContent = 'Please enter a valid amount greater than 0.';
    amountInput.classList.add('input-error');
    isValid = false;
  }

  if (category === '') {
    catError.textContent = 'Please select a category.';
    categorySelect.classList.add('input-error');
    isValid = false;
  }

  // Stop if validation failed
  if (!isValid) return;

  // Build the transaction object
  const newTransaction = {
    id:          generateId(),
    type:        type,
    description: description,
    amount:      parseFloat(amount.toFixed(2)),
    category:    category,
    date:        Date.now()
  };

  // Add to the start of the array
  transactions.push(newTransaction);

  // Save and update the UI
  saveToStorage();
  renderTransactions();
  updateSummary();

  // Reset the form
  form.reset();
  // Re-select the default category placeholder after reset
  categorySelect.selectedIndex = 0;

  showToast(`${type === 'income' ? 'Income' : 'Expense'} added successfully.`, 'success');
}


// =============================================
// 13. CLEAR VALIDATION ERRORS
// =============================================

function clearErrors() {
  descError.textContent   = '';
  amountError.textContent = '';
  catError.textContent    = '';
  descInput.classList.remove('input-error');
  amountInput.classList.remove('input-error');
  categorySelect.classList.remove('input-error');
}


// =============================================
// 14. DELETE A SINGLE TRANSACTION
// =============================================

function deleteTransaction(id) {
  // Remove the transaction with the matching id
  transactions = transactions.filter(t => t.id !== id);
  saveToStorage();
  renderTransactions();
  updateSummary();
  showToast('Transaction deleted.', 'info');
}


// =============================================
// 15. CLEAR ALL TRANSACTIONS
// =============================================

function clearAllTransactions() {
  transactions = [];
  saveToStorage();
  renderTransactions();
  updateSummary();
  showToast('All transactions cleared.', 'info');
}


// =============================================
// 16. MODAL (Confirm Delete)
// =============================================

function openDeleteModal(id, description) {
  pendingDeleteId = id;
  modalBody.textContent = `Delete "${description}"? This action cannot be undone.`;
  modalBackdrop.removeAttribute('hidden');
}

function closeModal() {
  pendingDeleteId = null;
  modalBackdrop.setAttribute('hidden', '');
}


// =============================================
// 17. FILTER TRANSACTIONS
// =============================================

function setFilter(filter) {
  activeFilter = filter;

  // Update active class on filter buttons
  filterBtns.forEach(btn => {
    if (btn.dataset.filter === filter) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });

  renderTransactions();
}


// =============================================
// 18. TOAST NOTIFICATION
// =============================================

let toastTimeout = null;

/*
 * Shows a brief notification message at the bottom of the screen.
 * type can be: 'success', 'error', or 'info'
 */
function showToast(message, type = 'info') {
  toast.textContent = message;

  // Remove old type classes
  toast.classList.remove('toast-success', 'toast-error', 'toast-info');
  toast.classList.add(`toast-${type}`);

  // Show the toast
  toast.classList.add('show');

  // Hide it after 2.8 seconds
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 2800);
}


// =============================================
// 19. EVENT LISTENERS
// =============================================

// Form submit - add transaction
form.addEventListener('submit', addTransaction);

// Clear input errors as user starts typing/changing
descInput.addEventListener('input', () => {
  descError.textContent = '';
  descInput.classList.remove('input-error');
});

amountInput.addEventListener('input', () => {
  amountError.textContent = '';
  amountInput.classList.remove('input-error');
});

categorySelect.addEventListener('change', () => {
  catError.textContent = '';
  categorySelect.classList.remove('input-error');
});

// Clear all button - opens a modal for confirmation
clearAllBtn.addEventListener('click', () => {
  if (transactions.length === 0) {
    showToast('No transactions to clear.', 'error');
    return;
  }
  pendingDeleteId = 'all'; // special flag meaning "delete all"
  modalBody.textContent = 'This will permanently delete all transactions. Are you sure?';
  modalBackdrop.removeAttribute('hidden');
});

// Modal cancel button
modalCancel.addEventListener('click', closeModal);

// Modal confirm button
modalConfirm.addEventListener('click', () => {
  if (pendingDeleteId === 'all') {
    clearAllTransactions();
  } else if (pendingDeleteId) {
    deleteTransaction(pendingDeleteId);
  }
  closeModal();
});

// Close modal when clicking outside of it
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) {
    closeModal();
  }
});

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modalBackdrop.hasAttribute('hidden')) {
    closeModal();
  }
});

// Filter buttons
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    setFilter(btn.dataset.filter);
  });
});


// =============================================
// 20. START THE APP
// =============================================

init();
