import UserItem from './UserItem'

/**
 * Displays a table of users. Users is an array.
 */
export default function UserList({ users, onDelete }) {
  if (!users?.length) {
    return <div className="card">No users found.</div>
  }

  return (
    <div className="card">
      <div className="header-row">
        <h2 className="title">Users <span className="badge">{users.length}</span></h2>
      </div>

      <div style={{ overflowX: 'auto' }}>
        <table className="list" aria-label="Users table">
          <thead>
            <tr>
              <th>Name</th>
              <th className="hide-sm">Email</th>
              <th className="hide-sm">Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <UserItem key={u.id} user={u} onDelete={onDelete} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
