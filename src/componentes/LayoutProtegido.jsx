import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';

import './LayoutProtegido.css'; // Asegúrate de crear este archivo CSS

function LayoutProtegido({ children }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarSesion = () => {
    localStorage.removeItem('autenticado');
    navigate('/login');
  };

  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  return (
    <div className="layout">
      <aside className={`sidebar ${menuAbierto ? 'abierto' : ''}`}>
        <h2>Menú</h2>
        <nav>
          <Link to="/dashboard" className={location.pathname === '/dashboard' ? 'activo' : ''}>Dashboard</Link>
          <Link to="/empleado" className={location.pathname === '/empleado' ? 'activo' : ''}>Empleado</Link>
          <Link to="/contrato" className={location.pathname === '/contrato' ? 'activo' : ''}>Contrato</Link>
          <Link to="/asistencia" className={location.pathname === '/asistencia' ? 'activo' : ''}>Asistencia</Link>
          <Link to="/vacaciones" className={location.pathname === '/vacaciones' ? 'activo' : ''}>Vacaciones</Link>
          <Link to="/licencia" className={location.pathname === '/licencia' ? 'activo' : ''}>Licencia</Link>
          <Link to="/nomina" className={location.pathname === '/nomina' ? 'activo' : ''}>Nómina</Link>
        </nav>
        <button className="cerrar-sesion" onClick={cerrarSesion}>Cerrar sesión</button>
      </aside>

      <div className="contenido">
        <header>
          <button className="menu-toggle" onClick={toggleMenu}>☰</button>
          <h1>Panel de Administración</h1>
        </header>
        <main>{children}</main>
      </div>
    </div>
  );
}

export default LayoutProtegido;