import React from "react";
import { Link } from "react-router-dom";

const NavigationBar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <Link className="navbar-brand" to="/">MyEvents</Link>
      <div className="d-flex gap-3">
        <Link className="btn btn-outline-light" to="/events">Événements</Link>
        <Link className="btn btn-success" to="/add-event">Add new Event</Link>
      </div>
    </nav>
  );
};

export default NavigationBar;