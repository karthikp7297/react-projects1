import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createUser } from '../api/userService'
import ErrorMessage from '../components/common/ErrorMessage'
import UserForm from '../components/users/UserForm'
import { useUsersContext } from '../context/UserContext'

export default function AddUserPage() {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { addUser } = useUsersContext()

  const handleCreate = async (values) => {
    setSubmitting(true)
    setError('')
    try {
      const created = await createUser(values)
      addUser(created) // ✅ update local state
      navigate('/')
    } catch (e) {
      console.error(e)
      setError('Create failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <div className="page-header">
        <h1 className="title">Add User</h1>
      </div>
      <ErrorMessage message={error} />
      <UserForm initialValues={{ name: '', email: '', phone: '' }} onSubmit={handleCreate} submitting={submitting} />
    </>
  )
}
