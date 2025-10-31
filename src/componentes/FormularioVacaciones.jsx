import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function FormularioVacaciones() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post('http://localhost:4000/vacaciones', data);
      alert('Vacaciones registradas correctamente');
    } catch (error) {
      alert('Error al registrar vacaciones');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Formulario de Vacaciones</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="p-3 border rounded shadow-sm">
        <div className="mb-3">
          <label className="form-label">ID del empleado</label>
          <input {...register('empleadoId', { required: 'Este campo es obligatorio' })} className="form-control" />
          <p className="text-danger">{errors.empleadoId?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Fecha de inicio</label>
          <input type="date" {...register('fechaInicio', { required: 'Este campo es obligatorio' })} className="form-control" />
          <p className="text-danger">{errors.fechaInicio?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Fecha de fin</label>
          <input type="date" {...register('fechaFin', { required: 'Este campo es obligatorio' })} className="form-control" />
          <p className="text-danger">{errors.fechaFin?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Motivo</label>
          <textarea {...register('motivo', { required: 'Este campo es obligatorio' })} className="form-control" />
          <p className="text-danger">{errors.motivo?.message}</p>
        </div>

        <button type="submit" className="btn btn-primary">Registrar vacaciones</button>
      </form>
    </div>
  );
}

export default FormularioVacaciones;