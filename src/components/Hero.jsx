export default function Hero() {
  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 70
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-bg-grid" />
      <div className="hero-bg-glow" />

      <div className="hero-content">
        {/* Left: Text */}
        <div className="hero-text">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            Open to Internships &amp; Full-Time Roles
          </div>

          <p className="hero-greeting">Hello, I'm</p>

          <h1 className="hero-name">
            Rohan <br />
            <span className="hero-name-accent">Singh Negi</span>
          </h1>

          <p className="hero-role">B.Tech Computer Science Student</p>

          <div className="hero-tagline-chips">
            <span className="chip">⚡ Aspiring Software Engineer</span>
            <span className="chip">🎨 Frontend Developer</span>
            <span className="chip">⚙️ Learning Backend</span>
            <span className="chip">🧩 DSA Enthusiast</span>
          </div>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => scrollTo('#projects')}>
              View Projects →
            </button>
            <button className="btn btn-secondary" onClick={() => scrollTo('#contact')}>
              Get in Touch
            </button>
            <a
              href="https://github.com/Rohan766-negi"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0 1 12 6.836c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z"/>
              </svg>
            </a>
            <a
              href="https://www.linkedin.com/in/rohan-singh-negi-234524341"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-icon"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <span className="stat-value">300<span>+</span></span>
              <span className="stat-label">LeetCode Problems</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">2<span>+</span></span>
              <span className="stat-label">Projects Deployed</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">3<span>+</span></span>
              <span className="stat-label">Coding Profiles</span>
            </div>
          </div>
        </div>

        {/* Right: Avatar */}
        <div className="hero-visual">
          <div className="hero-avatar-wrapper">
            <div className="hero-avatar-ring" />
            <div className="hero-avatar-bg" />
            <div className="hero-avatar">
              <img
                src="/profile.jpg"
                alt="Rohan Singh Negi"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center top',
                  borderRadius: '50%',
                  display: 'block',
                }}
              />
            </div>

            <div className="floating-badge floating-badge-1">
              <span className="floating-badge-icon">🏆</span>
              300+ LeetCode
            </div>
            <div className="floating-badge floating-badge-2">
              <span className="floating-badge-icon">⚛️</span>
              Frontend Developer
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
