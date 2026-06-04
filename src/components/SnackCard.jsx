import { useCart } from "../context/CartContext";
export default function SnackCard({ snack }) {
  const { addToCart } = useCart();
  return (
    <li className="snack-card">
      <span className="emoji">{snack.emoji}</span>
      <h3>{snack.name}</h3>
      <p>${snack.price}</p>

      <button onClick={() => addToCart(snack)}>Add to cart</button>
    </li>
  );
}
