
import { useState } from "react";
import { useFavorites } from "../context/FavoritesContext";
import { categories } from "../data/events";

function Admin() {
  const { allEvents, addEvent, updateEvent, deleteEvent } =
    useFavorites();

  const emptyForm = {
    title: "",
    category: "Formation",
    date: "",
    location: "",
    description: "",
    image: ""
  };

  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId !== null) {
      updateEvent({ ...form, id: editId });
      setEditId(null);
    } else {
      addEvent({
        ...form,
        id: Date.now()
      });
    }

    setForm(emptyForm);
  };

  const handleEdit = (event) => {
    setForm({
      title: event.title,
      category: event.category,
      date: event.date,
      location: event.location,
      description: event.description,
      image: event.image
    });

    setEditId(event.id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous supprimer cet événement ?")) {
      deleteEvent(id);
    }
  };

  return (
    <div className="admin-page">
      <h1>Administration des événements</h1>

      <form onSubmit={handleSubmit} className="admin-form">
        <h2>{editId !== null ? "Modifier" : "Ajouter"} un événement</h2>

        <input
          name="title"
          placeholder="Nom de l'événement"
          value={form.title}
          onChange={handleChange}
          required
        />

        <select
          name="category"
          value={form.category}
          onChange={handleChange}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <input
          name="location"
          placeholder="Lieu"
          value={form.location}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          name="image"
          placeholder="URL de l'image"
          value={form.image}
          onChange={handleChange}
        />

        <button type="submit">
          {editId !== null ? "Enregistrer les modifications" : "Ajouter"}
        </button>

        {editId !== null && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm(emptyForm);
            }}
          >
            Annuler
          </button>
        )}
      </form>

      <h2>Liste des événements</h2>

      {allEvents.map((event) => (
        <div className="admin-event" key={event.id}>
          <h3>{event.title}</h3>
          <p>{event.category} - {event.location}</p>

          <button type="button" onClick={() => handleEdit(event)}>
            Modifier
          </button>

          <button type="button" onClick={() => handleDelete(event.id)}>
            Supprimer
          </button>
        </div>
      ))}
    </div>
  );
}

export default Admin;
