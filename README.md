# Finance Backend API

A comprehensive backend system for financial data processing and access control built with Node.js, Express, TypeORM, and PostgreSQL.

## Features

### User Management

- User registration and authentication
- Role-based access control (Admin, Analyst, Viewer)
- User status management (active/inactive)
- JWT-based authentication

### Financial Records Management

- Complete CRUD operations for financial records
- Advanced filtering by type, category, date range
- Pagination support
- Data validation

### Dashboard Analytics

- Total income, expense, and net balance
- Category-wise financial summaries
- Monthly trends and analytics
- Recent activity tracking
- Redis caching for performance

### Access Control

- **Viewer**: Can only view dashboard data
- **Analyst**: Can view records and access analytics
- **Admin**: Full access to create, update, and manage records and users

## Tech Stack

- **Backend**: Node.js with Express.js
- **Database**: PostgreSQL with TypeORM
- **Cache**: Redis
- **Authentication**: JWT
- **Password Hashing**: bcryptjs

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL
- Redis

### Installation

1. Clone the repository

```bash
git clone <repository-url>
cd finance-backend
```

2. Install dependencies

```bash
npm install
```

3. Environment Configuration
   Create a `.env` file in the root directory:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=your_db_user
DB_PASS=your_db_password
DB_NAME=finance
JWT_SECRET=your_jwt_secret_key
REDIS_URL=redis://localhost:6379
PORT=3000
```

4. Database Setup
   Make sure PostgreSQL is running and create the database:

```sql
CREATE DATABASE finance;
```

5. Start the server

```bash
npm run dev
```

The server will start on port 3000.

## API Endpoints

### Authentication

- `POST /api/auth/login` - User login

### Users (Admin Only)

- `POST /api/users` - Create user
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user
- `PATCH /api/users/:id/toggle-status` - Toggle user active status

### Records

- `POST /api/records` - Create record (Admin)
- `GET /api/records` - Get records with filtering (Admin, Analyst)
- `GET /api/records/:id` - Get record by ID (Admin, Analyst)
- `PUT /api/records/:id` - Update record (Admin)
- `DELETE /api/records/:id` - Delete record (Admin)

### Dashboard

- `GET /api/dashboard` - Get dashboard analytics (Admin, Analyst)

## API Usage Examples

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@example.com", "password": "password"}'
```

### Create User (Admin only)

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "role": "analyst"
  }'
```

### Create Record (Admin only)

```bash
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
```

### Get Dashboard (Admin/Analyst)

```bash
curl -X GET http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Filter Records

```bash
# Filter by type
curl "http://localhost:3000/api/records?type=income"

# Filter by date range
curl "http://localhost:3000/api/records?startDate=2024-01-01&endDate=2024-12-31"

# Filter by category
curl "http://localhost:3000/api/records?category=Salary"

# Pagination
curl "http://localhost:3000/api/records?limit=10&offset=0"
```

## Data Models

### User

```javascript
{
  id: number,
  name: string,
  email: string,
  password: string (hashed),
  role: 'admin' | 'analyst' | 'viewer',
  isActive: boolean
}
```

### Record

```javascript
{
  id: number,
  amount: number,
  type: 'income' | 'expense',
  category: string,
  date: Date,
  note: string (optional)
}
```

## Security Features

- JWT token-based authentication
- Password hashing with bcryptjs
- Role-based access control
- Input validation and sanitization
- SQL injection protection via TypeORM

## Performance Optimizations

- Redis caching for dashboard data
- Database query optimization
- Efficient filtering and pagination

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `400` - Bad Request (validation errors)
- `401` - Unauthorized
- `403` - Forbidden (insufficient permissions)
- `404` - Not Found
- `500` - Internal Server Error

## Assumptions Made

1. Default user roles are admin, analyst, and viewer
2. Financial records use PostgreSQL numeric type for precise decimal calculations
3. JWT tokens expire in 1 hour
4. Dashboard cache expires in 60 seconds
5. Date filtering uses ISO date format (YYYY-MM-DD)

## Future Enhancements

- Unit and integration tests
- API rate limiting
- Email notifications
- Export functionality (CSV/PDF)
- Multi-currency support
- Advanced analytics and reporting
