# TinyShop – Full Stack E-Commerce Application

**Overview**

TinyShop is a lightweight full-stack e-commerce web application built with modern technologies for learning, prototyping, and demonstration purposes.

Backend: Node.js, Express.js, SQLite
Frontend: React.js (Vite), Redux Toolkit, Axios
API Integration: REST APIs for products, categories, cart, and orders
Design: Responsive layout with clean and functional UI
Features
Backend (Node.js + Express + SQLite)
Fetch product categories and products by category
Manage shopping cart (add, update, remove items)
Place orders with validation
Retrieve and remove placed orders
Modular structure for maintainability
Auto-created SQLite database on startup
Frontend (React + Redux Toolkit + Vite)
Responsive and dynamic UI
Product listing and category filters
Add to cart, update quantity, and remove items
Order placement form with validations
Order list and deletion option
Centralized state with Redux Toolkit
Axios API integration layer

Project Structure
tinyshop/
│
├── backend/
│ ├── app.js
│ ├── config/
│ ├── models/
│ ├── controllers/
│ ├── routes/
│ ├── utils/
│ ├── public/
│ ├── schema.sql
│ └── package.json
│
└── frontend-vite/
├── src/
│ ├── api/
│ ├── store/
│ ├── components/
│ ├── pages/
│ ├── App.jsx
│ ├── main.jsx
│ └── styles.css
└── package.json

Backend Setup

1. Navigate to the backend directory
   cd backend

2. Install dependencies
   npm install

3. Run the backend server
   npm run dev

By default, the backend runs on port 5000 and serves REST APIs for frontend integration.

Frontend Setup

1. Navigate to the frontend directory
   cd frontend-vite

2. Install dependencies
   npm install

3. Run the frontend
   npm run dev

The development server runs on http://localhost:5173
by default.

Running the Full Stack Locally

Start the backend:

cd backend
npm run dev

Open a new terminal and start the frontend:

cd frontend-vite
npm run dev

Visit:

http://localhost:5173

You’ll now have the full app running locally — the React frontend connected to the Express backend.

**Technologies Used**

_Backend_
Node.js
Express.js
SQLite3
CORS
Nodemon
Body-parser

_Frontend_
React.js (Vite)
Redux Toolkit
Axios
React Router DOM
CSS Grid and Flexbox
Build Commands

Backend
npm run dev

Frontend
npm run build

This builds an optimized production version of the frontend in the dist folder.
