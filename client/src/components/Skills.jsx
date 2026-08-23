import React from 'react';
import { Cpu, Layout, Server, Cloud, Terminal } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Engineering',
      icon: <Layout size={18} color="var(--primary-accent)" />,
      skills: ['React.js (Functional & Hooks)', 'React Router v6', 'JavaScript (ES6+)', 'TypeScript', 'HTML5 & Semantic UI', 'CSS3 & Vanilla Flex/Grid', 'Redux Toolkit / Context API', 'Webpack / Vite']
    },
    {
      title: 'Backend & APIs',
      icon: <Server size={18} color="#059669" />,
      skills: ['Node.js & Express.js', 'RESTful API Architecture', 'GraphQL & gRPC', 'Express Validator & Helmet', 'Async/Await Exception Handling', 'JWT & OAuth Authentication', 'Microservices Architecture', 'WebSockets / Real-Time']
    },
    {
      title: 'Database & Cloud',
      icon: <Cloud size={18} color="#7c3aed" />,
      skills: ['Supabase (PostgreSQL)', 'SQL Schema Design & Indexing', 'Row Level Security (RLS)', 'Redis In-Memory Caching', 'AWS (EC2, S3, ECS, Lambda)', 'Docker & Containerization', 'Git & CI/CD Actions', 'Vercel / Netlify']
    },
    {
      title: 'AI / Machine Learning & Tools',
      icon: <Terminal size={18} color="#ea580c" />,
      skills: ['Python 3.x & PyTorch', '3D LiDAR & Point Cloud', 'OpenCV & Computer Vision', 'ROS 2 (Robot Operating System)', 'Linux Administration & Shell', 'Jest & React Testing Library', 'Postman & API Testing', 'System Architecture']
    }
  ];

  return (
    <section id="skills" className="section-block">
      <div className="section-title-wrap">
        <h2 className="section-title">
          <Cpu size={24} /> Categorized Technical Skills
        </h2>
      </div>

      <div className="skills-category-grid">
        {skillCategories.map((cat, idx) => (
          <div key={idx} className="skills-category-card">
            <h3 className="skills-category-title">
              {cat.icon} {cat.title}
            </h3>
            <div className="skills-list">
              {cat.skills.map((s, sIdx) => (
                <span key={sIdx} className="skill-badge-light">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
