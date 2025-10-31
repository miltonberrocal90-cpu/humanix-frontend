// src/Routes.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import FormularioEmpleado from './componentes/FormularioEmpleado';
import FormularioContrato from './componentes/FormularioContrato';
import FormularioAsistencia from './componentes/FormularioAsistencia';
import FormularioVacaciones from './componentes/FormularioVacaciones';
import FormularioLicencia from './componentes/FormularioLicencia';
import FormularioNomina from './componentes/FormularioNomina';
import FormularioHorario from './componentes/FormularioHorario';

function RoutesApp() {
  return (
    <Routes>
      <Route path="/empleado" element={<FormularioEmpleado />} />
      <Route path="/contrato" element={<FormularioContrato />} />
      <Route path="/asistencia" element={<FormularioAsistencia />} />
      <Route path="/vacaciones" element={<FormularioVacaciones />} />
      <Route path="/licencia" element={<FormularioLicencia />} />
      <Route path="/nomina" element={<FormularioNomina />} />
      <Route path="/horario" element={<FormularioHorario />} />
    </Routes>
  );
}

export default RoutesApp;