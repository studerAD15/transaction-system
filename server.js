require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");

const transferRoute = require("./routes/transfer");
const store = require("./lib/store");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

mongoose.connection.on("connected", () => {
    console.log("MongoDB connected");
});

mongoose.connection.on("error", (error) => {
    console.error("MongoDB error:", error.message);
});

mongoose.connection.on("disconnected", () => {
    console.warn("MongoDB disconnected");
});

app.get("/api/health", (_req, res) => {
    res.json({ status: "ok" });
});

app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.use("/api", transferRoute);

async function start() {
    try {
        const storeStatus = await store.init();

        if (storeStatus.mode === "memory") {
            console.warn(`Starting with in-memory storage: ${storeStatus.reason}`);
        }

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Startup failed:", error.message);
        process.exit(1);
    }
}

start();
