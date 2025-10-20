import React from 'react'

const projects = [
  {
    title: 'DevConnect - Developer Networking Platform',
    tech: 'Node.js, Express.js, MongoDB, AWS EC2, React, Redux, Socket.io',
    description: 'Built a developer networking platform with secure JWT authentication, user feeds, connections, and real-time chat using Socket.io, handling 1000+ concurrent users. Created 15+ REST APIs and optimized the database with indexing and pagination for 30% faster queries. Deployed on AWS EC2 with 99.9% uptime.',
    live: 'http://54.205.222.250/login',
    repo: 'https://github.com/kartikpandey0007/DevConnect-backend',
  },
  {
    title: 'NetFlixGPT - AI-powered Netflix assistant',
    tech: 'GPT & Gemini APIs, Firebase, TMDB APIs',
    description: 'Engineered an AI-powered movie recommendation assistant enabling users to search over 50,000 movies with personalized suggestions in under 2 seconds. Implemented secure user authentication with Firebase and integrated TMDB APIs, improving data accuracy by 95%.',
    live: '#',
    repo: 'https://github.com/kartikpandey0007/Netflix-GPT',
  },
  {
    title: "Let'sEat - React-Based Food Delivery App",
    tech: 'React.js, Parcel, Redux, Jest',
    description: "Created a responsive food delivery app with live Swiggy API integration and global cart state management via Redux. Developed 10+ reusable components and improved load performance by 35% using lazy loading and React Router. Achieved over 90% test coverage with Jest.",
    live: '#',
    repo: 'http://github.com/kartikpandey0007/LetsEat_React',
  },
]

const Projects = () => {
  return (
    <section id="projects" className="py-12">
      <h2 className="text-2xl font-semibold mb-6">Projects</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <article key={p.title} className="bg-white p-6 rounded-xl card-hover">
            <div className="flex items-start justify-between">
              <h3 className="font-medium text-lg">{p.title}</h3>
              <span className="text-xs text-gray-500">{p.tech.split(',').slice(0,2).join(', ')}...</span>
            </div>
            <p className="text-gray-700 mt-3 text-sm">{p.description}</p>
            <div className="mt-4 flex gap-3">
              <a href={p.live} className="text-indigo-600 text-sm font-medium">Live Site</a>
              <a href={p.repo} className="text-indigo-600 text-sm font-medium">GitHub Repo</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
