import { createContext, useContext, useState } from "react";
import initialEvents from "../data/events";

const FavoritesContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch {
    return fallback;
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => readStorage("favorites", []));
  const [allEvents, setAllEvents] = useState(() => {
    const savedEvents = readStorage("events", initialEvents);
    // Keep older saved data compatible with the categories required by the TP.
    return savedEvents.map((event) => ({
      ...event,
      category: event.category === "Conférence" ? "Culture"
        : event.category === "Atelier" ? "Formation"
        : event.category
    }));
  });

  const toggleFavorite = (id) => {
    setFavorites((previous) => {
      const updated = previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id];
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  const addEvent = (event) => {
    setAllEvents((previous) => {
      const updated = [...previous, event];
      localStorage.setItem("events", JSON.stringify(updated));
      return updated;
    });
  };

  const updateEvent = (updatedEvent) => {
    setAllEvents((previous) => {
      const updated = previous.map((event) =>
        event.id === updatedEvent.id ? updatedEvent : event
      );
      localStorage.setItem("events", JSON.stringify(updated));
      return updated;
    });
  };

  const deleteEvent = (id) => {
    setAllEvents((previous) => {
      const updated = previous.filter((event) => event.id !== id);
      localStorage.setItem("events", JSON.stringify(updated));
      return updated;
    });
    setFavorites((previous) => {
      const updated = previous.filter((item) => item !== id);
      localStorage.setItem("favorites", JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, toggleFavorite, allEvents, addEvent, updateEvent, deleteEvent }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites doit être utilisé dans FavoritesProvider");
  }
  return context;
}
