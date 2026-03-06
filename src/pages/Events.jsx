import React from "react";
import useEventStore from "../ZustandStores/useEventStore";
import useFavoriteStore from "../ZustandStores/useFavoriteStore";

const Events = () => {
  const events = useEventStore((state) => state.events);
  const deleteEvent = useEventStore((state) => state.deleteEvent);
  const addFavorite = useFavoriteStore((state) => state.addFavorite);
  const removeFavorite = useFavoriteStore((state) => state.removeFavorite);
  const isFavorite = useFavoriteStore((state) => state.isFavorite);

  return (
    <div>
      <h1>Liste des Événements</h1>
      {events.length === 0 ? (
        <p>Aucun événement disponible.</p>
      ) : (
        events.map((event) => (
          <div key={event.id} style={{ border: "1px solid #ccc", margin: 8, padding: 8 }}>
            <h3>{event.title}</h3>
            <p>{event.description}</p>

            <button onClick={() => deleteEvent(event.id)}>🗑 Supprimer</button>

            {isFavorite(event.id) ? (
              <button onClick={() => removeFavorite(event.id)}>⭐ Retirer des favoris</button>
            ) : (
              <button onClick={() => addFavorite(event)}>☆ Ajouter aux favoris</button>
            )}
          </div>
        ))
      )}
    </div>
  );
};

export default Events;