const express = require("express");
const router = express.Router();
const store = require("../lib/store");

function parseTransferPayload(body) {
    const from = body.from?.trim();
    const to = body.to?.trim();
    const amount = Number(body.amount);

    if (!from || !to) {
        return { error: "Both source and destination accounts are required." };
    }

    if (from === to) {
        return { error: "Source and destination accounts must be different." };
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        return { error: "Amount must be a number greater than zero." };
    }

    return { from, to, amount };
}

router.get("/accounts", async (_req, res) => {
    const accounts = await store.getAccounts();
    res.json(accounts);
});

router.get("/transactions", async (_req, res) => {
    const transactions = await store.getTransactions();
    res.json(transactions);
});

router.post("/demo/reset", async (_req, res) => {
    const accounts = await store.resetDemoData();

    res.json({
        message: "Demo data reset.",
        accounts
    });
});

router.post("/transfer", async (req, res) => {
    const payload = parseTransferPayload(req.body);

    if (payload.error) {
        res.status(400).json({
            message: "Transaction Failed",
            error: payload.error
        });
        return;
    }

    const { from, to, amount } = payload;
    try {
        const result = await store.transfer({ from, to, amount });
        res.json(result);
    } catch (error) {
        res.status(400).json({
            message: "Transaction failed.",
            error: error.message
        });
    }
});

module.exports = router;
