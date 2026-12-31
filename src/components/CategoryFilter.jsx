import { categories } from "../data/events";

function CategoryFilter({ value, onChange }) {
  return (
    <select
      className="category-select"
      aria-label="Filtrer par catégorie"
      value={value}
      onChange={(event) => onChange(event.target.value)}
    >
      <option value="Toutes">Toutes les catégories</option>
      {categories.map((category) => (
        <option key={category} value={category}>
          {category}
        </option>
      ))}
    </select>
  );
}

export default CategoryFilter;
