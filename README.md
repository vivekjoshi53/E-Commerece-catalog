# E-Commerce Catalog with Cart + Redux Persist

A modern e-commerce product catalog built with React, Redux Toolkit, and Redux Persist featuring cart functionality and data persistence.

## Features

- **Product Listing**: Browse products fetched from FakeStore API
- **Product Details**: View detailed product information in a modal
- **Shopping Cart**: Add, remove, and update quantities with persistent storage
- **Search & Filter**: Search by keyword and filter by category
- **Responsive Design**: Mobile-friendly interface
- **Redux State Management**: Global state with Redux Toolkit
- **Data Persistence**: Cart items persist after page refresh

## Technologies Used

- React 18 with TypeScript
- Redux Toolkit for state management
- Redux Persist for data persistence
- Axios for API calls
- FakeStore API for product data
- CSS3 for styling

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Navigation header with cart button
│   ├── ProductList.tsx     # Product grid with filters
│   ├── ProductCard.tsx     # Individual product card
│   ├── ProductDetail.tsx   # Product detail modal
│   └── Cart.tsx           # Shopping cart drawer
├── store/
│   ├── store.ts           # Redux store configuration
│   └── slices/
│       ├── productsSlice.ts # Products state management
│       └── cartSlice.ts     # Cart state management
└── App.tsx                # Main application component
```

## Key Features Implementation

### Redux Store
- Configured with Redux Toolkit
- Persistent cart state using Redux Persist
- Async thunks for API calls

### Product Management
- Fetch products from FakeStore API
- Search and category filtering
- Product detail modal

### Cart Functionality
- Add/remove items
- Update quantities
- Calculate totals
- Persistent storage

### Responsive Design
- Mobile-first approach
- Flexible grid layout
- Touch-friendly interactions

## API Integration

The application uses the [FakeStore API](https://fakestoreapi.com/) for product data:
- Products: `https://fakestoreapi.com/products`
- Categories: `https://fakestoreapi.com/products/categories`

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm run eject` - Ejects from Create React App

## Future Enhancements

- User authentication
- Checkout process
- Order history
- Product reviews
- Wishlist functionality
- Payment integration