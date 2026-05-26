export default function ActionsSection({ title, actions, onAction }) {
  return (
    <div style={{ marginTop: '40px' }}>
      <h2>{title}</h2>

      <div style={{ display: 'flex', gap: '10px' }}>
        {actions.map((action) => (
          <button key={action} onClick={() => onAction(action)}>
            {action}
          </button>
        ))}
      </div>
    </div>
  )
}