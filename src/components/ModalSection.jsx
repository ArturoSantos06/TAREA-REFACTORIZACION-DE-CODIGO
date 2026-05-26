export default function ModalSection({
  message,
  price,
  onMessageChange,
  onPriceChange,
  onSave,
  onCancel,
}) {

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          background: '#fff',
          padding: '30px',
          width: '400px',
        }}
      >
        <h2>Modal</h2>

        <input
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          placeholder="Message"
        />

        <input
          type="number"
          value={price}
          onChange={(e) => onPriceChange(e.target.value)}
          placeholder="Price"
        />

        <div style={{ marginTop: '20px' }}>
          <button
            onClick={() => {
              onSave()
            }}
          >
            Save
          </button>

          <button onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  )
}