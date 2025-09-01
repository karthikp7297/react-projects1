import { useNavigate } from 'react-router-dom'

/**
 * Row for a single user inside a table.
 * onDelete: function(userId) provided by parent
 */
export default function UserItem({ user, onDelete }) {
  const navigate = useNavigate()  // <-- this is crucial

  return (
    <tr>
      <td className="col-name">{user.name}</td>
      <td className="hide-sm col-email">{user.email}</td>
      <td className="hide-sm col-phone">{user.phone}</td>
      <td className="col-actions">
        <div className="actions">
          <button
            type="button"
            className="btn link-btn"
            onClick={() => navigate(`/edit/${user.id}`)}
          >
            Edit
          </button>
          <button
            className="btn danger"
            onClick={() => {
              if (window.confirm(`Delete ${user.name}?`)) onDelete(user.id)
            }}
            aria-label={`Delete ${user.name}`}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  )
}
