/*Swagger*/
const swaggerUi =require("swagger-ui-express");
const swaggerSpec =require("./swagger");

const errorHandler=require("./middleware/errorHandler");
const express =require("express");

const expenseRoutes =require("./routes/expenseRoutes");

const app = express();

app.use(express.json());

app.use("/expenses", expenseRoutes);

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
module.exports = app;