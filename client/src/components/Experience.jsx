import React from 'react';
import { Briefcase, Building2, Calendar, MapPin } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Lead Full-Stack & Infrastructure Engineer',
      company: 'Apex Cloud Technologies Inc.',
      location: 'San Francisco, CA',
      date: '2023 - Present',
      summary: 'Architecting next-generation cloud infrastructure, reactive micro-frontends, and automated data pipelines.',
      bullets: [
        'Designed and implemented a distributed micro-frontend infrastructure using React 18 and Webpack Module Federation, reducing initial load time by 42%.',
        'Built Node.js/Express backend microservices serving 2.5M daily active users with 99.99% uptime and zero-downtime blue/green deployments.',
        'Integrated PostgreSQL/Supabase database backend with optimized indexing, Row Level Security (RLS), and real-time subscription channels.',
        'Mentored junior engineers and instituted code review standards across a team of 12 full-stack engineers.'
      ],
      tags: ['React.js', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'Docker', 'AWS']
    },
    {
      title: 'Senior Systems & AI Software Engineer',
      company: 'OmniVision Robotics & Signal Systems',
      location: 'Boston, MA',
      date: '2021 - 2023',
      summary: 'Spearheaded real-time computer vision and LiDAR sensor fusion software for industrial transport networks.',
      bullets: [
        'Pioneered 3D LiDAR point-cloud clustering and foreign object detection models for railway infrastructure safety monitoring.',
        'Decreased false-positive obstacle flags by 38% utilizing multi-resolution spatial grid filtering and deep learning classification pipelines.',
        'Developed C++/Python hardware telemetry interface communicating with ROS 2 and web dashboard visualizers in real-time.'
      ],
      tags: ['LiDAR', 'Machine Learning', 'PyTorch', 'C++', 'Python', 'ROS 2', 'OpenCV']
    },
    {
      title: 'Full-Stack Software Developer',
      company: 'NexGen Digital Solutions',
      location: 'Austin, TX',
      date: '2019 - 2021',
      summary: 'Delivered web portals, backend REST APIs, and database migrations for enterprise client projects.',
      bullets: [
        'Engineered responsive SPAs using React.js, Redux Toolkit, and Tailwind CSS.',
        'Constructed secure RESTful APIs using Express.js with JWT authentication, rate-limiting, and input sanitization.',
        'Automated CI/CD deployment pipelines using GitHub Actions and AWS ECS.'
      ],
      tags: ['React.js', 'Express.js', 'REST APIs', 'PostgreSQL', 'Redis', 'CI/CD']
    }
  ];

  return (
    <section id="experience" className="section-block">
      <div className="section-title-wrap">
        <h2 className="section-title">
          <Briefcase size={24} /> Professional Work Experience
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {experiences.map((exp, idx) => (
          <div key={idx} className="executive-card">
            <div className="card-header-flex">
              <div>
                <h3 className="card-title">{exp.title}</h3>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.25rem' }}>
                  <span className="card-subtitle" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    <Building2 size={14} /> {exp.company}
                  </span>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}>
                    <MapPin size={12} /> {exp.location}
                  </span>
                </div>
              </div>
              <span className="card-date">
                <Calendar size={12} style={{ display: 'inline', marginRight: '4px' }} />
                {exp.date}
              </span>
            </div>

            <p className="card-body-text" style={{ fontStyle: 'italic', marginBottom: '0.75rem' }}>
              {exp.summary}
            </p>

            <ul className="card-bullet-list">
              {exp.bullets.map((bullet, bIdx) => (
                <li key={bIdx}>{bullet}</li>
              ))}
            </ul>

            <div className="card-tags">
              {exp.tags.map((tag, tIdx) => (
                <span key={tIdx} className="card-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
