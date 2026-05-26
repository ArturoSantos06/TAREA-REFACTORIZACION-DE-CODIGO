export default function OrdersSection({ orders, onDeleteOrder }) {
    
  return (
    <div>
      <h2>Orders</h2>

      {orders.map((order) => (
        <div
          key={order.id}
          style={{
            border: '1px solid orange',
            padding: '10px',
            marginBottom: '10px',
          }}
        >
          <h3>Order #{order.id}</h3>
          <p>Total: ${order.total}</p>

          <button
            onClick={() => {
              onDeleteOrder(order.id)
            }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}