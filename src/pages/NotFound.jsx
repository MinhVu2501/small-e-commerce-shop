import { NavLink } from 'react-router-dom'

function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 text-center">
      <h1 className="text-3xl font-bold">Page Not Found</h1>
      <p className="text-gray-600 mt-2">The page you are looking for does not exist.</p>
      <NavLink to="/" className="inline-block mt-6 rounded bg-gray-900 text-white px-5 py-2 hover:bg-gray-800">Go Home</NavLink>
    </div>
  )
}

export default NotFound


