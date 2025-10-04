import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <header className="border-b bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <NavLink to="/" className="text-xl font-semibold tracking-tight">
          Handmade Shop
        </NavLink>
        <nav className="flex items-center gap-6 text-sm">
          <NavLink
            to="/shop"
            className={({ isActive }) => `hover:underline ${isActive ? 'font-medium' : ''}`}
          >
            Shop
          </NavLink>
          <NavLink
            to="/about"
            className={({ isActive }) => `hover:underline ${isActive ? 'font-medium' : ''}`}
          >
            About
          </NavLink>
          <NavLink
            to="/contact"
            className={({ isActive }) => `hover:underline ${isActive ? 'font-medium' : ''}`}
          >
            Contact
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => `hover:underline ${isActive ? 'font-medium' : ''}`}
          >
            Cart
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar


