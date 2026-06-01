export default function SnackCard({ snack }) {
  return (
    <li className="snack-card">
      <span className="emoji">{snack.emoji}</span>
      <h3>{snack.name}</h3>
      <p>${snack.price}</p>

      <button>Add to cart</button>
    </li>
  );
}
