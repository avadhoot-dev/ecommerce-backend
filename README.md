# E-Commerce Backend API

A RESTful backend API for an e-commerce platform built using **Node.js, Express.js, and PostgreSQL**.

> **Project Status:** In Development

## Project Overview

The goal of this project is to develop a secure, scalable, and maintainable e-commerce backend that supports the complete online shopping lifecycle — from user authentication and product discovery to cart management, checkout, and order fulfillment.

The project is being developed incrementally, following practical backend development concepts and industry-standard practices.

## Features

### Implemented Features

**Product & Category Management**

- Product CRUD operations.
- Category management.
- PostgreSQL database integration.
- Parameterized SQL queries to prevent SQL injection.
- Request validation for product operations.
- Protection against unauthorized fields in product updates.

**Authentication & Authorization**

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- JWT verification middleware.
- Role-based authorization for admin operations.
- Protected product endpoints.
- User profile endpoint (`GET /auth/me`).
- Authentication input validation.
- Authentication rate limiting.
- Centralized error handling.
- Basic logout endpoint.

> Note: Logout is currently basic. JWT tokens are not invalidated server-side and remain valid until expiration.

## Tech Stack

| Technology              | Purpose                      |
| ----------------------- | ---------------------------- |
| Node.js                 | JavaScript runtime           |
| Express.js 5            | Backend framework            |
| PostgreSQL              | Relational database          |
| JavaScript (ES Modules) | Programming language         |
| node-postgres (`pg`)    | PostgreSQL database driver   |
| bcrypt                  | Password hashing             |
| jsonwebtoken            | JWT authentication           |
| express-rate-limit      | Authentication rate limiting |
| Morgan                  | HTTP request logging         |
| Git & GitHub            | Version control              |

## API Endpoints

### Authentication

| Method | Endpoint         | Access        | Description                            |
| ------ | ---------------- | ------------- | -------------------------------------- |
| POST   | `/auth/register` | Public        | Register a new user                    |
| POST   | `/auth/login`    | Public        | Authenticate a user and generate a JWT |
| GET    | `/auth/me`       | Authenticated | Get the current user's profile         |
| POST   | `/auth/logout`   | Authenticated | Logout endpoint                        |

### Products

| Method | Endpoint        | Access        | Description              |
| ------ | --------------- | ------------- | ------------------------ |
| GET    | `/products`     | Authenticated | Retrieve all products    |
| GET    | `/products/:id` | Authenticated | Retrieve a product by ID |
| POST   | `/products`     | Admin         | Create a product         |
| PUT    | `/products/:id` | Admin         | Update a product         |
| DELETE | `/products/:id` | Admin         | Delete a product         |

### Categories

| Method | Endpoint      | Access | Description             |
| ------ | ------------- | ------ | ----------------------- |
| GET    | `/categories` | Public | Retrieve all categories |

### Authentication Header

Protected endpoints require a valid JWT access token in the request header.

```http
Authorization: Bearer <access_token>
```

## Getting Started

### Prerequisites

Make sure the following are installed:

- [Node.js](https://nodejs.org/)
- [PostgreSQL](https://www.postgresql.org/)
- npm
- Postman (for API testing)

### 1. Clone the Repository

```bash
git clone https://github.com/avadhoot-dev/ecommerce-backend.git
```

### 2. Navigate to the Project

```bash
cd ecommerce-backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root and configure your PostgreSQL credentials and JWT secret.

```env
DB_USER=your_database_user
DB_HOST=localhost
DB_NAME=your_database_name
DB_PASSWORD=your_database_password
DB_PORT=5432

JWT_SECRET=your_strong_jwt_secret
JWT_EXPIRES_IN=1h
```

Replace the placeholder values with your actual configuration.

**Never commit your `.env` file or expose your database credentials and JWT secret.**

### 5. Set Up the Database

Create a PostgreSQL database and execute the SQL files provided in the repository:

- `categories.sql`
- `products.sql`

The authentication functionality also requires the `users` table to be created according to the application's user schema.

### 6. Run the Application

Start the development server:

```bash
npm run dev
```

Or start the application normally:

```bash
npm start
```

The server runs on:

```text
http://localhost:3000
```

## Project Structure

```text
ecommerce-backend/
│
├── config/
│   └── db.js
│
├── src/
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   │
│   ├── middleware/
│   │   ├── adminAuth.js
│   │   ├── authenticateToken.js
│   │   ├── authLimiter.js
│   │   ├── errorHandler.js
│   │   ├── logger.js
│   │   ├── validateProduct.js
│   │   └── validateUser.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   │
│   ├── services/
│   │   ├── authService.js
│   │   └── productService.js
│   │
│   ├── utils/
│   │   └── AppError.js
│   │
│   ├── app.js
│   └── server.js
│
├── categories.sql
├── products.sql
├── package.json
├── package-lock.json
└── README.md
```

## Development Roadmap

### Completed

- [x] Initialize Node.js and Express.js.
- [x] Integrate PostgreSQL.
- [x] Implement product and category APIs.
- [x] Implement product CRUD operations.
- [x] Add parameterized SQL queries.
- [x] Implement request validation.
- [x] Implement centralized error handling.
- [x] Implement user registration and login.
- [x] Implement password hashing with bcrypt.
- [x] Implement JWT authentication.
- [x] Implement role-based authorization.
- [x] Implement authentication rate limiting.
- [x] Implement protected product routes.

### Upcoming Features

- [ ] Product search, filtering, and sorting.
- [ ] Shopping cart management.
- [ ] Order management and checkout.
- [ ] Inventory management.
- [ ] Payment gateway integration.
- [ ] User profile and address management.
- [ ] Order tracking.
- [ ] Product reviews and ratings.
- [ ] Additional API security improvements.
- [ ] End-to-end API testing.

## Project Status

The Product CRUD and JWT Authentication & Authorization phases have been completed.

The project is currently under active development, with the next phase focused on implementing core e-commerce functionality such as shopping cart management and order processing.

---

**Built with Node.js, Express.js, and PostgreSQL.**
