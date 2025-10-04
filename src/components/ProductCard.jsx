import { NavLink } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <div className="border rounded-lg overflow-hidden bg-white">
      <NavLink to={`/product/${product.id}`}>
        <div className="relative aspect-square">
          <img
            src={product.image}
            alt={product.title}
            loading="lazy"
            width="600"
            height="600"
            onError={(e) => {
              e.currentTarget.src = '/placeholder.svg'
              e.currentTarget.onerror = null
            }}
            className="absolute inset-0 h-full w-full object-cover"
          />
        </div>
      </NavLink>
      <div className="p-4">
        <NavLink to={`/product/${product.id}`} className="font-medium hover:underline">
          {product.title}
        </NavLink>
        <div className="mt-1 text-gray-700">${product.price.toFixed(2)}</div>
        <NavLink
          to={`/product/${product.id}`}
          className="mt-3 inline-block rounded bg-gray-900 text-white px-3 py-1.5 hover:bg-gray-800"
        >
          View
        </NavLink>
      </div>
    </div>
  )
}

export default ProductCard


