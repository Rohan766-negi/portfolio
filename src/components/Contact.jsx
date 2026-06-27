import { useState } from 'react'

const contactLinks = [
  {
    icon: '📧',
    label: 'Email',
    value: 'negirohan544@gmail.com',
    href: 'mailto:negirohan544@gmail.com',
  },
  {
    icon: '🐱',
    label: 'GitHub',
    value: 'Rohan766-negi',
    href: 'https://github.com/Rohan766-negi',
  },
  {
    icon: '🔗',
    label: 'LinkedIn',
    value: 'rohan-singh-negi',
    href: 'https://www.linkedin.com/in/rohan-singh-negi-234524341',
  },
  {
    icon: '💻',
    label: 'LeetCode',
    value: 'Rohannegi__',
    href: 'https://leetcode.com/u/Rohannegi__',
  },
]

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate form submission — wire up to a backend / EmailJS / Formspree later
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
    }, 1000)
  }

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="text-center mb-4">
          <span className="section-label">Contact</span>
        </div>
        <h2 className="section-title text-center">Let's Connect</h2>
        <p className="section-subtitle text-center" style={{ margin: '0 auto' }}>
          Whether it's an internship, collaboration, or just a chat — my inbox is open!
        </p>
        <div className="section-divider" style={{ margin: '2rem auto 0' }} />

        <div className="contact-inner">
          {/* Left: Info */}
          <div>
            <h3 className="contact-info-title">Get in Touch</h3>
            <p className="contact-info-text">
              I'm actively looking for <strong>SWE internships</strong> and <strong>full-time opportunities</strong>.
              If you have a role that aligns with my skills, or just want to talk tech, don't hesitate to reach out!
            </p>

            <div className="contact-links">
              {contactLinks.map(link => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="contact-link"
                  id={`contact-${link.label.toLowerCase()}`}
                >
                  <div className="contact-link-icon">
                    <span>{link.icon}</span>
                  </div>
                  <div className="contact-link-info">
                    <span className="contact-link-label">{link.label}</span>
                    <span className="contact-link-value">{link.value}</span>
                  </div>
                  <span style={{ marginLeft: 'auto', color: 'var(--color-text-tertiary)', fontSize: '1.1rem' }}>↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="contact-form">
            <h3 className="form-title">Send a Message</h3>
            {submitted ? (
              <div className="form-success">
                <span>✅</span>
                <span>Thanks for your message! I'll get back to you soon.</span>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="form-input"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="form-input"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="form-input"
                    placeholder="Internship opportunity / Collaboration / etc."
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tell me more..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>
                <button
                  type="submit"
                  id="contact-submit"
                  className="btn btn-primary form-submit"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Message →'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
