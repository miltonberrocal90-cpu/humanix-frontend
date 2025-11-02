import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const { register, handleSubmit } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const { email, password } = data;

    try {
      const res = await axios.post('https://humanix-backend.onrender.com/auth/login', {
        email,
        password
      });

      // Guardar nombre y email en localStorage
      localStorage.setItem('nombre', res.data.nombre);
      localStorage.setItem('email', res.data.email);

      // Redirigir al dashboard
      navigate('/');
    } catch (err) {
      console.error('Error de login:', err);
      alert('Credenciales incorrectas');
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">Iniciar Sesión</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="p-4 border rounded shadow-sm col-md-6 mx-auto">
        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input
            {...register('email')}
            type="email"
            className="form-control"
            placeholder="Correo electrónico"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Contraseña</label>
          <input
            {...register('password')}
            type="password"
            className="form-control"
            placeholder="123456"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">Ingresar</button>
      </form>
    </div>
  );
}

export default Login;