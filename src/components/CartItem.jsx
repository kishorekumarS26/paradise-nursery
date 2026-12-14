
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
  removeItem,
  updateQuantity
} from "../redux/CartSlice";

import Navbar from "./Navbar";

function CartItem() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector(state => state.cart.items);

  // Calculate total amount of all cart items
  const calculateTotalAmount = () => {
    return cartItems.reduce(
      (total, item) => total + item.quantity * item.price,
      0
    );
  };

  // Calculate total cost of an individual plant
  const calculateTotalCost = (item) => {
    return item.quantity * item.price;
  };

  // Increase quantity
  const handleIncrement = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1
      })
    );
  };

  // Decrease quantity or remove item
  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: item.quantity - 1
        })
      );
    } else {
      dispatch(removeItem(item.id));
    }
  };

  // Remove item completely
  const handleRemove = (item) => {
    dispatch(removeItem(item.id));
  };

  // Checkout message
  const handleCheckout = () => {
    alert("Thank you for shopping with Paradise Nursery! Checkout functionality is Coming Soon.");
  };

  // Continue shopping
  const handleContinueShopping = () => {
    navigate("/plants");
  };

  return (
    <>
      <Navbar />

      <div className="cart-container">

        <div className="cart-heading">
          <h1>🛒 Your Shopping Cart</h1>
          <p>Review your selected plants before checkout.</p>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty! 🌱</h2>
            <p>Discover beautiful plants and bring nature home.</p>

            <button
              className="get-started-button"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">

              {cartItems.map(item => (
                <div className="cart-item" key={item.id}>

                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item-image"
                  />

                  <div className="cart-item-details">

                    <h3 className="cart-item-name">
                      {item.name}
                    </h3>

                    <p className="cart-item-cost">
                      Unit Price: ₹{item.price}
                    </p>

                    <p className="cart-item-total">
                      Total: ₹{calculateTotalCost(item)}
                    </p>

                    <div className="quantity-controls">

                      <button
                        className="quantity-button"
                        onClick={() => handleDecrement(item)}
                      >
                        -
                      </button>

                      <span className="quantity-value">
                        {item.quantity}
                      </span>

                      <button
                        className="quantity-button"
                        onClick={() => handleIncrement(item)}
                      >
                        +
                      </button>

                    </div>

                    <button
                      className="cart-item-delete"
                      onClick={() => handleRemove(item)}
                    >
                      Delete
                    </button>

                  </div>
                </div>
              ))}

            </div>

            <div className="cart-summary">

              <h2>
                Total Cart Amount: ₹{calculateTotalAmount()}
              </h2>

              <div className="cart-actions">

                <button
                  className="checkout-button"
                  onClick={handleCheckout}
                >
                  Checkout
                </button>

                <button
                  className="continue-button"
                  onClick={handleContinueShopping}
                >
                  Continue Shopping
                </button>

              </div>

            </div>
          </>
        )}

      </div>
    </>
  );
}

export default CartItem;
