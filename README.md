# E-Commerce Backend API

A Node.js-based e-commerce backend API built with Express.js and MongoDB, featuring user authentication, product management, and cart functionality.

## Features

- **User Management**: Registration, login, and authentication
- **Product Management**: CRUD operations for products
- **Shopping Cart**: Add, update, and remove items from cart
- **JWT Authentication**: Secure user authentication using JSON Web Tokens
- **Password Encryption**: Secure password hashing with bcryptjs
- **MongoDB Integration**: Database operations with Mongoose ODM

## Tech Stack

- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Environment Variables**: dotenv

## Project Structure

```
E-commerce/
├── server.js              # Main server file
├── package.json           # Project dependencies
├── controllers/           # Business logic
│   ├── user.js           # User-related operations
│   ├── product.js        # Product-related operations
│   └── cart.js           # Cart-related operations
├── Models/               # Database schemas
│   ├── user.js          # User model
│   ├── product.js       # Product model
│   └── cart.js          # Cart model
├── Routes/              # API routes
│   ├── user.js         # User routes
│   ├── product.js      # Product routes
│   └── cart.js         # Cart routes
└── Middlewares/        # Custom middleware
    └── Auth.js         # Authentication middleware
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd E-commerce
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory and add your environment variables:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key
```

4. Start the server:
```bash
npm start
```

## API Endpoints

### User Routes
- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - User login
- `GET /api/users/profile` - Get user profile (protected)

### Product Routes
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product (protected)
- `PUT /api/products/:id` - Update product (protected)
- `DELETE /api/products/:id` - Delete product (protected)

### Cart Routes
- `GET /api/cart` - Get user's cart (protected)
- `POST /api/cart` - Add item to cart (protected)
- `PUT /api/cart/:id` - Update cart item (protected)
- `DELETE /api/cart/:id` - Remove item from cart (protected)

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `MONGODB_URI` | MongoDB connection string | - |
| `JWT_SECRET` | Secret key for JWT tokens | - |

## Usage

1. Start your MongoDB server
2. Run the application using `npm start`
3. The API will be available at `http://localhost:3000`
4. Use tools like Postman or curl to test the endpoints

## Authentication

This API uses JWT (JSON Web Tokens) for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is licensed under the ISC License.

## Author

Pritija Ghising

---

**Note**: Make sure to set up your MongoDB database and configure the environment variables before running the application.