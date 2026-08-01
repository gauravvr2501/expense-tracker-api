/*Test
const request = require("supertest");
const app = require("../src/app");

describe("Expense Tracker API", () => {

    test("GET /expenses should return 200", async () => {

        const response = await request(app).get("/expenses");

        expect(response.statusCode).toBe(200);
    });

});*/

const request = require("supertest");
const app = require("../src/app");

describe("Expense Tracker API", () => {

    let expenseId;

    test("POST /expenses should create a new expense", async () => {
        const response = await request(app)
            .post("/expenses")
            .send({
                title: "Pizza",
                amount: 350,
                category: "Food",
                date: "2026-08-01"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.expense.title).toBe("Pizza");

        expenseId = response.body.expense.id;
    });

    test("GET /expenses should return all expenses", async () => {
        const response = await request(app).get("/expenses");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
    });

    test("GET /expenses?category=Food should filter expenses", async () => {
        const response = await request(app)
            .get("/expenses?category=Food");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);

        response.body.forEach(expense => {
            expect(expense.category).toBe("Food");
        });
    });

    test("GET /expenses/total should return total expenses", async () => {
        const response = await request(app)
            .get("/expenses/total");

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty("total");
        expect(typeof response.body.total).toBe("number");
    });

    test("GET /expenses/total?category=Food should return total for Food", async () => {
        const response = await request(app)
            .get("/expenses/total?category=Food");

        expect(response.statusCode).toBe(200);
        expect(response.body).toHaveProperty("category");
        expect(response.body).toHaveProperty("total");
        expect(response.body.category).toBe("Food");
        expect(typeof response.body.total).toBe("number");
    });

    test("DELETE /expenses/:id should delete an expense", async () => {
        const response = await request(app)
            .delete(`/expenses/${expenseId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Expense Deleted Successfully");
    });

});