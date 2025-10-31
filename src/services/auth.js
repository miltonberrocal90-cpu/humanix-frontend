import axios from 'axios';

export const loginUsuario = async (email, password) => {
  const response = await axios.post('http://localhost:4000/login', {
    email,
    password
  });
  return response.data;
};