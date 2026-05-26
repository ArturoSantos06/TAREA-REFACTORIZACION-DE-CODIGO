export default function DashboardStats({ usersCount, productsCount, ordersCount }) {
  return (
    <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
      <div
        style={{
          border: '1px solid gray',
          padding: '20px',
          width: '200px',
        }}
      >
        <h3>Total Users</h3>
        <p>{usersCount}</p>
      </div>

      <div
        style={{
          border: '1px solid gray',
          padding: '20px',
          width: '200px',
        }}
      >
        <h3>Total Products</h3>
        <p>{productsCount}</p>
      </div>

      <div
        style={{
          border: '1px solid gray',
          padding: '20px',
          width: '200px',
        }}
      >
        <h3>Total Orders</h3>
        <p>{ordersCount}</p>
      </div>
    </div>
  )
}