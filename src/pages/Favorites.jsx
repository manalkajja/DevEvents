import EventCard from "../components/EventCard";
import { useFavorites } from "../context/FavoritesContext";

function Favorites() {
  const { favorites, toggleFavorite, allEvents } = useFavorites();
  const favoriteEvents = allEvents.filter((event) => favorites.includes(event.id));

  return (
    <section className="events-page">
      <h1>Mes événements favoris ❤️</h1>
      {favoriteEvents.length === 0 ? (
        <p className="empty-message">Aucun événement dans vos favoris.</p>
      ) : (
        <div className="events-list">
          {favoriteEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onFavorite={toggleFavorite}
              isFavorite
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Favorites;
