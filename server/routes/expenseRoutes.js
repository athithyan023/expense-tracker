import express from "express";
import Expense from "../models/expense.js";

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const expenses = await Expense.find();
        res.status(200).json(expenses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



router.post("/", async (req, res) => {
    try {
        const { title, amount, category } = req.body;

        if (!title?.trim() || !category || amount === undefined || amount === "") {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        if (!Number.isFinite(Number(amount)) || Number(amount) <= 0) {
            return res.status(400).json({
                message: "Amount must be greater than zero"
            });
        }

        const newExpense = new Expense({
            title,
            amount: Number(amount),
            category
        });

        const savedExpense = await newExpense.save();

        res.status(201).json(savedExpense);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



router.delete("/:id", async (req, res) => {
    try {
        const deletedExpense = await Expense.findByIdAndDelete(req.params.id);

        if (!deletedExpense) {
            return res.status(404).json({
                message: "Expense not found"
            });
        }

        res.status(200).json({
            message: "Expense deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

export default router;