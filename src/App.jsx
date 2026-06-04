import { SNACKS } from "./data";
import SnackList from "./components/SnakeList";
import "./App.css";
import Cart from "./components/Cart";

export default function App() {
  return (
    <main className="app">
      <h1>Snack Shop</h1>
      <SnackList snacks={SNACKS} />
      <Cart />
    </main>
  );
}
