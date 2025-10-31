import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function FormularioNomina() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    console.log('Datos enviados:', data); // útil para depurar
    try {
      await axios.post('http://localhost:4000/nomina', data);
      alert('Nómina registrada correctamente');
      reset();
    } catch (error) {
      console.error('Error al registrar nómina:', error.response?.data || error.message);
      alert('Error al registrar nómina');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Formulario de Nómina</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="p-3 border rounded shadow-sm">
        <div className="mb-3">
          <label className="form-label">ID del empleado</label>
          <input
            {...register('empleadoId', { required: 'El ID del empleado es obligatorio' })}
            className="form-control"
          />
          <p className="text-danger">{errors.empleadoId?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Salario base</label>
          <input
            type="number"
            {...register('salarioBase', { required: 'El salario base es obligatorio' })}
            className="form-control"
          />
          <p className="text-danger">{errors.salarioBase?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Bonificaciones</label>
          <input
            type="number"
            {...register('bonificaciones')}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Descuentos</label>
          <input
            type="number"
            {...register('descuentos')}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Fecha de pago</label>
          <input
            type="date"
            {...register('fechaPago', { required: 'La fecha de pago es obligatoria' })}
            className="form-control"
          />
          <p className="text-danger">{errors.fechaPago?.message}</p>
        </div>

        <button type="submit" className="btn btn-primary w-100">Registrar nómina</button>
      </form>
    </div>
  );
}

export default FormularioNomina;