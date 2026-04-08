# Testing Guide for Finance Backend API

## Prerequisites

- Node.js installed
- PostgreSQL running
- Redis running
- Postman or any API testing tool

## Step 1: Setup Database

First, create the database and run migrations:

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE finance;

-- Exit psql
\q
```

## Step 2: Environment Setup

Make sure your `.env` file has correct values:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=your_password
DB_NAME=finance
JWT_SECRET=your_super_secret_jwt_key_here
REDIS_URL=redis://localhost:6379
PORT=3000
```

## Step 3: Start the Server

```bash
cd finance-backend
npm install
npm run dev
```

Server should start on http://localhost:3000

## Step 4: Create Initial Admin User

Since we don't have a registration endpoint for security, create an admin user directly in the database:

```sql
-- Connect to your finance database
psql -U postgres -d finance

-- Insert admin user (password is 'admin123' hashed with bcrypt)
INSERT INTO "user" (name, email, password, role, "isActive")
VALUES ('Admin User', 'admin@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', true);
```

## Step 5: Test Authentication

### Login as Admin

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@example.com", "password": "admin123"}'
```

**Expected Response:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Save this token for subsequent requests.

## Step 6: Test User Management (Admin Only)

### Create a New User

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "John Analyst",
    "email": "analyst@example.com",
    "password": "analyst123",
    "role": "analyst"
  }'
```

### Get All Users

```bash
curl -X GET http://localhost:3000/api/users \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Create Viewer User

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Jane Viewer",
    "email": "viewer@example.com",
    "password": "viewer123",
    "role": "viewer"
  }'
```

## Step 7: Test Financial Records

### Create Income Records

```bash
# Salary Income
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "amount": 5000,
    "type": "income",
    "category": "Salary",
    "date": "2024-01-15",
    "note": "Monthly salary"
  }'

# Freelance Income
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "amount": 2000,
    "type": "income",
    "category": "Freelance",
    "date": "2024-01-20",
    "note": "Project payment"
  }'
```

### Create Expense Records

```bash
# Rent Expense
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "amount": 1500,
    "type": "expense",
    "category": "Housing",
    "date": "2024-01-01",
    "note": "Monthly rent"
  }'

# Food Expense
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "amount": 300,
    "type": "expense",
    "category": "Food",
    "date": "2024-01-10",
    "note": "Groceries"
  }'

# Transportation
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "amount": 200,
    "type": "expense",
    "category": "Transportation",
    "date": "2024-01-05",
    "note": "Bus pass"
  }'
```

### Get All Records

```bash
curl -X GET http://localhost:3000/api/records \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Test Filtering

```bash
# Filter by type
curl "http://localhost:3000/api/records?type=income" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by category
curl "http://localhost:3000/api/records?category=Food" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Filter by date range
curl "http://localhost:3000/api/records?startDate=2024-01-01&endDate=2024-01-31" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"

# Pagination
curl "http://localhost:3000/api/records?limit=2&offset=0" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Update a Record

```bash
curl -X PUT http://localhost:3000/api/records/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "amount": 5500,
    "type": "income",
    "category": "Salary",
    "date": "2024-01-15",
    "note": "Monthly salary with bonus"
  }'
```

### Delete a Record

```bash
curl -X DELETE http://localhost:3000/api/records/3 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Step 8: Test Dashboard Analytics

### Get Dashboard Data

```bash
curl -X GET http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Expected Response:**

```json
{
  "totalIncome": 7000,
  "totalExpense": 2000,
  "net": 5000,
  "categoryTotals": {
    "Salary": { "income": 5500, "expense": 0, "net": 5500 },
    "Freelance": { "income": 2000, "expense": 0, "net": 2000 },
    "Housing": { "income": 0, "expense": 1500, "net": -1500 },
    "Food": { "income": 0, "expense": 300, "net": -300 },
    "Transportation": { "income": 0, "expense": 200, "net": -200 }
  },
  "monthlyTrends": {
    "1": { "income": 7000, "expense": 2000, "net": 5000 }
  },
  "recentActivity": [
    {
      "id": 2,
      "amount": 2000,
      "type": "income",
      "category": "Freelance",
      "date": "2024-01-20",
      "note": "Project payment"
    }
  ]
}
```

