import React from 'react'

const Contact = () => {
  return (
    <section id="contact" className="py-10">
      <h2 className="text-2xl font-semibold mb-4">Contact</h2>
      <div className="bg-white p-6 rounded-lg shadow">
        <p className="text-gray-700">Feel free to reach out via email or phone. I'm open to internships and collaborations.</p>

        <div className="mt-4 space-y-2">
          <div><strong>Email:</strong> <a href="mailto:kartikkpandey321@gmail.com" className="text-blue-600">kartikkpandey321@gmail.com</a></div>
          <div><strong>Phone:</strong> <a href="tel:+919026191409" className="text-blue-600">+91 9026191409</a></div>
          <div className="flex gap-4 mt-2">
            <a href="https://github.com/kartikpandey0007" className="text-blue-600">GitHub</a>
            <a href="https://linktr.ee/cancodekartik" className="text-blue-600">LeetCode</a>
            <a href="https://www.linkedin.com/in/kartik-pandey-47b5aa238/" className="text-blue-600">LinkedIn</a>
          </div> 
        </div>
      </div>
    </section>
  )
}

export default Contact
