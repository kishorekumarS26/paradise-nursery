# 🌿 Paradise Nursery – Online Plant Shopping Application

## About the Project

Paradise Nursery is a React-based online plant shopping application designed to provide users with a simple and enjoyable plant-shopping experience.

The application allows users to explore different varieties of houseplants, view product details, and add their favourite plants to a shopping cart. It features a clean, nature-inspired user interface with a green theme.

## Features

- **Landing Page:** Attractive homepage with Paradise Nursery branding and a Get Started button.
- **About Us:** Information about the company, its mission, and its plant collection.
- **Plant Categories:** Browse plants grouped into three categories:
  - Air Purifying Plants
  - Succulent Plants
  - Flowering Plants
- **Product Listing:** Displays plant images, names, and prices.
- **Add to Cart:** Add plants to the shopping cart with interactive buttons.
- **Shopping Cart:** Manage selected plants and their quantities.
- **Dynamic Cart Count:** Displays the total number of items in the cart.

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| Redux Toolkit | Shopping cart state management |
| React Redux | Connecting Redux with React |
| React Router DOM | Page navigation |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |

## Project Structure

```text
paradise-nursery/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── AboutUs.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProductList.jsx
│   │   └── CartItem.jsx
│   │
│   ├── redux/
│   │   ├── CartSlice.jsx
│   │   └── Store.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone https://github.com/kishorekumarS26/paradise-nursery.git
```

**2. Navigate to the project directory**

```bash
cd paradise-nursery
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## Shopping Cart State Management

Redux Toolkit is used to manage the shopping cart globally.

The CartSlice includes actions for:

- Adding products to the cart.
- Removing products from the cart.
- Increasing product quantities.
- Decreasing product quantities.
- Clearing the shopping cart.

## Project Objective

The main objective of Paradise Nursery is to apply React, Redux Toolkit, and frontend development concepts to create a functional e-commerce application with interactive shopping cart features and user-friendly navigation.

---

**Project Name:** Paradise Nursery

**Project Type:** Online Plant Shopping Application

**Developed Using:** React.js, Redux Toolkit, JavaScript, and CSS3
