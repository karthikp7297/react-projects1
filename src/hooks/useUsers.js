// hooks/useUsers.js
import { useEffect, useState } from 'react'
import { getUsers, deleteUser } from '../api/userService'

export default function useUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const list = await getUsers()
        if (mounted) setUsers(list)
      } catch (e) {
        if (mounted) setError('Failed to load users. Please try again.')
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [])

  const removeUser = async (id) => {
    const previous = users
    setUsers((u) => u.filter((x) => x.id !== id))
    try {
      await deleteUser(id)
    } catch (e) {
      setUsers(previous)
      setError('Delete failed. Please retry.')
    }
  }

  // ✅ Simulate add by updating local state
  const addUser = (newUser) => {
    setUsers((prev) => [...prev, { ...newUser, id: Date.now() }]) // use Date.now() to fake an ID
  }

  // ✅ Simulate edit by updating local state
  const editUser = (id, updatedData) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === parseInt(id) ? { ...user, ...updatedData } : user
      )
    )
  }

  return {
    users,
    setUsers,
    loading,
    error,
    removeUser,
    addUser,
    editUser,
    setError,
  }
}
