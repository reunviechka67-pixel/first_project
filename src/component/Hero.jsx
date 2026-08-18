import React from 'react'

function Hero() {
  return (
  <div className="w-full  bg-gradient-to-r from-blue-100 to-blue-300 flex items-center justify-between px-16 py-20 mt-18 rounded-4">

  {/* Left Content */}
    <div className="w-1/2 space-y-6">

      <h1 className="text-5xl font-bold text-gray-800 leading-tight">
        Welcome To Our Website
      </h1>

      <p className="text-lg text-gray-600">
        Discover amazing products with the best quality.
        We provide fast service and great experience for our customers.
      </p>

          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
              Shop Now
            </button>

            <button className="border border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-600 hover:text-white transition">
              Learn More
            </button>
          </div>

    </div>


  {/* Right Image */}
  <div className="w-1/2 flex justify-center">

    <img
      className="
        w-[450px]
        h-[450px]
        object-cover
        rounded-3xl
        shadow-2xl
        hover:scale-105
        transition
        duration-300
      "
      src="https://i.pinimg.com/736x/0b/2b/06/0b2b064b3e6e083ebbcc31de1b77ead6.jpg"
      alt="hero"
    />

  </div>

</div>
  )
}

export default Hero
