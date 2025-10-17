import React from 'react'

const Navbar = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="text-xl font-semibold">Kartik Pandey</div>
        <nav>
          <ul className="flex gap-6 text-sm text-gray-700">
            <li><a href="#about" className="hover:text-blue-600">About</a></li>
            <li><a href="#experience" className="hover:text-blue-600">Experience</a></li>
            <li><a href="#projects" className="hover:text-blue-600">Projects</a></li>
            <li><a href="#skills" className="hover:text-blue-600">Skills</a></li>
            <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
