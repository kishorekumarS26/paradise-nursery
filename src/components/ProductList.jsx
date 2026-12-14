
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../redux/CartSlice";
import Navbar from "./Navbar";

const plantCategories = [
  {
    category: "Air Purifying Plants",
    description: "Breathe fresh with nature's best air-purifying plants.",
    plants: [
      {
        id: 1,
        name: "Snake Plant",
        price: 299,
        image: "https://images.unsplash.com/photo-1625585598750-3535fe40efb3?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 2,
        name: "Peace Lily",
        price: 349,
        image: "https://images.unsplash.com/photo-1759422714268-0805b53525b7?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 3,
        name: "Spider Plant",
        price: 249,
        image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=500"
      },
      {
        id: 4,
        name: "Areca Palm",
        price: 499,
        image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=500"
      },
      {
        id: 5,
        name: "Boston Fern",
        price: 399,
        image: "https://images.unsplash.com/photo-1526646855395-20db6c4c04db?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 6,
        name: "Rubber Plant",
        price: 449,
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500"
      }
    ]
  },

  {
    category: "Succulent Plants",
    description: "Small, beautiful plants that require minimal care.",
    plants: [
      {
        id: 7,
        name: "Aloe Vera",
        price: 199,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500"
      },
      {
        id: 8,
        name: "Jade Plant",
        price: 249,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500"
      },
      {
        id: 9,
        name: "Echeveria",
        price: 179,
        image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=500"
      },
      {
        id: 10,
        name: "Haworthia",
        price: 199,
        image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=500"
      },
      {
        id: 11,
        name: "Zebra Cactus",
        price: 229,
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500"
      },
      {
        id: 12,
        name: "Burro's Tail",
        price: 299,
        image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500"
      }
    ]
  },

  {
    category: "Flowering Plants",
    description: "Add beautiful colours and flowers to your home.",
    plants: [
      {
        id: 13,
        name: "Anthurium",
        price: 399,
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500"
      },
      {
        id: 14,
        name: "Orchid",
        price: 599,
        image: "https://images.unsplash.com/photo-1762117046276-f4dcf9f43c4e?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 15,
        name: "African Violet",
        price: 299,
        image: "https://images.unsplash.com/photo-1762117046276-f4dcf9f43c4e?auto=format&fit=crop&w=800&q=80"
      },
      {
        id: 16,
        name: "Kalanchoe",
        price: 249,
        image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500"
      },
      {
        id: 17,
        name: "Hibiscus",
        price: 349,
        image: "https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=500"
      },
      {
        id: 18,
        name: "Bougainvillea",
        price: 279,
        image: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?w=500"
      }
    ]
  }
];

function ProductList() {
  const dispatch = useDispatch();

  const cartItems = useSelector(state => state.cart.items);

  const handleAddToCart = (plant) => {
    dispatch(addToCart(plant));
  };

  const isAdded = (id) => {
    return cartItems.some(item => item.id === id);
  };

  return (
    <>
      <Navbar />

      <div className="product-page">
        <div className="product-heading">
          <h1>Our Beautiful Plants 🌿</h1>
          <p>Bring nature home with our handpicked plant collection.</p>
        </div>

        {plantCategories.map((category) => (
          <section className="plant-category" key={category.category}>
            <h2>{category.category}</h2>
            <p className="category-description">
              {category.description}
            </p>

            <div className="product-grid">
              {category.plants.map((plant) => (
                <div className="product-card" key={plant.id}>
                  <img
                    src={plant.image}
                    alt={plant.name}
                    className="product-image"
                  />

                  <div className="product-info">
                    <h3>{plant.name}</h3>

                    <p className="product-price">
                      ₹{plant.price}
                    </p>

                    <button
                      className="add-cart-button"
                      onClick={() => handleAddToCart(plant)}
                      disabled={isAdded(plant.id)}
                    >
                      {isAdded(plant.id) ? "Added ✓" : "Add to Cart"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

export default ProductList;
