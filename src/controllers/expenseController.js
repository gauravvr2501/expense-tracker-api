const expenseService = require("../services/expenseService");

const addExpense = (req, res) => {
    const { title, amount, category, date } = req.body;

    if (!title || !amount || !category || !date) {
        return res.status(400).json({
            message: "All fields are required",
        });
    }

    const expense = expenseService.addExpense({
        title,
        amount,
        category,
        date,
    });

    res.status(201).json({
        message: "Expense added successfully",
        expense,
    });
};

    const getAllExpenses = (req, res) => {
        const {category}=req.query;
        if(category){
            const filteredExpenses=expenseService.getExpensesByCategory(category);
            return res.status(200).json(filteredExpenses);
        }
        const expenses=expenseService.getExpenses();
    res.status(200).json(expenses);
};

/*Total Expenses*/
const getTotalExpenses=(req,res)=>{
    const {category}=req.query;
    if(category){
        const total=expenseService.getTotalByCategory(category);
        return res.status(200).json({
            category,total
        });
    }
    const total=expenseService.getTotalExpenses();
    res.status(200).json({
        total,
    });
};    

    /*const total=expenseService.getExpenses();
    res.status(200).json({
    total,
});*/

/* Delete Expense*/
const deleteExpense=(req,res)=>{
    const{id}=req.params;
    const deleteExpense=expenseService.deleteExpense(id);
    if(!deleteExpense){
        return res.status(404).json({
            message:"Expense not found",
        }); 
    }
    
    res.status(200).json({
        message:"Expense Deleted Successfully",
        deleteExpense,
    });
}
module.exports = {
    addExpense,
    getAllExpenses,
    getTotalExpenses,
    deleteExpense,
};