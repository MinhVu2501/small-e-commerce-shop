import { useParams } from 'react-router-dom'
import { products } from '../data/products.js'
import { useCart } from '../context/CartContext.jsx'

function ProductDetail() {
  const { id } = useParams()
  const product = products.find((p) => p.id === id)
  const { dispatch } = useCart()

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <p className="text-gray-600">Product not found.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="relative aspect-square overflow-hidden rounded">
        <img
          src={product.image}
          alt={product.title}
          width="800"
          height="800"
          onError={(e) => {
            e.currentTarget.src = '/placeholder.svg'
            e.currentTarget.onerror = null
          }}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <h1 className="text-3xl font-bold mt-6">{product.title}</h1>
      <p className="text-gray-600 mt-2">{product.description}</p>
      <div className="mt-6 flex items-center gap-3">
        <span className="text-xl font-semibold">${product.price.toFixed(2)}</span>
        <button
          className="inline-flex items-center rounded-md bg-gray-900 text-white px-4 py-2 hover:bg-gray-800 transition duration-150 hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400"
          onClick={() => dispatch({ type: 'add', productId: product.id })}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductDetail


