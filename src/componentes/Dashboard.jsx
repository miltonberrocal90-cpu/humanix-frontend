import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const nombre = localStorage.getItem('nombre');

  const cerrarSesion = () => {
    localStorage.clear(); // Elimina nombre, email, y cualquier otro dato
    navigate('/login');
  };

  return (
    <div className="container mt-4 animate__animated animate__fadeIn">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-primary">Bienvenido, {nombre} 👋</h2>
        <p className="text-muted">Este es tu panel personalizado.</p>
      </div>

      <div className="row row-cols-1 row-cols-md-2 g-3 mb-4">
        <div className="col">
          <Link to="/empleado" className="btn btn-outline-primary w-100">
            <i className="bi bi-person-fill me-2"></i>Empleado
          </Link>
        </div>
        <div className="col">
          <Link to="/contrato" className="btn btn-outline-success w-100">
            <i className="bi bi-file-earmark-text me-2"></i>Contrato
          </Link>
        </div>
        <div className="col">
          <Link to="/vacaciones" className="btn btn-outline-warning w-100">
            <i className="bi bi-calendar-check me-2"></i>Vacaciones
          </Link>
        </div>
        <div className="col">
          <Link to="/vacaciones/listado" className="btn btn-outline-info w-100">
            <i className="bi bi-list-ul me-2"></i>Listado Vacaciones
          </Link>
        </div>
        <div className="col">
          <Link to="/asistencia" className="btn btn-outline-secondary w-100">
            <i className="bi bi-clock-history me-2"></i>Asistencia
          </Link>
        </div>
        <div className="col">
          <Link to="/nomina" className="btn btn-outline-light w-100">
            <i className="bi bi-cash-coin me-2"></i>Generar Nómina
          </Link>
        </div>
        <div className="col">
          <Link to="/resumen-nomina" className="btn btn-outline-primary w-100">
            <i className="bi bi-table me-2"></i>Resumen Nómina
          </Link>
        </div>
        <div className="col">
          <Link to="/licencia" className="btn btn-outline-danger w-100">
            <i className="bi bi-person-x me-2"></i>Licencia
          </Link>
        </div>
      </div>

      <div className="text-center">
        <button onClick={cerrarSesion} className="btn btn-danger">
          <i className="bi bi-box-arrow-right me-2"></i>Cerrar sesión
        </button>
      </div>
    </div>
  );
}

export default Dashboard;