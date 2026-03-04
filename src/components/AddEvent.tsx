import React, { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { addEvent, type Event } from "../service/api";

const AddEvent: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<Event>({
    name: "",
    description: "",
    img: "",
    price: 0,
    nbTickets: 0,
    nbParticipants: 0,
    like: false,
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    const { name, value, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === "number" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    addEvent(formData)
      .then(() => navigate("/events"))
      .catch((error: Error) => console.error("Erreur ajout:", error));
  };

  return (
    <div className="container mt-4">
      <h2>Ajouter un Événement</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nom</label>
          <input type="text" name="name" className="form-control"
            value={formData.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea name="description" className="form-control"
            value={formData.description} onChange={handleChange} rows={3} />
        </div>
        <div className="mb-3">
          <label className="form-label">Image (nom du fichier)</label>
          <input type="text" name="img" className="form-control"
            value={formData.img} onChange={handleChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Prix (DT)</label>
          <input type="number" name="price" className="form-control"
            value={formData.price} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Nombre de tickets</label>
          <input type="number" name="nbTickets" className="form-control"
            value={formData.nbTickets} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Nombre de participants</label>
          <input type="number" name="nbParticipants" className="form-control"
            value={formData.nbParticipants} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-success">Add Event</button>
        <button type="button" className="btn btn-secondary ms-2"
          onClick={() => navigate("/events")}>Annuler</button>
      </form>
    </div>
  );
};

export default AddEvent;