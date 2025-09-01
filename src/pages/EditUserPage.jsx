import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { getUser, updateUser } from '../api/userService'
import Spinner from '../components/common/Spinner'
import ErrorMessage from '../components/common/ErrorMessage'
import UserForm from '../components/users/UserForm'
import { useUsersContext } from '../context/UserContext'

export default function EditUserPage() {
  const { id } = useParams()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [user, setUser] = useState(null)
  const navigate = useNavigate()
  const { editUser } = useUsersContext()

  useEffect(() => {
    let mounted = true
    const load = async () => {
      setLoading(true)
      setError('')
      try {
        const data = await getUser(id)
        if (mounted) setUser({ name: data.name || '', email: data.email || '', phone: data.phone || '' })
      } catch (e) {
        console.error(e)
        if (mounted) setError('Failed to fetch user.')
      } finally {
        if (mounted) setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [id])

  const handleUpdate = async (values) => {
    setSubmitting(true)
    setError('')
    try {
      const updated = await updateUser(id, values)
      editUser(id, updated) // ✅ update local state
      navigate('/')
    } catch (e) {
      console.error(e)
      setError('Update failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Spinner overlay={false} text="Loading user…" />

  return (
    <>
      <div className="page-header">
        <h1 className="title">Edit User</h1>
      </div>

      <ErrorMessage message={error} />
      <UserForm initialValues={user} onSubmit={handleUpdate} submitting={submitting} />
    </>
  )
}
