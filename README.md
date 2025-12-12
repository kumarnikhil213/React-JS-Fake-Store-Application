# React JS Fake Store Application

## 📝 Objective
This project is a high-performance React application that fetches and displays product data from the [Fake Store API](https://fakestoreapi.com/products).  
It demonstrates efficient **state management**, **API integration**, **UI optimization**, and **live data updates/mutations**.

---

## ⚡ Features

### 1. User Authentication
- Simple **Login Page** with username/email and password.
- Supports **registering new users** automatically if email not found.
- **Persistent login** using `localStorage` to maintain login across page reloads.
- Only logged-in users can access the Product List page.
  
### 2. Product Listing
- Fetches products from `https://fakestoreapi.com/products`.
- Displays products in a **grid layout**.
- Each product card shows:
  - Product Image
  - Title
  - Price (formatted as USD currency)
  - Category
- **Pagination** for efficient navigation through large product lists.
- **Search** and **category filter** to narrow down products.

### 3. Product Details
- Click a product card to open **ProductModal**.
- Detailed view shows:
  - Full product description
  - Rating (score and review count)
  - Image and category

### 4. Product Update
- **Edit product** title, price, description, or category from the modal.
- Uses **PUT API**: `https://fakestoreapi.com/products/{id}`
- Automatically updates the cached product list without full refetch (using **React Query**).

### 5. Product Deletion
- Delete a product from the **ProductModal**.
- Confirmation step with **ConfirmDialog** before deleting.
- Uses **DELETE API**: `https://fakestoreapi.com/products/{id}`
- Optimistically removes the product from the UI using React Query cache.

### 6. UI / UX
- Built using **Material-UI (MUI)** for responsive, clean design.
- Shows **loading indicators** when fetching data.
- Displays **user-friendly error messages** for API errors.
- Responsive layout for all screen sizes.

---

## 🛠️ Technical Stack
- **React JS** (Functional Components & Hooks)
- **React Router v6** for routing
- **React Query (TanStack Query)** for API data fetching, caching, and mutations
- **Material-UI (MUI)** for UI components and layout
- **LocalStorage** for authentication persistence
- **JavaScript (ES6+)**

---

## 🔧 Installation & Setup

1. Clone the repository:
```bash
git clone <your-repo-link>
