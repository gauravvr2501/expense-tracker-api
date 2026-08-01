const fs = require("fs");
const path = require("path");
const { randomUUID  } = require("crypto");

const filePath = path.join(__dirname, "../data/expenses.json");

function getExpenses() {
    const data = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(data);
}

function saveExpenses(expenses) {
    fs.writeFileSync(filePath, JSON.stringify(expenses, null, 2));
}

function addExpense(expense) {
    const expenses = getExpenses();

    const newExpense = {
        id: randomUUID(),
        ...expense,
    };

    expenses.push(newExpense);
    saveExpenses(expenses);

    return newExpense;
}

const getExpensesByCategory=(category)=>{
    const expenses=getExpenses();

    return expenses.filter(
        (expense)=>expense.category.toLowerCase()===category.toLowerCase()   
    );
};

/*Total Expenses*/
const getTotalExpenses = () => {
    const expenses = getExpenses();

    return expenses.reduce((total, expense) => {
        return total + Number(expense.amount);
    }, 0);
};

const getTotalByCategory = (category) => {
    const expenses = getExpensesByCategory(category);

    return expenses.reduce((total, expense) => {
        return total + Number(expense.amount);
    }, 0);
};

/*Delete Expense by ID*/ 
const deleteExpense=(id)=>{
    const expenses=getExpenses();
    const expenseIndex=expenses.findIndex((expense)=>expense.id===id);
    if (expenseIndex=== -1){
        return null;
    }
    const deleteExpense=expenses.splice(expenseIndex,1)[0];
    saveExpenses(expenses);
    return deleteExpense;
};


module.exports = {
    getExpenses,
    addExpense,
    getExpensesByCategory,
    getTotalExpenses,
    getTotalByCategory,
    deleteExpense,
};


