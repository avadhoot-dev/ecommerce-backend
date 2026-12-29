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

**Shopping Cart Management**

- Add, retrieve, update, and remove cart items.
- Automatic cart creation and quantity management.
- Product stock validation.
- User-specific cart access and ownership validation.
- Transaction handling and `ON DELETE CASCADE`.

**Backend Architecture & Improvements**

- Layered architecture, reusable middleware, centralized error handling, and PostgreSQL connection pooling.
- Improved transaction cleanup and empty-cart handling.
- Request-body and address creation validation.
- Improved authentication rate limiting using `skipSuccessfulRequests`.
- PostgreSQL error handling for common constraint violations.
- Standardized address routes to `/addresses`.
- Created and verified `schema.sql` containing the database structure without application records.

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

### Shopping Cart

| Method | Endpoint          | Access        | Description                    |
| ------ | ----------------- | ------------- | ------------------------------ |
| POST   | `/cart/items`     | Authenticated | Add a product to the cart      |
| GET    | `/cart`           | Authenticated | Retrieve the user's cart       |
| PATCH  | `/cart/items/:id` | Authenticated | Update product quantity        |
| DELETE | `/cart/items/:id` | Authenticated | Remove a product from the cart |
| DELETE | `/cart`           | Authenticated | Delete the entire cart         |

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

Create a `.env` file in the project root.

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

Create a PostgreSQL database and execute the SQL statements from `schema.sql` to create the required tables and relationships.

The schema file contains the database structure without application records.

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
│   ├── middleware/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
├── schema.sql
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Development Roadmap

### Completed

- [x] Node.js, Express.js, and PostgreSQL setup.
- [x] Product and category APIs.
- [x] User authentication and authorization.
- [x] Centralized error handling.
- [x] Authentication rate limiting.
- [x] Address Management with ownership validation.
- [x] Transaction-based default address management.
- [x] Backend validation and error-handling improvements.
- [x] Shopping Cart Management.
- [x] Cart stock validation and transaction handling.
- [x] Database schema creation and verification.

### Upcoming Features

- [ ] Product search, filtering, and sorting.
- [ ] Order management and checkout.
- [ ] Inventory and order processing.
- [ ] Payment gateway integration.
- [ ] Order tracking.
- [ ] Product reviews and ratings.
- [ ] Wishlist management.
- [ ] Additional security improvements and end-to-end API testing.
- [ ] React.js frontend integration.

---

**Built with Node.js, Express.js, and PostgreSQL.**
