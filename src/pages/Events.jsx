import { useState } from "react";
import EventCard from "../components/EventCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import { useFavorites } from "../context/FavoritesContext";

function Events() {
  const { favorites, toggleFavorite, allEvents } = useFavorites();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Toutes");

  const filteredEvents = allEvents.filter((event) => {
    const matchSearch = event.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchCategory = category === "Toutes" || event.category === category;
    return matchSearch && matchCategory;
  });

  return (
    <section className="events-page">
      <h1>Nos événements</h1>
      <div className="search-container">
        <SearchBar value={search} onChange={setSearch} />
        <CategoryFilter value={category} onChange={setCategory} />
      </div>

      {filteredEvents.length === 0 ? (
        <p className="empty-message">Aucun événement trouvé.</p>
      ) : (
        <div className="events-list">
          {filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onFavorite={toggleFavorite}
              isFavorite={favorites.includes(event.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Events;