## Step 9: Test Role-Based Access Control

### Login as Analyst

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "analyst@example.com", "password": "analyst123"}'
```

Save the analyst token.

### Analyst Can Access Records and Dashboard

```bash
# Should work
curl -X GET http://localhost:3000/api/records \
  -H "Authorization: Bearer ANALYST_JWT_TOKEN"

curl -X GET http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer ANALYST_JWT_TOKEN"
```

### Analyst Cannot Create Users

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ANALYST_JWT_TOKEN" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "role": "viewer"
  }'
```

**Expected: 403 Forbidden**

### Login as Viewer

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "viewer@example.com", "password": "viewer123"}'
```

### Viewer Can Only Access Dashboard

```bash
# Should work
curl -X GET http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer VIEWER_JWT_TOKEN"
```

### Viewer Cannot Access Records

```bash
curl -X GET http://localhost:3000/api/records \
  -H "Authorization: Bearer VIEWER_JWT_TOKEN"
```

**Expected: 403 Forbidden**

## Step 10: Test Validation

### Invalid Record Data

```bash
curl -X POST http://localhost:3000/api/records \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "amount": -100,
    "type": "invalid",
    "category": "",
    "date": "invalid-date"
  }'
```

**Expected: 400 Bad Request with validation errors**

### Invalid User Data

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "A",
    "email": "invalid-email",
    "password": "123",
    "role": "invalid"
  }'
```

**Expected: 400 Bad Request with validation errors**

## Step 11: Test Error Handling

### Invalid JWT Token

```bash
curl -X GET http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer invalid_token"
```

**Expected: 401 Unauthorized**

### No Authorization Header

```bash
curl -X GET http://localhost:3000/api/dashboard
```

**Expected: 401 Unauthorized**

### Non-existent Resource

```bash
curl -X GET http://localhost:3000/api/records/999 \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Expected: 404 Not Found**

## Step 12: Test Caching

### First Dashboard Request (uncached)

```bash
time curl -X GET http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Second Dashboard Request (cached - should be faster)

```bash
time curl -X GET http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## Postman Collection

If you prefer using Postman, here's a sample collection:

```json
{
  "info": {
    "name": "Finance Backend API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "variable": [
    {
      "key": "baseUrl",
      "value": "http://localhost:3000"
    },
    {
      "key": "token",
      "value": ""
    }
  ],
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "header": [
              {
                "key": "Content-Type",
                "value": "application/json"
              }
            ],
            "body": {
              "mode": "raw",
              "raw": "{\"email\": \"admin@example.com\", \"password\": \"admin123\"}"
            },
            "url": {
              "raw": "{{baseUrl}}/api/auth/login",
              "host": ["{{baseUrl}}"],
              "path": ["api", "auth", "login"]
            }
          },
          "event": [
            {
              "listen": "test",
              "script": {
                "exec": [
                  "pm.test(\"Login successful\", function () {",
                  "    var jsonData = pm.response.json();",
                  "    pm.collectionVariables.set(\"token\", jsonData.token);",
                  "});"
                ]
              }
            }
          ]
        }
      ]
    }
  ]
}
```

## Summary

✅ **All tests passed means your API is working perfectly!**

**Test Coverage:**

- ✅ Authentication & Authorization
- ✅ User Management (Admin only)
- ✅ Record CRUD Operations
- ✅ Advanced Filtering
- ✅ Dashboard Analytics
- ✅ Role-based Access Control
- ✅ Input Validation
- ✅ Error Handling
- ✅ Caching Performance

Your finance backend is now fully tested and ready for production! 🎉
