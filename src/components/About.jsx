export default function About() {
  const highlights = [
    {
      icon: '🧩',
      title: 'DSA & Problem Solving',
      desc: 'Solved 300+ LeetCode problems across arrays, graphs, DP & more',
    },
    {
      icon: '⚛️',
      title: 'Frontend → Backend Journey',
      desc: 'Built React apps; currently learning Node.js & backend development',
    },
    {
      icon: '🎓',
      title: 'B.Tech Computer Science',
      desc: 'Actively preparing for SWE internships and full-time roles',
    },
    {
      icon: '🚀',
      title: 'Quick Learner',
      desc: 'Always exploring new technologies and engineering best practices',
    },
  ]

  return (
    <section id="about" className="about">
      <div className="container">
        <div className="about-inner">
          {/* Left column */}
          <div>
            <span className="section-label">About Me</span>
            <h2 className="section-title">Passionate about<br />Code &amp; Problem Solving</h2>
            <div className="section-divider" />
            <div className="about-text">
              <p>
                I'm a <strong>B.Tech Computer Science student</strong> passionate about Data Structures &amp; Algorithms
                and Web Development. I have solved <strong>300+ LeetCode problems</strong> and enjoy
                building real-world applications with React.
              </p>
              <p>
                I've built a strong foundation in <strong>Frontend Development</strong> using HTML, CSS and React,
                and I'm currently learning <strong>Backend Development</strong> with Node.js as part of my
                MERN stack journey. Actively preparing for Software Engineering internships and full-time roles.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <a
                href="mailto:negirohan544@gmail.com"
                className="btn btn-primary"
              >
                Say Hello 👋
              </a>
              <a
                href="https://leetcode.com/u/Rohannegi__"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                View LeetCode Profile
              </a>
            </div>
          </div>

          {/* Right column: highlights */}
          <div className="about-highlights">
            {highlights.map((h, i) => (
              <div className="about-highlight" key={i}>
                <div className="about-highlight-icon">{h.icon}</div>
                <div className="about-highlight-text">
                  <span className="about-highlight-title">{h.title}</span>
                  <span className="about-highlight-desc">{h.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
