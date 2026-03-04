import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getallEvents, type Event } from "../service/api";

const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    getallEvents()
      .then((response) => setEvents(response.data))
      .catch((error: Error) => console.error("Erreur:", error));
  }, []);

  return (
    <div className="container mt-4">
      <h2>Liste des Événements</h2>
      <div className="row">
        {events.map((event) => (
          <div className="col-md-4 mb-3" key={event.id}>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{event.name}</h5>
                <p className="card-text">{event.description}</p>
                <p className="card-text">💰 Prix : {event.price} DT</p>
                <p className="card-text">🎫 Tickets : {event.nbTickets}</p>
                <p className="card-text">👥 Participants : {event.nbParticipants}</p>
                <Link to={`/events/${event.id}`} className="btn btn-primary">
                  Voir détails
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Events;