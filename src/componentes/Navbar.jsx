import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ alternarModo, modoOscuro }) {
  return (
    <nav className={`navbar navbar-expand-lg ${modoOscuro ? 'navbar-dark bg-dark' : 'navbar-light bg-light'}`}>
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">
          <i className="bi bi-person-workspace me-2"></i> Humanix
        </Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/empleado">Empleado</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/contrato">Contrato</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/vacaciones">Vacaciones</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/vacaciones/listado">Listado Vacaciones</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/asistencia">Asistencia</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/nomina">Generar Nómina</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/resumen-nomina">Resumen Nómina</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/licencia">Licencia</Link>
            </li>
          </ul>

          <button onClick={alternarModo} className="btn btn-outline-secondary">
            <i className={`bi ${modoOscuro ? 'bi-brightness-high' : 'bi-moon-stars'} me-2`}></i>
            {modoOscuro ? 'Modo Claro' : 'Modo Oscuro'}
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;