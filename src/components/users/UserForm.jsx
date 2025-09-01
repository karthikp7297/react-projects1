import { useEffect, useState } from 'react'

/**
 * Reusable User form used for Add and Edit.
 * initialValues: { name, email, phone }
 * onSubmit: async function(values)
 * submitting: boolean
 */
export default function UserForm({ initialValues = { name: '', email: '', phone: '' }, onSubmit, submitting = false }) {
  const [values, setValues] = useState({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialValues) setValues(initialValues)
  }, [initialValues])

  // Basic client-side validation
  const validate = () => {
    const e = {}
    if (!values.name?.trim()) e.name = 'Name is required'
    if (!values.email?.trim()) e.email = 'Email is required'
    if (!values.phone?.trim()) e.phone = 'Phone is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    onSubmit(values)
  }

  return (
    <form onSubmit={handleSubmit} className="card user-form-max">
      <div className="field">
        <label className="label" htmlFor="name">Name</label>
        <input id="name" name="name" className="input" value={values.name} onChange={handleChange} placeholder="Jane Cooper" />
        {errors.name && <small className="text-muted" style={{ color: 'var(--danger)' }}>{errors.name}</small>}
      </div>

      <div className="field">
        <label className="label" htmlFor="email">Email</label>
        <input id="email" name="email" className="input" type="email" value={values.email} onChange={handleChange} placeholder="jane@example.com" />
        {errors.email && <small className="text-muted" style={{ color: 'var(--danger)' }}>{errors.email}</small>}
      </div>

      <div className="field">
        <label className="label" htmlFor="phone">Phone</label>
        <input id="phone" name="phone" className="input" value={values.phone} onChange={handleChange} placeholder="(555) 123-4567" />
        {errors.phone && <small className="text-muted" style={{ color: 'var(--danger)' }}>{errors.phone}</small>}
      </div>

      <div className="actions">
        <button className="btn primary" type="submit" disabled={submitting}>
          {submitting ? 'Saving…' : 'Save'}
        </button>
      </div>
    </form>
  )
}
