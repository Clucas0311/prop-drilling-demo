import React from "react";

const CartItem = ({ item }) => {
  return (
    <li className="cart-item">
      <span>{item.emoji}</span>
      <span>{item.name}</span>
      <strong> Qty: {item.quanity}</strong>
    </li>
  );
};

export default CartItem;
