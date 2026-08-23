import React from 'react';
import { User, Briefcase, FolderGit2, Cpu, Send } from 'lucide-react';

export default function Navbar({ activeSection, setActiveSection }) {
  const navItems = [
    { id: 'about', label: 'About', icon: <User size={16} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={16} /> },
    { id: 'projects', label: 'Projects', icon: <FolderGit2 size={16} /> },
    { id: 'skills', label: 'Skills', icon: <Cpu size={16} /> },
    { id: 'contact', label: 'Contact', icon: <Send size={16} /> },
  ];

  const handleNavClick = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="executive-navbar">
      <div className="nav-brand">
        Portfolio & Core Systems
      </div>
      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.id}>
            <button
              onClick={() => handleNavClick(item.id)}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}

            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                {item.icon}
                {item.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
