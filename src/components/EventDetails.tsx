import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getallEvents, deleteEvent, type Event } from "../service/api";

const EventDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [event, setEvent] = useState<Event | null>(null);
  const [notFound, setNotFound] = useState<boolean>(false);

  useEffect(() => {
    getallEvents(id)
      .then((response) => setEvent(response.data))
      .catch(() => setNotFound(true));
  }, [id]);

  const handleDelete = (): void => {
    if (!id) return;
    deleteEvent(id)
      .then(() => navigate("/events"))
      .catch((error: Error) => console.error("Erreur suppression:", error));
  };

  if (notFound) return <h3 className="text-center mt-5">Event does not exist</h3>;
  if (!event) return <p className="text-center mt-5">Chargement...</p>;

  return (
    <div className="container mt-4">
      <div className="card p-4">
        <h2>{event.name}</h2>
        <p>📝 {event.description}</p>
        <p>💰 Prix : {event.price} DT</p>
        <p>🎫 Tickets disponibles : {event.nbTickets}</p>
        <p>👥 Participants : {event.nbParticipants}</p>
        <div className="d-flex gap-2 mt-3">
          <button className="btn btn-warning" onClick={() => navigate(`/update-event/${event.id}`)}>
            Update Event
          </button>
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete Event
          </button>
          <button className="btn btn-secondary" onClick={() => navigate("/events")}>
            Retour
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;