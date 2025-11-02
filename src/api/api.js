const apiUrl = process.env.REACT_APP_API_URL;

export const getUsers = async () => {
  const response = await fetch(`${apiUrl}/users`);
  return response.json();
};