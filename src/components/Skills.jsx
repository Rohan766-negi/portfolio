const skillCategories = [
  {
    icon: '⌨️',
    name: 'Programming',
    skills: ['C++', 'JavaScript'],
  },
  {
    icon: '🎨',
    name: 'Frontend',
    skills: ['HTML', 'CSS', 'React'],
  },
  {
    icon: '⚙️',
    name: 'Backend',
    skills: ['Node.js'],
  },
  {
    icon: '🛠️',
    name: 'Tools & Platforms',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel'],
  },
  {
    icon: '🧩',
    name: 'Data Structures & Algorithms',
    skills: ['Arrays', 'Strings', 'Linked List', 'Stack', 'Queue', 'Binary Search Trees'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <div className="text-center mb-4">
          <span className="section-label">Technical Skills</span>
        </div>
        <h2 className="section-title text-center">My Tech Stack</h2>
        <p className="section-subtitle text-center" style={{ margin: '0 auto' }}>
          The technologies and tools I use to bring ideas to life.
        </p>
        <div className="section-divider" style={{ margin: '2rem auto 0' }} />

        <div className="skills-grid">
          {skillCategories.map((cat) => (
            <div className="skill-category" key={cat.name}>
              <div className="skill-category-header">
                <div className="skill-category-icon">{cat.icon}</div>
                <span className="skill-category-name">{cat.name}</span>
              </div>
              <div className="skill-tags">
                {cat.skills.map(skill => (
                  <span className="skill-tag" key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
