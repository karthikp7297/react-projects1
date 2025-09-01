// Error card. If message is falsy, render nothing.
export default function ErrorMessage({ message }) {
  if (!message) return null
  return (
    <div className="card" style={{ borderColor: 'var(--danger)', marginBottom: '.75rem' }}>
      <strong style={{ color: 'var(--danger)' }}>Error:</strong>&nbsp;
      <span className="text-muted">{message}</span>
    </div>
  )
}
