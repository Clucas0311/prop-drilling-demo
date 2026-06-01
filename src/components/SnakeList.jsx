import SnackCard from "./SnackCard";

export default function SnackList({ snacks }) {
  return (
    <section>
      <h2>Snacks</h2>

      <ul className="snack-list">
        {snacks.map((snack) => (
          <SnackCard key={snack.id} snack={snack} />
        ))}
      </ul>
    </section>
  );
}
