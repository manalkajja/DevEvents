function SearchBar({ value, onChange }) {
  return (
    <input
      className="search-input"
      type="search"
      placeholder="Rechercher un événement..."
      aria-label="Rechercher un événement par son nom"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    />
  );
}

export default SearchBar;
