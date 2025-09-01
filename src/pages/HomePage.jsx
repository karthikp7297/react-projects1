import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useUsersContext } from '../context/UserContext'
import Spinner from '../components/common/Spinner'
import ErrorMessage from '../components/common/ErrorMessage'
import UserList from '../components/users/UserList'

export default function HomePage() {
  const { users, loading, error, removeUser } = useUsersContext()
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    if (!query) return users
    const q = query.toLowerCase()
    return users.filter(u =>
      (u.name || '').toLowerCase().includes(q) ||
      (u.email || '').toLowerCase().includes(q)
    )
  }, [users, query])

  return (
    <>
      <div className="header-row">
        <div className="header-left">
          <h1 className="title">User Management</h1>
          <div className="small-muted">Manage users from JSONPlaceholder</div>
        </div>

        <div className="header-right">
          <input
            className="input search-input"
            placeholder="Search name or email…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <Link to="/add" className="btn primary">+ Add User</Link>
        </div>
      </div>

      <ErrorMessage message={error} />
      {loading
        ? <Spinner overlay={false} text="Fetching users…" />
        : <UserList users={filtered} onDelete={removeUser} />}
    </>
  )
}
