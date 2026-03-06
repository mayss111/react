import React from "react";
import useFavoriteStore from "../ZustandStores/useFavoriteStore";

const Favorites = () => {
  const favorites = useFavoriteStore((state) => state.favorites);
  const removeFavorite = useFavoriteStore((state) => state.removeFavorite);

  return (
    <div>
      <h1>Mes Favoris</h1>
      {favorites.length === 0 ? (
        <p>Aucun élément en favoris</p>
      ) : (
        favorites.map((event) => (
          <div key={event.id} style={{ border: "1px solid gold", margin: 8, padding: 8 }}>
            <h3>{event.title}</h3>
            <p>{event.description}</p>
            <button onClick={() => removeFavorite(event.id)}>❌ Retirer</button>
          </div>
        ))
      )}
    </div>
  );
};

export default Favorites;