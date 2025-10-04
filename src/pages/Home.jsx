import { NavLink } from 'react-router-dom'
import { products, featuredProductIds } from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'

function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <section className="text-center py-10">
        <h1 className="text-4xl font-bold tracking-tight">Handmade Candles & Decor</h1>
        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Small-batch, hand-poured candles and cozy home accents. Crafted with love.
        </p>
        <div className="mt-6">
          <NavLink to="/shop" className="inline-block rounded bg-gray-900 text-white px-5 py-2 hover:bg-gray-800">
            Shop Now
          </NavLink>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Featured products</h2>
        <p className="text-sm text-gray-500">Three handpicked items to get started</p>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products
            .filter((p) => featuredProductIds.includes(p.id))
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
    </div>
  )
}

export default Home


