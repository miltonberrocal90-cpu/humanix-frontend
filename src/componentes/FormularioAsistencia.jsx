import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function FormularioAsistencia() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    console.log('Datos enviados:', data); // útil para depurar
    try {
      await axios.post('http://localhost:4000/asistencia', data);
      alert('Asistencia registrada correctamente');
      reset();
    } catch (error) {
      console.error('Error al registrar asistencia:', error.response?.data || error.message);
      alert('Error al registrar asistencia');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Formulario de Asistencia</h2>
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
          <label className="form-label">Fecha</label>
          <input
            type="date"
            {...register('fecha', { required: 'Este campo es obligatorio' })}
            className="form-control"
          />
          <p className="text-danger">{errors.fecha?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Hora de entrada</label>
          <input
            type="time"
            {...register('horaEntrada', { required: 'Este campo es obligatorio' })}
            className="form-control"
          />
          <p className="text-danger">{errors.horaEntrada?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Hora de salida</label>
          <input
            type="time"
            {...register('horaSalida', { required: 'Este campo es obligatorio' })}
            className="form-control"
          />
          <p className="text-danger">{errors.horaSalida?.message}</p>
        </div>

        <button type="submit" className="btn btn-primary w-100">Registrar asistencia</button>
      </form>
    </div>
  );
}

export default FormularioAsistencia;