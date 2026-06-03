import { useState } from "react";
import { SNACKS } from "./data";
import SnackList from "./components/SnakeList";
import "./App.css";
import Cart from "./components/Cart";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(snack) {
    setCart((previousCart) => {
      // Locate the item inside our cart.
      const itemExists = previousCart.find((item) => item.id === snack.id);

      // If the itemExists
      if (itemExists) {
        return previousCart.map((item) => {
          return item.id === snack.id
            ? { ...item, quantity: item.quantity + 1 }
            : item;
        });
      } else {
        // Create a new item
        const newCartItem = {
          ...snack,
          quantity: 1,
        };
        // Add Item to our cart
        return [...previousCart, newCartItem];
      }
    });
  }

  function removeFromCart(itemToRemove) {
    setCart((previousCart) => {
      return (
        previousCart
          .map((item) => {
            // If item is already un the cart
            if (item.id === itemToRemove.id) {
              // lower its quanity
              return { ...item, quantity: item.quantity - 1 };
            } else {
              // Otherwise if its not the item we're looking for leave it alone
              return item;
            }
          })
          // If the quantity is less than 0 remove it from the cart
          .filter((item) => item.quantity > 0)
      );
    });
  }

  return (
    <main className="app">
      <h1>Snack Shop</h1>
      <SnackList
        snacks={SNACKS}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
      />
      <Cart cart={cart} addToCart={addToCart} removeFromCart={removeFromCart} />
    </main>
  );
}
