import { create } from "zustand";
import { persist } from "zustand/middleware";

const useEventStore = create(
  persist(
    (set, get) => ({
      events: [],

      // Récupérer tous les événements
      getEvents: () => get().events,

      // Récupérer un événement par ID
      getEventById: (id) => get().events.find((e) => e.id === id),

      // Ajouter un événement
      addEvent: (event) =>
        set((state) => ({
          events: [...state.events, { ...event, id: Date.now() }],
        })),

      // Modifier un événement
      updateEvent: (id, updatedEvent) =>
        set((state) => ({
          events: state.events.map((e) =>
            e.id === id ? { ...e, ...updatedEvent } : e
          ),
        })),

      // Supprimer un événement
      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((e) => e.id !== id),
        })),
    }),
    {
      name: "event-storage", // clé dans le localStorage
    }
  )
);

export default useEventStore;