import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function FormularioLicencia() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    console.log('Datos enviados:', data); // útil para depurar
    try {
      await axios.post('http://localhost:4000/licencias', data);
      alert('Licencia registrada correctamente');
      reset();
    } catch (error) {
      console.error('Error al registrar licencia:', error.response?.data || error.message);
      alert('Error al registrar licencia');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Formulario de Licencia</h2>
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
          <label className="form-label">Tipo de licencia</label>
          <select
            {...register('tipo', { required: 'Este campo es obligatorio' })}
            className="form-select"
          >
            <option value="">Selecciona</option>
            <option value="Médica">Médica</option>
            <option value="Personal">Personal</option>
            <option value="Otro">Otro</option>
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

        <div className="mb-3">
          <label className="form-label">Motivo</label>
          <textarea
            {...register('motivo', { required: 'Este campo es obligatorio' })}
            className="form-control"
            rows="3"
          />
          <p className="text-danger">{errors.motivo?.message}</p>
        </div>

        <button type="submit" className="btn btn-primary w-100">Registrar licencia</button>
      </form>
    </div>
  );
}

export default FormularioLicencia;