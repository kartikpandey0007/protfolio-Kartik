import React from 'react'

const Contact = () => {
  return (
    <section id="contact" className="py-10">
      <h2 className="text-2xl font-semibold mb-6">Contact</h2>
      <div className="bg-white p-6 rounded-xl shadow-sm">
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-700">Feel free to reach out via email or phone. I'm open to internships and collaborations.</p>

            <div className="mt-4 space-y-2 text-gray-700">
              <div><strong>Email:</strong> <a href="mailto:kartikkpandey321@gmail.com" className="text-indigo-600">kartikkpandey321@gmail.com</a></div>
              <div><strong>Phone:</strong> <a href="tel:+919026191409" className="text-indigo-600">+91 9026191409</a></div>
              <div className="flex gap-4 mt-4">
                <a href="https://github.com/kartikpandey0007" className="text-indigo-600 font-medium">GitHub</a>
                <a href="https://linktr.ee/cancodekartik" className="text-indigo-600 font-medium">LeetCode</a>
                <a href="https://www.linkedin.com/in/kartik-pandey-47b5aa238/" className="text-indigo-600 font-medium">LinkedIn</a>
              </div>
            </div>
          </div>

          <form className="space-y-3">
            <input className="w-full border border-gray-200 rounded px-3 py-2" placeholder="Your name" />
            <input className="w-full border border-gray-200 rounded px-3 py-2" placeholder="Your email" />
            <textarea className="w-full border border-gray-200 rounded px-3 py-2" placeholder="Message" rows={4}></textarea>
            <div>
              <button type="button" className="px-4 py-2 bg-indigo-600 text-white rounded">Send Message</button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}

export default Contact
