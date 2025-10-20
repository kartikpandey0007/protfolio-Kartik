import React from 'react'

const Hero = () => {
  return (
    <section id="about" className="py-16">
      <div className="bg-gradient-to-r from-indigo-50 to-white p-8 rounded-2xl shadow-sm">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Kartik Pandey</h1>
            <p className="mt-4 text-lg text-gray-600">Software Engineering student at Delhi Technological University (DTU). Passionate about building scalable web applications and solving complex problems.</p>

            <div className="mt-6 flex flex-wrap gap-3 items-center">
              <a href="#projects" className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:brightness-105">View Projects</a>
              <a href="#contact" className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50">Contact Me</a>
            </div>

            <div className="mt-6 space-y-2 text-gray-700">
              <div><strong>Email:</strong> <a href="mailto:kartikkpandey321@gmail.com" className="text-indigo-600">kartikkpandey321@gmail.com</a></div>
              <div><strong>Phone:</strong> <a href="tel:+919026191409" className="text-indigo-600">+91 9026191409</a></div>
              <div className="flex gap-4 mt-2 text-sm">
                <a href="#" className="text-gray-700 hover:text-indigo-600">GitHub</a>
                <a href="#" className="text-gray-700 hover:text-indigo-600">LeetCode</a>
                <a href="#" className="text-gray-700 hover:text-indigo-600">LinkedIn</a>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-56 h-56 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-400 shadow-lg flex items-center justify-center text-white text-xl font-semibold">KP</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
