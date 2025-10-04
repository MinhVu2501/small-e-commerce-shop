import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

function Checkout() {
  const [submitted, setSubmitted] = useState(false)
  const { state, dispatch } = useCart()

  function handleSubmit(e) {
    e.preventDefault()
    setSubmitted(true)
    dispatch({ type: 'clear' })
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold">Order placed!</h1>
        <p className="text-gray-600 mt-2">This is a simulated checkout. We will contact you soon.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">Checkout</h1>
      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4">
        <input required className="border rounded px-3 py-2" placeholder="Full name" />
        <input required className="border rounded px-3 py-2" placeholder="Email" type="email" />
        <input required className="border rounded px-3 py-2" placeholder="Address" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input required className="border rounded px-3 py-2" placeholder="City" />
          <input required className="border rounded px-3 py-2" placeholder="Postal code" />
        </div>
        <button className="rounded bg-gray-900 text-white px-5 py-2 hover:bg-gray-800">Place order</button>
      </form>
    </div>
  )
}

export default Checkout


