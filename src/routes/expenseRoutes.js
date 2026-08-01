const validateExpense=require("../middleware/validateExpense");
const express = require("express");
const router = express.Router();

const expenseController = require("../controllers/expenseController");

/**
 * @swagger
 * tags:
 *   name: Expenses
 *   description: Expense Management API
 */

/**
 * @swagger
 * /expenses:
 *   post:
 *     summary: Add a new expense
 *     tags: [Expenses]
 *     requestBody:
 *       required: true
 *       content:
 *          application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 title:
 *                   type: string
 *                 amount:
 *                    type: number
 *                 category:
 *                   type: string
 *                 date:
 *                   type: string
 *                   format: date
 *     responses:
 *       201:
 *         description: Expense added successfully
 */
router.post("/", expenseController.addExpense);

/**
 * @swagger
 * /expenses:
 *   get:
 *     summary: Get all expenses or filter by category
 *     tags: [Expenses]
 *     parameters:
 *       - in: query
 *         name: category
 *         required: false
 *         schema:
 *           type: string
 *         description: Filter expenses by category (e.g. Food)
 *     responses:
 *       200:
 *         description: List of expenses
 */
router.get("/", expenseController.getAllExpenses);

/**
 * @swagger
 * /expenses/total:
 *   get:
 *     summary: Get total expenses(overall by category)
 *     tags: [Expenses]
 *     parameters:
 *       - in: query
 *         name: category
 *         required: false
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Total expense amount
 */
router.get("/total", expenseController.getTotalExpenses);

/**
 * @swagger
 * /expenses/{id}:
 *   delete:
 *     summary: Delete an expense
 *     tags: [Expenses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *     responses:
 *       200:
 *         description: Expense deleted successfully
 */
router.delete("/:id",expenseController.deleteExpense);
router.post("/",validateExpense,expenseController.addExpense);
module.exports = router;