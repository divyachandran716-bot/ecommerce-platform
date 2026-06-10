# End-to-End MERN Stack E-Commerce Platform

## Project Overview

This project is a fully integrated MERN Stack E-Commerce Platform developed as part of the Module 5 assignment. The application combines a React frontend with a Node.js, Express.js, and MongoDB backend to deliver a seamless online shopping experience.

The platform demonstrates secure authentication, CRUD operations, API integration, Redux state management, role-based authorization, product recommendations, and responsive UI design.

---

## Features

### Authentication & Authorization

* User Registration
* User Login
* JWT Authentication
* Password Hashing using bcryptjs
* Protected Routes
* Role-Based Access Control (Admin/User)

### Product Management

* Create Products (Admin)
* View All Products
* View Product Details
* Update Products (Admin)
* Delete Products (Admin)
* Product Search
* Product Filtering
* Product Sorting

### Shopping Cart

* Add Products to Cart
* Remove Products from Cart
* Update Product Quantity
* Persistent Cart using Local Storage

### Orders

* Place Orders
* View User Orders
* Order Tracking

### User Profile

* View Profile
* Update Profile Information

### Recommendation System

* RapidMiner-based Product Recommendation Integration

### Frontend Features

* Responsive UI using Bootstrap
* React Router Navigation
* Axios API Integration
* Redux Toolkit State Management
* Contact Form with Validation
* Loading and Error Handling

---

## Tech Stack

### Frontend

* React (Vite)
* React Router DOM
* Axios
* Redux Toolkit
* React Redux
* Bootstrap

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT
* bcryptjs
* dotenv
* cors

### Deployment

* GitHub
* Vercel / Netlify (Frontend)
* Render (Backend)

---

## Project Structure

```text
ecommerce-platform/
│
├── ecommerce-backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── .gitignore
│   ├── index.js
│   ├── package.json
│   └── README.md
│
├── ecommerce-frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── redux/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env
│   ├── package.json
│   └── README.md
│
├── screenshots/
│
└── README.md
```

---

## Installation and Setup

### Clone Repository

```bash
git clone https://github.com/divyachandran716-bot/ecommerce-platform.git

cd ecommerce-platform
```

---

## Backend Setup

```bash
cd ecommerce-backend

npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run the backend server:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

---

## Frontend Setup

```bash
cd ecommerce-frontend

npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Run the frontend server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## API Endpoints

### Authentication

| Method | Endpoint             | Description   |
| ------ | -------------------- | ------------- |
| POST   | `/api/auth/register` | Register User |
| POST   | `/api/auth/login`    | Login User    |

### Products

| Method | Endpoint            | Description            |
| ------ | ------------------- | ---------------------- |
| GET    | `/api/products`     | Get All Products       |
| GET    | `/api/products/:id` | Get Product By ID      |
| POST   | `/api/products`     | Create Product (Admin) |
| PUT    | `/api/products/:id` | Update Product (Admin) |
| DELETE | `/api/products/:id` | Delete Product (Admin) |

### Orders

| Method | Endpoint      | Description     |
| ------ | ------------- | --------------- |
| GET    | `/api/orders` | Get User Orders |
| POST   | `/api/orders` | Create Order    |

### User Profile

| Method | Endpoint       | Description         |
| ------ | -------------- | ------------------- |
| GET    | `/api/profile` | Get User Profile    |
| PUT    | `/api/profile` | Update User Profile |

---

## Screenshots

Add screenshots of the following pages inside the `screenshots` folder:

* Home Page
* Login Page
* Product Details Page
* Cart Page
* Orders Page

---

## Deployment Links

### Frontend

Add your Vercel/Netlify URL here.

```text
https://your-frontend-url.vercel.app
```

### Backend

Add your Render URL here.

```text
https://your-backend-url.onrender.com
```

---

## GitHub Repository

```text
https://github.com/divyachandran716-bot/ecommerce-platform
```

---

## Future Enhancements

* Payment Gateway Integration
* Wishlist Functionality
* Product Reviews and Ratings
* Admin Dashboard Analytics
* Email Notifications
* Inventory Management

---

## Author

**Divya Chandran**

Module 5 Assignment

End-to-End MERN Stack E-Commerce Platform
