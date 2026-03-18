const mongoose = require("mongoose");

const Account = require("../models/Account");
const TransactionLog = require("../models/TransactionLog");

const DEMO_ACCOUNTS = [
    { name: "Aarav", balance: 12500 },
    { name: "Diya", balance: 9800 },
    { name: "Kabir", balance: 15400 },
    { name: "Meera", balance: 11200 }
];

let useMemoryStore = false;
let memoryAccounts = [];
let memoryTransactions = [];

function clone(value) {
    return JSON.parse(JSON.stringify(value));
}

function seedMemoryAccounts() {
    memoryAccounts = DEMO_ACCOUNTS.map((account) => ({
        ...account,
        _id: `${account.name.toLowerCase()}-${Date.now()}`
    }));
}

async function ensureMongoAccounts() {
    const accountCount = await Account.countDocuments();

    if (accountCount === 0) {
        await Account.insertMany(DEMO_ACCOUNTS);
    }
}

async function init() {
    const mongoUri = process.env.MONGO_URI;

    if (!mongoUri) {
        useMemoryStore = true;
        seedMemoryAccounts();
        return {
            mode: "memory",
            reason: "MONGO_URI is not configured."
        };
    }

    try {
        await mongoose.connect(mongoUri, {
            serverSelectionTimeoutMS: 10000
        });
        await ensureMongoAccounts();

        return { mode: "mongo" };
    } catch (error) {
        useMemoryStore = true;
        seedMemoryAccounts();

        return {
            mode: "memory",
            reason: error.message
        };
    }
}

async function getAccounts() {
    if (useMemoryStore) {
        return clone(memoryAccounts).sort((left, right) => left.name.localeCompare(right.name));
    }

    return Account.find().sort({ name: 1 }).lean();
}

async function getTransactions() {
    if (useMemoryStore) {
        return clone(memoryTransactions)
            .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
            .slice(0, 20);
    }

    return TransactionLog.find()
        .sort({ createdAt: -1 })
        .limit(20)
        .lean();
}

async function resetDemoData() {
    if (useMemoryStore) {
        seedMemoryAccounts();
        memoryTransactions = [];
        return getAccounts();
    }

    await Account.deleteMany({});
    await TransactionLog.deleteMany({});
    await Account.insertMany(DEMO_ACCOUNTS);

    return Account.find().sort({ name: 1 }).lean();
}

async function transfer({ from, to, amount }) {
    if (useMemoryStore) {
        const sender = memoryAccounts.find((account) => account.name === from);
        const receiver = memoryAccounts.find((account) => account.name === to);

        if (!sender || !receiver) {
            throw new Error("Account not found.");
        }

        if (sender.balance < amount) {
            memoryTransactions.unshift({
                _id: `failed-${Date.now()}`,
                fromAccount: from,
                toAccount: to,
                amount,
                status: "FAILED",
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString()
            });
            throw new Error("Insufficient balance.");
        }

        sender.balance -= amount;
        receiver.balance += amount;

        memoryTransactions.unshift({
            _id: `success-${Date.now()}`,
            fromAccount: from,
            toAccount: to,
            amount,
            status: "SUCCESS",
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        });

        return {
            message: "Transaction successful.",
            balances: {
                [sender.name]: sender.balance,
                [receiver.name]: receiver.balance
            }
        };
    }

    const session = await mongoose.startSession();

    try {
        let responsePayload;

        await session.withTransaction(async () => {
            const sender = await Account.findOne({ name: from }).session(session);
            const receiver = await Account.findOne({ name: to }).session(session);

            if (!sender || !receiver) {
                throw new Error("Account not found.");
            }

            if (sender.balance < amount) {
                throw new Error("Insufficient balance.");
            }

            sender.balance -= amount;
            receiver.balance += amount;

            await sender.save({ session });
            await receiver.save({ session });

            await TransactionLog.create([{
                fromAccount: from,
                toAccount: to,
                amount,
                status: "SUCCESS"
            }], { session });

            responsePayload = {
                message: "Transaction successful.",
                balances: {
                    [sender.name]: sender.balance,
                    [receiver.name]: receiver.balance
                }
            };
        });

        return responsePayload;
    } catch (error) {
        await TransactionLog.create({
            fromAccount: from,
            toAccount: to,
            amount,
            status: "FAILED"
        });
        throw error;
    } finally {
        await session.endSession();
    }
}

function isUsingMemoryStore() {
    return useMemoryStore;
}

module.exports = {
    getAccounts,
    getTransactions,
    init,
    isUsingMemoryStore,
    resetDemoData,
    transfer
};
