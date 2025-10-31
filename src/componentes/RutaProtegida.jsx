import React from 'react';
import { Navigate } from 'react-router-dom';

function RutaProtegida({ children }) {
  const autenticado = localStorage.getItem('autenticado') === 'true';

  return autenticado ? children : <Navigate to="/login" />;
}

export default RutaProtegida;