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
      <h2 className="text-2xl font-semibold mb-4">Achievements</h2>
      <div className="bg-white p-6 rounded-lg shadow">
        <ul className="list-disc list-inside space-y-2 text-gray-700">
          {items.map((it) => (
            <li key={it}>{it}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Achievements
