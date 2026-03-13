const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

/**
 * - Routes required
 */
const authRouter = require("./routes/auth.routes");
const { default: connectDB } = require("./config/db");
const accountRouter = require("./routes/account.routes");
const transactionRoutes = require("./routes/transaction.routes");

connectDB();

/**
 * - Use Routes
 */
app.get("/", (req, res) => {
  res.status(200).json({
    service: "NeoLedger API",
    description: "Ledger Based Banking Transaction System 🚀",
    version: "1.0.0",
    status: "running",
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRouter);
app.use("/api/accounts", accountRouter);
app.use("/api/transactions", transactionRoutes);

module.exports = app;
