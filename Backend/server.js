const express = require("express");

const expenseRoutes = require("./routes/expenseRoutes");

const app = express();

const PORT = process.env.PORT || 5000;


app.use(express.json());

app.get("/", (req, res) => {
    res.status(200).json({
        message: "Expense Tracker API is running"
    });
});

app.use(expenseRoutes);

app.listen(PORT, () => {
    console.log(`Server running at PORT:${PORT}`);
});