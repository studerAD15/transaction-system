const accountsGrid = document.getElementById("accountsGrid");
const transactionsBody = document.getElementById("transactionsBody");
const transferForm = document.getElementById("transferForm");
const fromAccount = document.getElementById("fromAccount");
const toAccount = document.getElementById("toAccount");
const amountInput = document.getElementById("amount");
const statusMessage = document.getElementById("statusMessage");
const refreshButton = document.getElementById("refreshButton");
const resetButton = document.getElementById("resetButton");

function formatCurrency(value) {
    return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 2
    }).format(value);
}

function formatDate(value) {
    return new Intl.DateTimeFormat("en-IN", {
        dateStyle: "medium",
        timeStyle: "short"
    }).format(new Date(value));
}

function setStatus(message, type = "") {
    statusMessage.textContent = message;
    statusMessage.className = "status-message";

    if (type) {
        statusMessage.classList.add(type);
    }
}

function buildOptions(accounts) {
    const options = accounts.map((account) => `<option value="${account.name}">${account.name}</option>`);
    fromAccount.innerHTML = options.join("");
    toAccount.innerHTML = options.join("");

    if (accounts.length > 1) {
        toAccount.selectedIndex = 1;
    }
}

function renderAccounts(accounts) {
    accountsGrid.innerHTML = accounts.map((account) => `
        <article class="account-card">
            <h3>${account.name}</h3>
            <p>${formatCurrency(account.balance)}</p>
        </article>
    `).join("");

    buildOptions(accounts);
}

function renderTransactions(transactions) {
    if (transactions.length === 0) {
        transactionsBody.innerHTML = `
            <tr>
                <td colspan="5">No transactions yet.</td>
            </tr>
        `;
        return;
    }

    transactionsBody.innerHTML = transactions.map((transaction) => `
        <tr>
            <td><span class="pill ${transaction.status === "SUCCESS" ? "success" : "failed"}">${transaction.status}</span></td>
            <td>${transaction.fromAccount}</td>
            <td>${transaction.toAccount}</td>
            <td>${formatCurrency(transaction.amount)}</td>
            <td>${formatDate(transaction.createdAt || transaction.timestamp)}</td>
        </tr>
    `).join("");
}

async function request(url, options) {
    const response = await fetch(url, {
        headers: {
            "Content-Type": "application/json"
        },
        ...options
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || data.message || "Request failed.");
    }

    return data;
}

async function loadDashboard() {
    const [accounts, transactions] = await Promise.all([
        request("/api/accounts"),
        request("/api/transactions")
    ]);

    renderAccounts(accounts);
    renderTransactions(transactions);
}

transferForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    try {
        const payload = {
            from: fromAccount.value,
            to: toAccount.value,
            amount: Number(amountInput.value)
        };

        const result = await request("/api/transfer", {
            method: "POST",
            body: JSON.stringify(payload)
        });

        setStatus(result.message, "success");
        transferForm.reset();
        amountInput.value = "";
        await loadDashboard();
    } catch (error) {
        setStatus(error.message, "error");
    }
});

refreshButton.addEventListener("click", async () => {
    try {
        await loadDashboard();
        setStatus("Dashboard refreshed.", "success");
    } catch (error) {
        setStatus(error.message, "error");
    }
});

resetButton.addEventListener("click", async () => {
    try {
        await request("/api/demo/reset", { method: "POST" });
        setStatus("Demo data reset.", "success");
        await loadDashboard();
    } catch (error) {
        setStatus(error.message, "error");
    }
});

loadDashboard().catch((error) => {
    setStatus(error.message, "error");
});
