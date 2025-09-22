import Image from 'next/image'

const Home = () => {
  return (
    <div className="text-center">
      <Image
        src="/profile.jpg"
        alt="Profile"
        width={150}
        height={150}
        className="rounded-full mx-auto"
      />
      <h1 className="text-4xl font-bold mt-4">Hi, I'm Ali</h1>
      <p className="text-xl text-gray-600">Frontend Developer</p>

      <section className="mt-10">
        <h2 className="text-2xl font-semibold mb-4">Skills</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <span className="bg-blue-100 p-2 rounded">HTML</span>
          <span className="bg-green-100 p-2 rounded">CSS</span>
          <span className="bg-yellow-100 p-2 rounded">JavaScript</span>
          <span className="bg-purple-100 p-2 rounded">React</span>
        </div>
      </section>
    </div>
  )
}

export default Home
