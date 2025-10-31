import React, { useEffect, useState } from 'react';
import axios from 'axios';

function TablaVacaciones() {
  const [vacaciones, setVacaciones] = useState([]);
  const [filtroEmpleado, setFiltroEmpleado] = useState('');

  useEffect(() => {
    const obtenerVacaciones = async () => {
      try {
        const respuesta = await axios.get('http://localhost:4000/vacaciones');
        setVacaciones(respuesta.data);
      } catch (error) {
        console.error('Error al obtener vacaciones:', error);
      }
    };
    obtenerVacaciones();
  }, []);

  const vacacionesFiltradas = filtroEmpleado
    ? vacaciones.filter(v => v.empleadoId === filtroEmpleado)
    : vacaciones;

  const exportarCSV = () => {
    const encabezado = ['ID', 'Empleado', 'Inicio', 'Fin', 'Motivo'];
    const filas = vacacionesFiltradas.map(v => [
      v.id,
      v.empleadoId,
      v.fechaInicio,
      v.fechaFin,
      v.motivo
    ]);
    const csv = [encabezado, ...filas].map(e => e.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'vacaciones.csv';
    a.click();
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Vacaciones Registradas</h2>

      <div className="mb-3">
        <label className="form-label">Filtrar por ID de empleado</label>
        <input
          type="text"
          value={filtroEmpleado}
          onChange={(e) => setFiltroEmpleado(e.target.value)}
          className="form-control"
          placeholder="Ej. 3"
        />
      </div>

      <button onClick={exportarCSV} className="btn btn-success mb-3">
        Exportar CSV
      </button>

      <table className="table table-bordered table-striped">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Empleado</th>
            <th>Inicio</th>
            <th>Fin</th>
            <th>Motivo</th>
          </tr>
        </thead>
        <tbody>
          {vacacionesFiltradas.map((v) => (
            <tr key={v.id}>
              <td>{v.id}</td>
              <td>{v.empleadoId}</td>
              <td>{v.fechaInicio}</td>
              <td>{v.fechaFin}</td>
              <td>{v.motivo}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaVacaciones;