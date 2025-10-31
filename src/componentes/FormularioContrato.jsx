import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function FormularioContrato() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    const datosContrato = {
      empleadoId: data.empleadoId,
      tipo: data.tipo,
      fechaInicio: data.fechaInicio,
      fechaFin: data.fechaFin
    };

    console.log('Datos enviados:', datosContrato); // útil para depurar

    try {
      await axios.post('http://localhost:4000/contratos', datosContrato);
      alert('Contrato registrado correctamente');
      reset(); // limpia el formulario
    } catch (error) {
      console.error('Error al registrar contrato:', error.response?.data || error.message);
      alert('Error al registrar contrato');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Formulario de Contrato</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="p-3 border rounded shadow-sm">
        <div className="mb-3">
          <label className="form-label">ID del empleado</label>
          <input
            {...register('empleadoId', { required: 'Este campo es obligatorio' })}
            className="form-control"
          />
          <p className="text-danger">{errors.empleadoId?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Tipo de contrato</label>
          <select
            {...register('tipo', { required: 'Este campo es obligatorio' })}
            className="form-select"
          >
            <option value="">Selecciona un tipo</option>
            <option value="Indefinido">Indefinido</option>
            <option value="Temporal">Temporal</option>
            <option value="Prácticas">Prácticas</option>
          </select>
          <p className="text-danger">{errors.tipo?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Fecha de inicio</label>
          <input
            type="date"
            {...register('fechaInicio', { required: 'Este campo es obligatorio' })}
            className="form-control"
          />
          <p className="text-danger">{errors.fechaInicio?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Fecha de fin</label>
          <input
            type="date"
            {...register('fechaFin', { required: 'Este campo es obligatorio' })}
            className="form-control"
          />
          <p className="text-danger">{errors.fechaFin?.message}</p>
        </div>

        <button type="submit" className="btn btn-primary w-100">Guardar contrato</button>
      </form>
    </div>
  );
}

export default FormularioContrato;