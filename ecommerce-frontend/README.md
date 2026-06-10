# E-Commerce Frontend (React + Vite)

## Overview

This is the frontend application of the End-to-End MERN Stack E-Commerce Platform developed using React and Vite. The application communicates with the backend APIs to provide product browsing, authentication, cart management, and order processing functionalities.

---

## Technologies Used

* React (Vite)
* React Router DOM
* Axios
* Redux Toolkit
* React Redux
* Bootstrap
* JavaScript (ES6+)

---

## Features

### Authentication

* User Login
* JWT-based authentication flow
* Protected Routes
* Logout functionality

### Product Management

* View all products
* View product details
* Search products
* Filter products
* Sort products

### Cart Management

* Add products to cart
* Remove products from cart
* Increase/decrease quantity
* Persistent cart using Local Storage

### Orders

* View user orders
* Place orders

### Contact Form

* Form validation
* User-friendly interface

### Responsive Design

* Mobile-friendly layout
* Bootstrap-based components

---

## Folder Structure

```text
src/
├── api/
│   └── axiosInstance.js
│
├── assets/
│
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── ProductCard.jsx
│   ├── CartItem.jsx
│   └── ProtectedRoute.jsx
│
├── redux/
│   ├── store.js
│   ├── slices/
│   │   ├── authSlice.js
│   │   ├── productSlice.js
│   │   ├── cartSlice.js
│   │   └── orderSlice.js
│   │
│   └── thunks/
│       ├── authThunks.js
│       ├── productThunks.js
│       ├── cartThunks.js
│       └── orderThunks.js
│
├── pages/
│   ├── Home.jsx
│   ├── ProductDetail.jsx
│   ├── Cart.jsx
│   ├── Orders.jsx
│   ├── Contact.jsx
│   └── Login.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/ecommerce-platform.git
```

Navigate to the frontend folder:

```bash
cd ecommerce-platform/ecommerce-frontend
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the frontend root directory:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Running the Application

Start the development server:

```bash
npm run dev
```

The application will run at:

```text
http://localhost:5173
```

---

## Redux State Management

### Slices

* authSlice
* productSlice
* cartSlice
* orderSlice

### Thunks

* authThunks
* productThunks
* cartThunks
* orderThunks

---

## API Integration

The frontend consumes the following backend endpoints:

### Authentication

* POST `/api/auth/login`
* POST `/api/auth/register`

### Products

* GET `/api/products`
* GET `/api/products/:id`

### Orders

* GET `/api/orders`
* POST `/api/orders`

### User Profile

* GET `/api/profile`
* PUT `/api/profile`

---

## Deployment

Frontend deployment can be done using:

* Vercel
* Netlify

Update the deployed URL below:

```text
https://your-frontend-url.vercel.app
```

---

## Author

**Divya Chandran**

Module 5 Assignment

End-to-End MERN Stack E-Commerce Platform

