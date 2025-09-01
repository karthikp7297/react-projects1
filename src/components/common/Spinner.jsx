// Simple loading indicator. `overlay` prop shows full-screen overlay.
export default function Spinner({ overlay = false, text = 'Loading…' }) {
  const content = (
    <div style={{ display: 'grid', placeItems: 'center', padding: '1rem' }}>
      <div className="badge">{text}</div>
    </div>
  )

  if (overlay) {
    return <div className="loading-overlay">{content}</div>
  }
  return content
}
