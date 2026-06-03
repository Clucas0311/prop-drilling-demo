export default function SnackCard({ snack, addToCart }) {
  return (
    <li className="snack-card">
      <span className="emoji">{snack.emoji}</span>
      <h3>{snack.name}</h3>
      <p>${snack.price}</p>

      <button onClick={() => addToCart(snack)}>Add to cart</button>
    </li>
  );
}
