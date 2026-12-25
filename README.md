# E-Commerce Backend API

A RESTful backend API for an e-commerce platform built using **Node.js, Express.js, and PostgreSQL**.

> **Project Status:** In Development

## Project Overview

The goal of this project is to develop a secure, scalable, and maintainable e-commerce backend that supports the complete online shopping lifecycle — from user authentication and product discovery to cart management, checkout, and order fulfillment.

The project is being developed incrementally, following practical backend development concepts and industry-standard practices.

## Features

### Implemented Features

**Product & Category Management**

- Product CRUD, category retrieval, PostgreSQL integration, parameterized queries, and input validation.

**Authentication & Authorization**

- User registration/login, bcrypt password hashing, JWT authentication, role-based access control, protected routes, and rate limiting.

**Address Management**

- Full address CRUD, ownership validation, and transaction-based default address management.

**Backend Architecture**

- Layered architecture, reusable middleware, centralized error handling, and PostgreSQL connection pooling.

> **Note:** Logout is currently basic. JWT tokens remain valid until expiration.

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
| POST   | `/auth/logout`   | Authenticated | Basic logout endpoint                  |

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

### Addresses

| Method | Endpoint                 | Access        | Description                 |
| ------ | ------------------------ | ------------- | --------------------------- |
| POST   | `/addresses`             | Authenticated | Create a new address        |
| GET    | `/addresses`             | Authenticated | Retrieve all user addresses |
| GET    | `/addresses/:id`         | Authenticated | Retrieve an address by ID   |
| PUT    | `/addresses/:id`         | Authenticated | Update an address           |
| DELETE | `/addresses/:id`         | Authenticated | Delete an address           |
| PATCH  | `/addresses/:id/default` | Authenticated | Set an address as default   |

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

Create a PostgreSQL database for the project.

Create the required tables for users, categories, products, and addresses according to the application's database schema.

Configure your database credentials in the `.env` file before starting the application.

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
│   │   ├── addressController.js
│   │   ├── authController.js
│   │   └── productController.js
│   │
│   ├── middleware/
│   │   ├── adminAuth.js
│   │   ├── authenticateToken.js
│   │   ├── authLimiter.js
│   │   ├── errorHandler.js
│   │   ├── logger.js
│   │   ├── validateAddress.js
│   │   ├── validateProduct.js
│   │   └── validateUser.js
│   │
│   ├── routes/
│   │   ├── addressRoutes.js
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   │
│   ├── services/
│   │   ├── addressService.js
│   │   ├── authService.js
│   │   └── productService.js
│   │
│   ├── utils/
│   │   └── AppError.js
│   │
│   ├── app.js
│   └── server.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Development Roadmap

### Completed

- [x] Initialize Node.js, Express.js, and PostgreSQL.
- [x] Implement product and category APIs.
- [x] Implement product CRUD and request validation.
- [x] Implement user authentication with bcrypt and JWT.
- [x] Implement role-based authorization and protected routes.
- [x] Implement authentication rate limiting.
- [x] Implement centralized error handling.
- [x] Implement user profile and logout endpoints.
- [x] Implement complete Address Management with ownership validation.
- [x] Implement default address management using database transactions.

### Upcoming Features

- [ ] Shopping cart management.
- [ ] Product search, filtering, and sorting.
- [ ] Order management and checkout.
- [ ] Inventory and order processing.
- [ ] Payment gateway integration.
- [ ] Order tracking.
- [ ] Product reviews and ratings.
- [ ] Wishlist management.
- [ ] Additional security improvements and end-to-end API testing.

---

**Built with Node.js, Express.js, and PostgreSQL.**
