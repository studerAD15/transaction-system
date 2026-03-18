const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
    fromAccount: {
        type: String,
        required: true,
        trim: true
    },
    toAccount: {
        type: String,
        required: true,
        trim: true
    },
    amount: {
        type: Number,
        required: true,
        min: 0.01
    },
    status: {
        type: String,
        required: true,
        enum: ["SUCCESS", "FAILED"]
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("TransactionLog", transactionSchema);
