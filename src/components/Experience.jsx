import React from 'react'

const Experience = () => {
  return (
    <section id="experience" className="py-10">
      <h2 className="text-2xl font-semibold mb-6">Experience</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl card-hover">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-medium">Krayadotshop Private Limited</h3>
              <p className="text-sm text-gray-600">Software Developer Intern • June 2025 - July 2025</p>
            </div>
            <div className="text-xs bg-indigo-50 text-indigo-600 px-2 py-1 rounded">Internship</div>
          </div>

          <ul className="mt-4 list-disc list-inside space-y-2 text-gray-700">
            <li>Architected and built the core user management module for Kraya, a novel video-first e-commerce platform, improving system scalability by 25% using Node.js, Express.js, and MongoDB in an MVC structure.</li>
            <li>Engineered a JWT-based authentication system that handled multiple secure logins daily, ensuring 99.9% uptime and seamless token refresh flow.</li>
            <li>Implemented avatar upload functionality via Multer and Cloudinary, reducing image upload latency by 40% and enabling persistent cloud storage for all users.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Experience
