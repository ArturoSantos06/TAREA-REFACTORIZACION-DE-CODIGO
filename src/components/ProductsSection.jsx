export default function ProductsSection({
  products,
  search,
  selectedProduct,
  onSelectProduct,
  onDeleteProduct,
}) {

  return (
    <div>
      <h2>Products</h2>

      {products
        .filter((product) =>
          product.name.toLowerCase().includes(search.toLowerCase())
        )
        .map((product) => (
          <div
            key={product.id}
            style={{
              border: '1px solid green',
              padding: '10px',
              marginBottom: '10px',
            }}
          >
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <p>{product.total}</p>

            <button
              onClick={() => {
                onSelectProduct(product)
              }}
            >
              Select
            </button>

            <button
              onClick={() => {
                onDeleteProduct(product.id)
              }}
            >
              Delete
            </button>
          </div>
        ))}

      {selectedProduct && (
        <div
          style={{
            border: '2px solid red',
            padding: '20px',
            marginTop: '20px',
          }}
        >
          <h3>Selected Product</h3>
          <p>{selectedProduct.name}</p>
          <p>${selectedProduct.price}</p>
        </div>
      )}
    </div>
  )
}