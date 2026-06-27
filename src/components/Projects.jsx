const projects = [
  {
    number: '01',
    icon: '🧮',
    title: 'GST Calculator',
    description:
      'A responsive GST Calculator built using React that calculates GST amount and total payable amount instantly. Clean UI with real-time calculations and a fully responsive layout.',
    tech: ['React', 'JavaScript', 'CSS', 'Vercel'],
    liveUrl: 'https://gst-calculator-ebon-delta.vercel.app/',
    githubUrl: 'https://github.com/Rohan766-negi/gst-calculator',
    hasLive: true,
    hasGithub: true,
  },
  {
    number: '02',
    icon: '🌤️',
    title: 'Weather App',
    description:
      'A responsive weather application built using React that fetches live weather data through a weather API and displays temperature, humidity, wind speed, and weather conditions.',
    tech: ['React', 'Weather API', 'JavaScript', 'CSS'],
    liveUrl: 'https://weather-app-jjeg.vercel.app/',
    githubUrl: '#',
    hasLive: true,
    hasGithub: false,
  },
]

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
    </svg>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="text-center mb-4">
          <span className="section-label">Projects</span>
        </div>
        <h2 className="section-title text-center">Things I've Built</h2>
        <p className="section-subtitle text-center" style={{ margin: '0 auto' }}>
          Real-world applications built with modern technologies, deployed and ready for use.
        </p>
        <div className="section-divider" style={{ margin: '2rem auto 0' }} />

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>
              <div className="project-card-header">
                <span className="project-number">{project.number}</span>
                <div className="project-icon">{project.icon}</div>
              </div>

              <div className="project-card-body">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map(t => (
                    <span className="project-tech-tag" key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-actions">
                  {project.hasLive ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                      id={`project-live-${project.number}`}
                    >
                      <ExternalLinkIcon />
                      Live Demo
                    </a>
                  ) : (
                    <button
                      className="btn btn-primary btn-sm"
                      id={`project-live-${project.number}`}
                      disabled
                      title="Coming soon"
                      style={{ opacity: 0.5, cursor: 'not-allowed' }}
                    >
                      <ExternalLinkIcon />
                      Live Demo
                    </button>
                  )}

                  {project.hasGithub ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                      id={`project-github-${project.number}`}
                    >
                      <GithubIcon />
                      GitHub
                    </a>
                  ) : (
                    <button
                      className="btn btn-secondary btn-sm"
                      id={`project-github-${project.number}`}
                      disabled
                      title="Coming soon"
                      style={{ opacity: 0.5, cursor: 'not-allowed' }}
                    >
                      <GithubIcon />
                      GitHub
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
