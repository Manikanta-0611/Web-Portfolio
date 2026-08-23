import React from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin, 
  GraduationCap, 
  Award, 
  Download, 
  Code2, 
  Globe 
} from 'lucide-react';

export default function Sidebar() {
  const contactInfo = [
    { icon: <Mail size={16} />, label: 'Email', value: 'bmanikanta@example.com', href: 'mailto:bmanikanta@example.com' },
    { icon: <Phone size={16} />, label: 'Phone', value: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: <MapPin size={16} />, label: 'Location', value: 'Gangavathi, Karnataka, India' },
    { icon: <Github size={16} />, label: 'GitHub', value: 'github.com/bmanikanta', href: 'https://github.com' },
    { icon: <Linkedin size={16} />, label: 'LinkedIn', value: 'linkedin.com/in/bmanikanta', href: 'https://linkedin.com' }
  ];

  const quickSkills = [
    'React.js', 'Node.js', 'Express.js', 'Supabase', 
    'PostgreSQL', 'TypeScript', 'Python', 'PyTorch', 
    'Docker', 'AWS', 'LiDAR 3D', 'Redis'
  ];

  const education = [
    {
      degree: 'BCA - Bachelor of Computer Applications',
      institution: 'Degree College, Gangavathi',
      year: 'Graduated with Distinction',
      honors: 'First Class Honors'
    }
  ];

  return (
    <aside className="sidebar-col">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar-wrapper">
          <img 
            src="/assets/profile.jpg" 
            alt="B MANIKANTA Profile Avatar" 
            className="profile-avatar"
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = 'https://ui-avatars.com/api/?name=B+MANIKANTA&background=1e40af&color=fff&size=200';
            }}
          />
        </div>
        <h1 className="profile-name">B MANIKANTA</h1>
        <p className="profile-title">Full-Stack & Systems Engineer</p>
      </div>

      {/* Contact Details */}
      <div className="sidebar-section">
        <h3 className="sidebar-heading">
          <Globe size={16} /> Contact Details
        </h3>
        <ul className="contact-list">
          {contactInfo.map((item, idx) => (
            <li key={idx} className="contact-item">
              {item.icon}
              {item.href ? (
                <a href={item.href} target="_blank" rel="noopener noreferrer">
                  {item.value}
                </a>
              ) : (
                <span>{item.value}</span>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Core Technical Focus */}
      <div className="sidebar-section">
        <h3 className="sidebar-heading">
          <Code2 size={16} /> Core Technical Stack
        </h3>
        <div className="sidebar-skills-grid">
          {quickSkills.map((skill, idx) => (
            <span key={idx} className="skill-pill-dark">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="sidebar-section">
        <h3 className="sidebar-heading">
          <GraduationCap size={16} /> Education
        </h3>
        {education.map((edu, idx) => (
          <div key={idx} className="education-card">
            <h4 className="education-degree">{edu.degree}</h4>
            <p className="education-institution">{edu.institution}</p>
            <span className="education-year">{edu.year}</span>
            <p style={{ fontSize: '0.8rem', color: '#94a3b8', marginTop: '0.2rem' }}>
              <Award size={12} style={{ display: 'inline', marginRight: '4px' }} />
              {edu.honors}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Resume Download Action */}
      <div style={{ marginTop: 'auto', paddingTop: '1rem' }}>
        <a 
          href="/resume.pdf" 
          download="B_MANIKANTA_Resume.pdf"
          className="btn-primary" 
          style={{ width: '100%', justifyContent: 'center' }}
        >
          <Download size={18} /> Download CV (PDF)
        </a>
      </div>
    </aside>
  );
}
