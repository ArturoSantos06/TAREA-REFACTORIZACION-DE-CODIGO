import React from 'react'
import DashboardStats from './DashboardStats'
import ModalSection from './ModalSection'
import NotificationsSection from './NotificationsSection'
import OrdersSection from './OrdersSection'
import ProductsSection from './ProductsSection'
import ActionsSection from './ActionsSection'
import UsersSection from './UsersSection'

export default function MonsterDashboard() {
  const [users, setUsers] = React.useState([])
  const [products, setProducts] = React.useState([])
  const [orders, setOrders] = React.useState([])
  const [search, setSearch] = React.useState('')
  const [selectedUser, setSelectedUser] = React.useState(null)
  const [selectedProduct, setSelectedProduct] = React.useState(null)
  const [darkMode, setDarkMode] = React.useState(false)
  const [loading, setLoading] = React.useState(false)
  const [count, setCount] = React.useState(0)
  const [tab, setTab] = React.useState('users')
  const [message, setMessage] = React.useState('')
  const [filter, setFilter] = React.useState('all')
  const [price, setPrice] = React.useState(0)
  const [showModal, setShowModal] = React.useState(false)
  const [notifications, setNotifications] = React.useState([])
  const [windowWidth, setWindowWidth] = React.useState(window.innerWidth)
  const [online, setOnline] = React.useState(navigator.onLine)
  const [inputValue, setInputValue] = React.useState('')

  const fullName = `${search} User`
  const theme = darkMode ? 'dark' : 'light'

  React.useEffect(() => {
    setLoading(true)

    const timeoutId = window.setTimeout(() => {
      setUsers([
        { id: 1, name: 'Sergio', role: 'Admin' },
        { id: 2, name: 'Ana', role: 'Developer' },
        { id: 3, name: 'Luis', role: 'Designer' },
      ])

      setProducts([
        { id: 1, name: 'Laptop', price: 1000 },
        { id: 2, name: 'Mouse', price: 50 },
        { id: 3, name: 'Keyboard', price: 120 },
      ])

      setOrders([
        { id: 1, total: 300 },
        { id: 2, total: 900 },
      ])

      setLoading(false)
    }, 1000)

    return () => {
      window.clearTimeout(timeoutId)
    }
  }, [])

  React.useEffect(() => {
    function resize() {
      setWindowWidth(window.innerWidth)
    }

    window.addEventListener('resize', resize)

    return () => {
      window.removeEventListener('resize', resize)
    }
  }, [])

  React.useEffect(() => {
    function updateOnline() {
      setOnline(navigator.onLine)
    }

    window.addEventListener('online', updateOnline)
    window.addEventListener('offline', updateOnline)

    return () => {
      window.removeEventListener('online', updateOnline)
      window.removeEventListener('offline', updateOnline)
    }
  }, [])

  React.useEffect(() => {
    document.title = count
  }, [count])

  function handleDeleteUser(id) {
    const updated = users.filter((user) => user.id !== id)
    setUsers(updated)
  }

  function handleDeleteProduct(id) {
    const updated = products.filter((product) => product.id !== id)
    setProducts(updated)
  }

  function handleDeleteOrder(id) {
    const updated = orders.filter((order) => order.id !== id)
    setOrders(updated)
  }

  function addNotification(text) {
    setNotifications([
      ...notifications,
      {
        id: Date.now(),
        text,
      },
    ])
  }

  function handleSelectUser(user) {
    setSelectedUser(user)
    addNotification('User selected')
  }

  function handleSelectProduct(product) {
    setSelectedProduct(product)
    addNotification('Product selected')
  }

  function handleSaveModal() {
    addNotification(message)
    setShowModal(false)
  }

  const expensiveUsers = React.useMemo(() => {
    return users.map((user) => {
      let total = 0

      for (let i = 0; i < 100000; i++) {
        total += i
      }

      return {
        ...user,
        total,
      }
    })
  }, [users])

  const expensiveProducts = React.useMemo(() => {
    return products.map((product) => {
      let total = 0

      for (let i = 0; i < 100000; i++) {
        total += i
      }

      return {
        ...product,
        total,
      }
    })
  }, [products])

  return (
    <div
      style={{
        background: darkMode ? '#111' : '#fff',
        color: darkMode ? '#fff' : '#000',
        minHeight: '100vh',
        padding: '20px',
      }}
    >
      <h1>Monster Dashboard</h1>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setDarkMode(!darkMode)}>Toggle Theme</button>

        <button onClick={() => setCount(count + 1)}>Count {count}</button>

        <button onClick={() => setShowModal(!showModal)}>Toggle Modal</button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setTab('users')}>Users</button>

        <button onClick={() => setTab('products')}>Products</button>

        <button onClick={() => setTab('orders')}>Orders</button>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search"
        />

        <input
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Another input"
        />

        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
      </div>

      <div style={{ marginBottom: '20px' }}>
        <p>Window Width: {windowWidth}</p>
        <p>Online: {online ? 'Yes' : 'No'}</p>
        <p>Theme: {theme}</p>
        <p>Full Name: {fullName}</p>
      </div>

      {loading && <p>Loading...</p>}

      {tab === 'users' && (
        <UsersSection
          users={expensiveUsers}
          search={search}
          selectedUser={selectedUser}
          onSelectUser={handleSelectUser}
          onDeleteUser={handleDeleteUser}
        />
      )}

      {tab === 'products' && (
        <ProductsSection
          products={expensiveProducts}
          search={search}
          selectedProduct={selectedProduct}
          onSelectProduct={handleSelectProduct}
          onDeleteProduct={handleDeleteProduct}
        />
      )}

      {tab === 'orders' && (
        <OrdersSection orders={orders} onDeleteOrder={handleDeleteOrder} />
      )}

      <NotificationsSection notifications={notifications} />

      {showModal && (
        <ModalSection
          message={message}
          price={price}
          onMessageChange={setMessage}
          onPriceChange={setPrice}
          onSave={handleSaveModal}
          onCancel={() => setShowModal(false)}
        />
      )}

      <DashboardStats
        usersCount={users.length}
        productsCount={products.length}
        ordersCount={orders.length}
      />

      <ActionsSection
        title="Random Section 1"
        actions={["Action 1", "Action 2", "Action 3"]}
        onAction={addNotification}
      />

      <ActionsSection
        title="Random Section 2"
        actions={["Action 4", "Action 5", "Action 6"]}
        onAction={addNotification}
      />

      <ActionsSection
        title="Random Section 3"
        actions={["Action 7", "Action 8", "Action 9"]}
        onAction={addNotification}
      />

      <div style={{ marginTop: '40px' }}>
        <h2>Very Bad Practices</h2>

        <p>Este componente mezcla:</p>

        <ul>
          <li>UI</li>
          <li>Business logic</li>
          <li>Effects</li>
          <li>Data fetching</li>
          <li>Heavy calculations</li>
          <li>Repeated JSX</li>
          <li>Repeated handlers</li>
          <li>Global responsibilities</li>
        </ul>
      </div>

      <div style={{ marginTop: '40px' }}>
        <h2>Another Massive Section</h2>

        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
          <div
            key={item}
            style={{
              border: '1px solid #999',
              padding: '20px',
              marginBottom: '10px',
            }}
          >
            <h3>Card {item}</h3>

            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>

            <button onClick={() => addNotification(`Card ${item}`)}>
              Notify
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}