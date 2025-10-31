import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ResumenNomina() {
  const [nominas, setNominas] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const obtenerNominas = async () => {
      try {
        const respuesta = await axios.get('http://localhost:3000/nomina');
        setNominas(respuesta.data);
      } catch (error) {
        alert('Error al cargar nóminas');
      }
    };

    obtenerNominas();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Resumen de Nóminas</h2>

      <button className="btn btn-secondary mb-3" onClick={() => navigate('/empleado')}>
        Volver al menú principal
      </button>

      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-dark">
            <tr>
              <th>ID</th>
              <th>Empleado</th>
              <th>Salario</th>
              <th>Fecha de pago</th>
            </tr>
          </thead>
          <tbody>
            {nominas.map((nomina) => (
              <tr key={nomina.id}>
                <td>{nomina.id}</td>
                <td>{nomina.empleadoId}</td>
                <td>S/. {nomina.salario}</td>
                <td>{nomina.fechaPago}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ResumenNomina;