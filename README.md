# Assignment 1 - Expenses API

- **Name:** Ataly Zhailybaev
- **Group:** SE-2530
- **Student ID last digit:** 9
- **Variant:** 9 (Expenses, `/api/expenses`)

Simple REST API built with pure Node.js (no Express or other frameworks). Data is stored in `data/expenses.json`.

## Setup and Run

Needs Node.js 22 or newer.

```bash
npm install
npm start
```

For development (auto-reload):

```bash
npm run dev
```

By default the server runs on `http://localhost:3000`. You can change it with the `PORT` environment variable.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| GET | `/` | Student info, variant and list of routes |
| GET | `/api/expenses` | Get all expenses (optional `?category=<value>`) |
| GET | `/api/expenses/:id` | Get one expense by id |
| POST | `/api/expenses` | Add a new expense |
| PUT | `/api/expenses/:id` | Replace an expense completely |
| PATCH | `/api/expenses/:id` | Update specific fields of an expense |
| DELETE | `/api/expenses/:id` | Delete an expense |

## curl examples

GET `/`
```bash
curl -i http://localhost:3000/
```

GET `/api/expenses`
```bash
curl -i http://localhost:3000/api/expenses
curl -i "http://localhost:3000/api/expenses?category=food"
```

GET `/api/expenses/:id`
```bash
curl -i http://localhost:3000/api/expenses/22222222-2222-4222-8222-222222222201
```

POST `/api/expenses`
```bash
curl -i -X POST http://localhost:3000/api/expenses \
  -H "Content-Type: application/json" \
  -d '{"description":"Beshbarmak","amount":2400,"category":"food","date":"2026-12-14"}'
```

PUT `/api/expenses/:id`
```bash
curl -i -X PUT http://localhost:3000/api/expenses/22222222-2222-4222-8222-222222222201 \
  -H "Content-Type: application/json" \
  -d '{"description":"Big doner","amount":2100,"category":"food","date":"2026-12-10"}'
```

PATCH `/api/expenses/:id`
```bash
curl -i -X PATCH http://localhost:3000/api/expenses/22222222-2222-4222-8222-222222222201 \
  -H "Content-Type: application/json" \
  -d '{"amount":2200}'
```

DELETE `/api/expenses/:id`
```bash
curl -i -X DELETE http://localhost:3000/api/expenses/22222222-2222-4222-8222-222222222205
```

## Postman

The collection is in `postman/ass1.postman.coll.json` (7 main requests + 4 error cases).


