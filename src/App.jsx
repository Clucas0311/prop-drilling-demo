import { SNACKS } from "./data";
import SnackList from "./components/SnakeList";
import "./App.css";

export default function App() {
  return (
    <main className="app">
      <h1>Snack Shop</h1>

      <SnackList snacks={SNACKS} />

      <section className="cart">
        <h2>Cart</h2>
        <p>Items in cart: </p>
      </section>
    </main>
  );
}
