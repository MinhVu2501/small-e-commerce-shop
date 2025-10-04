import { NavLink } from 'react-router-dom'
import { useCart } from '../context/CartContext.jsx'
import { products } from '../data/products.js'

function Cart() {
  const { state, dispatch } = useCart()
  const entries = Object.entries(state.items)
  const items = entries.map(([productId, quantity]) => {
    const product = products.find((p) => p.id === productId)
    return { product, quantity }
  }).filter((x) => x.product)

  const total = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0)

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-bold">Your Cart</h1>
      <div className="mt-6 border rounded divide-y">
        {items.length === 0 && (
          <div className="p-4 text-gray-500">Cart is empty.</div>
        )}
        {items.map(({ product, quantity }) => (
          <div key={product.id} className="p-4 flex items-center gap-4">
            <img src={product.image} alt={product.title} className="h-16 w-16 object-cover rounded" />
            <div className="flex-1">
              <div className="font-medium">{product.title}</div>
              <div className="text-sm text-gray-600">${product.price.toFixed(2)}</div>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-2 py-1 border rounded" onClick={() => dispatch({ type: 'decrement', productId: product.id })}>-</button>
              <span className="w-6 text-center">{quantity}</span>
              <button className="px-2 py-1 border rounded" onClick={() => dispatch({ type: 'add', productId: product.id })}>+</button>
            </div>
            <button className="ml-4 text-red-600 hover:underline" onClick={() => dispatch({ type: 'remove', productId: product.id })}>Remove</button>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <div className="text-lg">Total: <span className="font-semibold">${total.toFixed(2)}</span></div>
        <NavLink to="/checkout" className={`rounded px-5 py-2 ${items.length === 0 ? 'bg-gray-300 text-gray-600 cursor-not-allowed' : 'bg-gray-900 text-white hover:bg-gray-800'}`}>
          Checkout
        </NavLink>
      </div>
    </div>
  )
}

export default Cart


