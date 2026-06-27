const achievements = [
  {
    icon: '🏆',
    value: '300',
    valueSuffix: '+',
    label: 'LeetCode Problems Solved',
    desc: 'Covered arrays, strings, trees, graphs, DP and more across Easy, Medium & Hard.',
  },
  {
    icon: '⚛️',
    value: '2',
    valueSuffix: '+',
    label: 'React Projects Deployed',
    desc: 'Built and deployed real-world web applications on Vercel with live traffic.',
  },
  {
    icon: '💡',
    value: 'MERN',
    valueSuffix: '',
    label: 'Stack in Progress',
    desc: 'Actively building full-stack skills with MongoDB, Express, React and Node.js.',
  },
]

export default function Achievements() {
  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <div className="text-center mb-4">
          <span className="section-label">Achievements</span>
        </div>
        <h2 className="section-title text-center">Milestones &amp; Wins</h2>
        <p className="section-subtitle text-center" style={{ margin: '0 auto' }}>
          A snapshot of what I've accomplished on my engineering journey so far.
        </p>
        <div className="section-divider" style={{ margin: '2rem auto 0' }} />

        <div className="achievements-grid">
          {achievements.map((a, i) => (
            <div className="achievement-card" key={i}>
              <div className="achievement-icon">{a.icon}</div>
              <div className="achievement-body">
                <div className="achievement-value">
                  {a.value}<span>{a.valueSuffix}</span>
                </div>
                <div className="achievement-label">{a.label}</div>
                <div className="achievement-desc">{a.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
