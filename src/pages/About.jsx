function About() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold">About Me</h1>
      <p className="text-gray-700 mt-4">
        I handcraft small-batch candles and home decor using natural materials.
        Each piece is made with care in my home studio.
      </p>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="aspect-video rounded bg-gray-100" />
        <div className="aspect-video rounded bg-gray-100" />
      </div>
    </div>
  )
}

export default About


