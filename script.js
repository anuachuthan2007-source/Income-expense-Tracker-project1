// Get HTML elements

const form = document.getElementById("transactionForm");

const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");

const transactionList = document.getElementById("transactionList");
const error = document.getElementById("error");

// Load saved transactions

let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// Add transaction

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const desc = description.value.trim();
    const amt = Number(amount.value);

    if (desc === "" || !date.value || !category.value) {
        error.textContent = "Please fill all fields!";
        return;
    }

    if (!Number.isFinite(amt) || amt <= 0) {
        error.textContent = "Enter a valid positive amount!";
        return;
    }

    const transaction = {
        id: Date.now(),
        description: desc,
        amount: amt,
        type: type.value,
        category: category.value,
        date: date.value
    };

    transactions.push(transaction);

    saveData();

    form.reset();

    error.textContent = "";

    displayTransactions();

});

// Save data in LocalStorage

function saveData() {

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

}

// Display transactions

function displayTransactions() {

    transactionList.innerHTML = "";

    let income = 0;
    let expense = 0;

    transactions.forEach(function(item) {

        if (item.type === "income") {
            income += item.amount;
        } else {
            expense += item.amount;
        }

        const div = document.createElement("div");

        div.className = "transaction";

        const details = document.createElement("div");

        const title = document.createElement("h4");
        title.textContent = item.description;

        const info = document.createElement("small");
        info.textContent =
            item.category + " | " + item.date;

        details.appendChild(title);
        details.appendChild(info);

        const right = document.createElement("div");

        const price = document.createElement("span");

        price.className =
            item.type === "income"
            ? "income-text"
            : "expense-text";

        price.textContent =
            (item.type === "income" ? "+ ₹" : "- ₹") +
            item.amount.toFixed(2);

        const deleteButton = document.createElement("button");

        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(item.id);
        });

        right.appendChild(price);
        right.appendChild(document.createElement("br"));
        right.appendChild(deleteButton);

        div.appendChild(details);
        div.appendChild(right);

        transactionList.appendChild(div);

    });

    // Update summary

    totalIncome.textContent = "₹" + income.toFixed(2);

    totalExpense.textContent = "₹" + expense.toFixed(2);

    balance.textContent =
        "₹" + (income - expense).toFixed(2);

    // Empty state

    if (transactions.length === 0) {

        transactionList.innerHTML =
            '<p class="empty">No transactions yet. Add your first transaction!</p>';

    }

}

// Delete transaction

function deleteTransaction(id) {

    transactions = transactions.filter(function(item) {
        return item.id !== id;
    });

    saveData();

    displayTransactions();

  // Category-wise expense summary

const categorySummary = document.getElementById("categorySummary");

const categoryTotals = {};

transactions
    .filter(item => item.type === "expense")
    .forEach(item => {
        categoryTotals[item.category] =
            (categoryTotals[item.category] || 0) + item.amount;
    });

const categories = Object.entries(categoryTotals);

if (categories.length === 0) {
    categorySummary.textContent = "No expenses to display.";
} else {

    const maxAmount = Math.max(...categories.map(item => item[1]));

    categorySummary.innerHTML = categories.map(([name, total]) => `
        <div class="category-item">
            <strong>${name} - ₹${total.toFixed(2)}</strong>
            <div class="category-bar"
                 style="width:${(total / maxAmount) * 100}%">
            </div>
        </div>
    `).join("");

}

  
}

// Initial display

displayTransactions();
// Dark and Light Mode

const themeToggle = document.getElementById("themeToggle");

// Load saved theme

let darkMode = localStorage.getItem("darkMode") === "true";

function updateTheme() {

    document.body.classList.toggle("dark-mode", darkMode);

    themeToggle.textContent = darkMode
        ? "☀️ Light Mode"
        : "🌙 Dark Mode";

    localStorage.setItem("darkMode", darkMode);

}

// Toggle theme

themeToggle.addEventListener("click", function() {

    darkMode = !darkMode;

    updateTheme();

});

// Initial theme

updateTheme();