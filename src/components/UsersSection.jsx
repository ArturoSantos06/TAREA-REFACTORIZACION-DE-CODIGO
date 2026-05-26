export default function UsersSection({
  users,
  search,
  selectedUser,
  onSelectUser,
  onDeleteUser,
}) {

  return (
    <div>
      <h2>Users</h2>

      {users
        .filter((user) => user.name.toLowerCase().includes(search.toLowerCase()))
        .map((user) => (
          <div
            key={user.id}
            style={{
              border: '1px solid gray',
              padding: '10px',
              marginBottom: '10px',
            }}
          >
            <h3>{user.name}</h3>
            <p>{user.role}</p>
            <p>{user.total}</p>

            <button
              onClick={() => {
                onSelectUser(user)
              }}
            >
              Select
            </button>

            <button
              onClick={() => {
                onDeleteUser(user.id)
              }}
            >
              Delete
            </button>
          </div>
        ))}

      {selectedUser && (
        <div
          style={{
            border: '2px solid blue',
            padding: '20px',
            marginTop: '20px',
          }}
        >
          <h3>Selected User</h3>
          <p>{selectedUser.name}</p>
          <p>{selectedUser.role}</p>
        </div>
      )}
    </div>
  )
}