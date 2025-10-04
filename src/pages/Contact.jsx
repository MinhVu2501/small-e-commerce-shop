import { useState } from 'react'

function Contact() {
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setSent(true)
  }

  if (sent) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-bold">Thanks for reaching out!</h1>
        <p className="text-gray-600 mt-2">I'll get back to you shortly.</p>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">Contact</h1>
      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-4">
        <input required className="border rounded px-3 py-2" placeholder="Your name" />
        <input required className="border rounded px-3 py-2" placeholder="Email" type="email" />
        <textarea required className="border rounded px-3 py-2" rows="5" placeholder="Your message" />
        <div className="flex items-center gap-4 text-sm text-gray-600">
          <a className="underline" href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
          <a className="underline" href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a>
        </div>
        <button className="rounded bg-gray-900 text-white px-5 py-2 hover:bg-gray-800">Send</button>
      </form>
    </div>
  )
}

export default Contact


