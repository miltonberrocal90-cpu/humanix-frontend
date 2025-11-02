import React, { useState } from 'react';
import axios from 'axios';

function Registro() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://humanix-backend.onrender.com/auth/register', {
        email,
        password,
      });
      setMensaje('✅ Registro exitoso. Ahora puedes iniciar sesión.');
      setEmail('');
      setPassword('');
    } catch (error) {
      const errorMsg = error.response?.data?.error || '❌ Error al registrar';
      setMensaje(errorMsg);
    }
  };

  return (
    <div className="container mt-5">
      <h2>Crear cuenta</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Correo electrónico</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-3">
          <label>Contraseña</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Registrarse</button>
      </form>
      {mensaje && <div className="mt-3 alert alert-info">{mensaje}</div>}
    </div>
  );
}

export default Registro;