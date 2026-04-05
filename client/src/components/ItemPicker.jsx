export default function ItemPicker({ items, selected, onSelect }) {
  return (
    <>
      <h3>Items</h3>
      {items.map((item) => (
        <button
          key={item.id}
          className={`item-btn${selected === item.id ? " active" : ""}`}
          onClick={() => onSelect(item.id)}
        >
          {item.name}
        </button>
      ))}
    </>
  );
}
