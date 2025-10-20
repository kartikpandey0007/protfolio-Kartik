import React from 'react'

const Achievements = () => {
  const items = [
    'Solved 550+ DSA problems across LeetCode, GFG & CodeStudio.',
    'Maintained a 1500+ rating on LeetCode and earned "Achiever" & "Specialist" badges.',
    'Participated and contributed to 3+ hackathons, focusing on improving backend performance and logic.',
    'Mentored 10+ students through the "Desh Ke Mentor initiative", providing academic and career guidance.',
    'Organized 3+ startup workshops for E-Cell DTU, attracting over 200 participants.',
    'Represented DTU in Cricket & Kabaddi, achieving 2 podium finishes.',
  ]

  return (
    <section id="achievements" className="py-10">
      <h2 className="text-2xl font-semibold mb-6">Achievements</h2>
      <div className="bg-white p-6 rounded-xl">
        <div className="grid md:grid-cols-2 gap-4 text-gray-700">
          {items.map((it) => (
            <div key={it} className="flex items-start gap-3">
              <div className="mt-1 text-indigo-600">•</div>
              <div>{it}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Achievements
