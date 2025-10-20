import React from 'react'

const Skills = () => {
  const categories = [
    {
      title: 'Languages',
      items: ['C/C++', 'JavaScript (ES6+)', 'HTML', 'CSS'],
    },
    {
      title: 'Frameworks & Libraries',
      items: ['Node.js', 'React.js', 'Parcel', 'Redux', 'TailwindCSS', 'Express', 'Mongoose', 'Jest', 'React Testing Library'],
    },
    {
      title: 'Databases & Tools',
      items: ['Git', 'GitHub', 'VS Code', 'Postman', 'AWS (EC2)', 'MongoDB'],
    },
    {
      title: 'Core Concepts',
      items: ['OOP', 'Data Structures', 'Operating Systems', 'SDLC', 'DBMS', 'Computer Networks'],
    },
    {
      title: 'Development Practices',
      items: ['Agile', 'Test-Driven Development (TDD)', 'Version Control'],
    },
  ]

  return (
    <section id="skills" className="py-10">
      <h2 className="text-2xl font-semibold mb-6">Skills</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {categories.map((c) => (
          <div key={c.title} className="bg-white p-5 rounded-xl">
            <h4 className="font-medium mb-3">{c.title}</h4>
            <ul className="flex flex-wrap gap-2">
              {c.items.map((s) => (
                <li key={s} className="text-sm bg-gray-50 border border-gray-100 px-3 py-1 rounded-full">{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
