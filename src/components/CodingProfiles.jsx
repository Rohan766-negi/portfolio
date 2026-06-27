const profiles = [
  {
    icon: '💻',
    platform: 'LeetCode',
    handle: '@Rohannegi__',
    url: 'https://leetcode.com/u/Rohannegi__',
    bg: '#FFF7ED',
    color: '#EA580C',
  },
  {
    icon: '🐱',
    platform: 'GitHub',
    handle: '@Rohan766-negi',
    url: 'https://github.com/Rohan766-negi',
    bg: '#F8FAFC',
    color: '#0f172a',
  },
  {
    icon: '🔗',
    platform: 'LinkedIn',
    handle: 'rohan-singh-negi',
    url: 'https://www.linkedin.com/in/rohan-singh-negi-234524341',
    bg: '#EFF6FF',
    color: '#2563EB',
  },
]

export default function CodingProfiles() {
  return (
    <section id="profiles" className="profiles">
      <div className="container">
        <div className="text-center mb-4">
          <span className="section-label">Coding Profiles</span>
        </div>
        <h2 className="section-title text-center">Find Me Online</h2>
        <p className="section-subtitle text-center" style={{ margin: '0 auto' }}>
          Follow my progress and connect with me across platforms.
        </p>
        <div className="section-divider" style={{ margin: '2rem auto 0' }} />

        <div className="profiles-grid">
          {profiles.map((profile) => (
            <a
              key={profile.platform}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="profile-card"
              id={`profile-${profile.platform.toLowerCase()}`}
            >
              <div
                className="profile-icon"
                style={{ background: profile.bg }}
              >
                {profile.icon}
              </div>
              <div className="profile-info">
                <div className="profile-platform">{profile.platform}</div>
                <div className="profile-handle">{profile.handle}</div>
              </div>
              <span className="profile-arrow">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
