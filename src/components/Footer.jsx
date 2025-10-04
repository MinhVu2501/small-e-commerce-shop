function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-6xl px-4 py-6 text-sm text-gray-600 flex items-center justify-between">
        <p>© {new Date().getFullYear()} Handmade Shop</p>
        <p className="opacity-80">Made with React + TailwindCSS</p>
      </div>
    </footer>
  )
}

export default Footer


