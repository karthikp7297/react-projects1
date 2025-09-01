// API wrapper for JSONPlaceholder
import axios from 'axios'

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 8000,
})

// Fetch all users
export const getUsers = async () => {
  const { data } = await api.get('/users')
  return data
}

// Fetch single user by id
export const getUser = async (id) => {
  const { data } = await api.get(`/users/${id}`)
  return data
}

// Create (POST) user - JSONPlaceholder simulates this
export const createUser = async (payload) => {
  const { data } = await api.post('/users', payload)
  console.log(data);
  return data
}

// Update (PUT) user - simulated
export const updateUser = async (id, payload) => {
  const { data } = await api.put(`/users/${id}`, payload)
    console.log(data);
  return data
}

// Delete user - simulated
export const deleteUser = async (id) => {
  await api.delete(`/users/${id}`)
  return true
}
