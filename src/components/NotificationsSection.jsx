export default function NotificationsSection({ notifications }) {
  return (
    <div style={{ marginTop: '40px' }}>
      <h2>Notifications</h2>

      {notifications.map((notification) => (
        <div
          key={notification.id}
          style={{
            background: '#222',
            color: '#fff',
            padding: '10px',
            marginBottom: '10px',
          }}
        >
          {notification.text}
        </div>
      ))}
    </div>
  )
}