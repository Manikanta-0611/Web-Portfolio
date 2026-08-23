import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Summary from './components/Summary';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import ContactForm from './components/ContactForm';

function MainLayout() {
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['about', 'experience', 'projects', 'skills', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="executive-layout">
      {/* 30% Left Column Sidebar */}
      <Sidebar />

      {/* 70% Right Column Main Content */}
      <main className="main-col">
        <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
        <Summary />
        <Experience />
        <Projects />
        <Skills />
        <ContactForm />
        
        <footer style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid var(--border-main)', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} B MANIKANTA. All Rights Reserved. Built with React.js, Express.js & Supabase.
        </footer>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="*" element={<MainLayout />} />
      </Routes>
    </Router>
  );
}
