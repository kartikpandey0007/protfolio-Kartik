import React from 'react'

const Hero = () => {
  return (
    <section id="about" className="py-12">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold">Kartik Pandey</h1>
          <p className="mt-4 text-lg text-gray-700">Software Engineering student at Delhi Technological University (DTU). Passionate about building scalable web applications and solving complex problems.</p>

          <div className="mt-6 space-y-2">
            <div><strong>Email:</strong> <a href="mailto:kartikkpandey321@gmail.com" className="text-blue-600">kartikkpandey321@gmail.com</a></div>
            <div><strong>Phone:</strong> <a href="tel:+919026191409" className="text-blue-600">+91 9026191409</a></div>
            <div className="flex gap-4 mt-2">
              <a href="https://github.com/kartikpandey0007" aria-label="GitHub" className="text-gray-700 hover:text-black">GitHub</a>
              <a href="https://linktr.ee/cancodekartik" aria-label="LeetCode" className="text-gray-700 hover:text-black">LeetCode</a>
              <a href="https://www.linkedin.com/in/kartik-pandey-47b5aa238/" aria-label="LinkedIn" className="text-gray-700 hover:text-black">LinkedIn</a>
            </div>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="w-64 h-64 bg-gradient-to-br from-blue-300 to-indigo-400 rounded-xl shadow-lg flex items-center justify-center text-white">Profile</div>
        </div>
      </div>
    </section>
  )
}

export default Hero
