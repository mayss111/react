import { create } from "zustand";
import { persist } from "zustand/middleware";

const useFavoriteStore = create(
  persist(
    (set, get) => ({
      favorites: [],

      // Récupérer tous les favoris
      getFavorites: () => get().favorites,

      // Ajouter aux favoris
      addFavorite: (event) => {
        const alreadyExists = get().favorites.find((f) => f.id === event.id);
        if (!alreadyExists) {
          set((state) => ({ favorites: [...state.favorites, event] }));
        }
      },

      // Supprimer des favoris
      removeFavorite: (id) =>
        set((state) => ({
          favorites: state.favorites.filter((f) => f.id !== id),
        })),

      // Vérifier si un événement est en favori
      isFavorite: (id) => !!get().favorites.find((f) => f.id === id),
    }),
    {
      name: "favorite-storage", // clé dans le localStorage
    }
  )
);

export default useFavoriteStore;