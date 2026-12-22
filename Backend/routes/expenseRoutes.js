const express = require("express");

const router = express.Router();

const {
    getExpenses,
    addItem,
    deleteItem,
    updateItem
} = require("../controllers/expenseController");

router.get("/expenses", getExpenses);

router.post("/expenses", addItem);

router.put("/expenses/:id", updateItem);

router.delete("/expenses/:id", deleteItem);

module.exports = router;