import React from 'react';
import { useForm } from 'react-hook-form';
import axios from 'axios';

function FormularioEmpleado() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post('http://localhost:4000/empleados', data);
console.log('Datos enviados:', data);
      alert('Empleado registrado correctamente');
      reset(); // Limpia el formulario
    } catch (error) {
      console.error('Error al registrar empleado:', error.response?.data || error.message);
      alert('Error al registrar empleado');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Formulario de Empleado</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="p-4 border rounded shadow-sm">
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            {...register('nombre', { required: 'El nombre es obligatorio' })}
            className="form-control"
          />
          <p className="text-danger">{errors.nombre?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">Correo electrónico</label>
          <input
            type="email"
            {...register('correo', {
              required: 'El correo es obligatorio',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Correo inválido'
              }
            })}
            className="form-control"
          />
          <p className="text-danger">{errors.correo?.message}</p>
        </div>

        <div className="mb-3">
          <label className="form-label">DNI</label>
          <input
            {...register('dni', {
              required: 'El DNI es obligatorio',
              pattern: {
                value: /^\d{8}$/,
                message: 'Debe tener 8 dígitos'
              }
            })}
            className="form-control"
          />
          <p className="text-danger">{errors.dni?.message}</p>
        </div>

        <button type="submit" className="btn btn-primary w-100">Registrar empleado</button>
      </form>
    </div>
  );
}

export default FormularioEmpleado;