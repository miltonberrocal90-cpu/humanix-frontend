import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './componentes/Navbar';
import Dashboard from './componentes/Dashboard';
import Login from './componentes/Login';
import Registro from './componentes/Registro';
import ResumenNomina from './componentes/ResumenNomina';
import FormularioEmpleado from './componentes/FormularioEmpleado';
import FormularioContrato from './componentes/FormularioContrato';
import FormularioVacaciones from './componentes/FormularioVacaciones';
import TablaVacaciones from './componentes/TablaVacaciones';
import FormularioAsistencia from './componentes/FormularioAsistencia';
import FormularioNomina from './componentes/FormularioNomina';
import FormularioLicencia from './componentes/FormularioLicencia';
import RutaProtegida from './componentes/RutaProtegida'; // Asegúrate de importar esto

function App() {
  const [modoOscuro, setModoOscuro] = useState(true);
  const alternarModo = () => setModoOscuro(!modoOscuro);

  return (
    <Router>
      <Navbar alternarModo={alternarModo} modoOscuro={modoOscuro} />
      <div className={`container-fluid min-vh-100 py-4 ${modoOscuro ? 'bg-dark text-light' : 'bg-light text-dark'}`}>
        <Routes>
          <Route
            path="/"
            element={
              <RutaProtegida>
                <Dashboard />
              </RutaProtegida>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route
            path="/resumen-nomina"
            element={
              <RutaProtegida>
                <ResumenNomina />
              </RutaProtegida>
            }
          />
          <Route
            path="/empleado"
            element={
              <RutaProtegida>
                <FormularioEmpleado />
              </RutaProtegida>
            }
          />
          <Route
            path="/contrato"
            element={
              <RutaProtegida>
                <FormularioContrato />
              </RutaProtegida>
            }
          />
          <Route
            path="/vacaciones"
            element={
              <RutaProtegida>
                <FormularioVacaciones />
              </RutaProtegida>
            }
          />
          <Route
            path="/vacaciones/listado"
            element={
              <RutaProtegida>
                <TablaVacaciones />
              </RutaProtegida>
            }
          />
          <Route
            path="/asistencia"
            element={
              <RutaProtegida>
                <FormularioAsistencia />
              </RutaProtegida>
            }
          />
          <Route
            path="/nomina"
            element={
              <RutaProtegida>
                <FormularioNomina />
              </RutaProtegida>
            }
          />
          <Route
            path="/licencia"
            element={
              <RutaProtegida>
                <FormularioLicencia />
              </RutaProtegida>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;