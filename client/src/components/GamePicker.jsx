export default function GamePicker({ games, selected, onSelect }) {
  return (
    <div className="game-tabs">
      {games.map((g) => (
        <button
          key={g.id}
          className={`game-tab${selected === g.id ? " active" : ""}`}
          onClick={() => onSelect(g.id)}
        >
          {g.name}
        </button>
      ))}
    </div>
  );
}
