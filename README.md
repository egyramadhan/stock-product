# Product Management System

A fullstack application for managing product inventory with Express.js backend and Vue.js frontend.

## Features

- View list of products
- Add new products
- Delete products
- Data validation (name required, price and stock must be positive numbers)

## Tech Stack

### Backend
- Express.js
- MySQL
- express-validator for validation

### Frontend
- Vue.js
- Tailwind CSS
- Axios for API requests

## Setup Instructions

### Database Setup

1. Create a MySQL database named `stock_product`
2. Import the database schema from `backend/database.sql`

### Quick Start (Running Both Frontend and Backend)

1. Install dependencies for both frontend and backend:
   ```
   npm run install:all
   ```

2. Start both servers in development mode:
   ```
   npm run dev
   ```
   - Backend will run on http://localhost:5000
   - Frontend will be available at http://localhost:5173 (or another port if 5173 is in use)

3. For production mode:
   ```
   npm start
   ```

### Manual Setup (Individual Components)

#### Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Configure environment variables in `.env` file (already created)

4. Start the server:
   ```
   npm run dev
   ```
   The server will run on http://localhost:5000

#### Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the development server:
   ```
   npm run dev
   ```
   The application will be available at http://localhost:5173 (or another port if 5173 is in use)

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get a specific product
- `POST /api/products` - Create a new product
- `PUT /api/products/:id` - Update a product
- `DELETE /api/products/:id` - Delete a product