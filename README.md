# Expense Tracker API

## Project Overview

Expense Tracker API is a RESTful backend application that helps users manage their daily expenses.

The API provides functionality to:
- Add a new expense
- Retrieve all expenses
- Retrieve an expense by ID
- Update an existing expense
- Delete an expense 

The project also includes Swagger API Documentation for easy API testing and exploration.

## Tech Stack Used

- Node.js
- Express.js
- JavaScript 
- Swagger UI
- Local JSON file for data storage

## How to Run the Server

Start the application

```bash
npm run dev
```

The Server will start running at:

```
http://localhost:3000
```
## Swagger API documentation

Open the following URL in your browser:

```
http://localhost:3000/api-docs
```
Swagger UI allows you to view and test all available API endpoints.

## How to Run Tests

Run the test command:

``` bash
npm test
```
## API Endpoints

### 1. Create Expense

**POST**

```
/expenses
```

Request Body:

```json
{
  "title": "Food",
  "amount": 250,
  "category": "Food",
  "date": "2026-08-01"
}
```

---

### 2. Get All Expenses

**GET**

```
/expenses
```

Returns all expenses.

---

### 3. Get Expense By ID

**GET**

```
/expenses/:id
```

Example:

```
/expenses/1
```

Returns a single expense based on ID.

---

### 4. Update Expense

**PUT**

```
/expenses/:id
```

Example Request Body:

```json
{
  "amount": 300
}
```

---

### 5. Delete Expense

**DELETE**

```
/expenses/:id
```

Deletes an expense based on ID.

---
