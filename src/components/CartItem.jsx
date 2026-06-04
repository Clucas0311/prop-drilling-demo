import React from "react";
import { useCart } from "../context/CartContext";

const CartItem = ({ item }) => {
  const { addToCart, removeFromCart } = useCart();
  return (
    <li className="cart-item">
      <div className="cart-info">
        <span className="cart-emoji">{item.emoji}</span>

        <div>
          <h4>{item.name}</h4>
          <p>${item.price}</p>
        </div>
      </div>

      <div className="quantity-controls">
        <button className="quantity-btn" onClick={() => removeFromCart(item)}>
          −
        </button>

        <span className="quantity">{item.quantity}</span>

        <button className="quantity-btn" onClick={() => addToCart(item)}>
          +
        </button>
      </div>
    </li>
  );
};

export default CartItem;
