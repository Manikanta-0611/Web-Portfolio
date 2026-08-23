import React from 'react';
import { FolderGit2, ExternalLink, Github, Cpu, Radio, Server, Database } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      id: 'serverless-engine',
      title: 'Serverless Function Execution Engine',
      subtitle: 'High-Throughput Isolated Sandbox Execution Platform',
      icon: <Server size={20} color="var(--primary-accent)" />,
      badge: 'Featured Infrastructure System',
      description: 'Built a lightweight, sub-second serverless execution engine capable of dynamically spawning sandboxed containers to execute user-submitted Node.js and Python code snippets on demand. Features isolated gRPC workers, task queue throttling via Redis, and automatic telemetry reporting.',
      highlights: [
        'Sub-50ms cold-start latency using pre-warmed container worker pools.',
        'Isolated runtime environments preventing unauthorized file system or network access.',
        'Scalable queue management supporting over 5,000 concurrent function invocations.'
      ],
      techStack: ['Node.js', 'Express', 'Go', 'Docker', 'Redis', 'gRPC', 'PostgreSQL'],
      githubLink: 'https://github.com/example/serverless-execution-engine',
      demoLink: 'https://demo-serverless-engine.example.com'
    },
    {
      id: 'lidar-railway',
      title: 'Foreign Object Detection on Railway Tracks using LiDAR & ML',
      subtitle: 'Real-Time 3D Spatial Perception & Hazard Prevention',
      icon: <Radio size={20} color="#059669" />,
      badge: 'Machine Learning & Autonomous Hardware',
      description: 'Engineered an edge-deployed computer vision and 3D LiDAR point-cloud analysis system for detecting foreign debris, fallen trees, and unauthorized vehicles on railway tracks. Combined spatial voxel filtering with a customized 3D CNN / YOLO architecture for sub-100ms hazard warnings.',
      highlights: [
        'Processed dense 3D LiDAR point clouds at 30 FPS under harsh environmental conditions (fog, rain, low light).',
        'Achieved 99.4% detection accuracy for objects > 15cm on active rail corridors.',
        'Deployed on edge hardware with WebSocket telemetry streaming to central railway control centers.'
      ],
      techStack: ['Python', 'PyTorch', 'LiDAR 3D Point Cloud', 'OpenCV', 'ROS 2', 'C++', 'CUDA'],
      githubLink: 'https://github.com/example/lidar-railway-object-detection',
      demoLink: 'https://demo-lidar-railway.example.com'
    },
    {
      id: 'supabase-cache',
      title: 'Distributed State Synchronization & Supabase Engine',
      subtitle: 'Real-time Cross-Client Cache & Persistence Middleware',
      icon: <Database size={20} color="#7c3aed" />,
      badge: 'Full-Stack Data Engineering',
      description: 'Developed an enterprise React & Express middleware SDK that synchronizes client-side state seamlessly with a Supabase PostgreSQL database while maintaining offline optimistic UI updates and conflict resolution.',
      highlights: [
        'Zero data loss during network dropouts via IndexedDB write-ahead logging.',
        'Integrated Supabase Row Level Security (RLS) policies automatically from backend schemas.'
      ],
      techStack: ['React.js', 'Node.js', 'Express', 'Supabase', 'PostgreSQL', 'WebSockets'],
      githubLink: 'https://github.com/example/supabase-state-sync',
      demoLink: 'https://demo-supabase-sync.example.com'
    }
  ];

  return (
    <section id="projects" className="section-block">
      <div className="section-title-wrap">
        <h2 className="section-title">
          <FolderGit2 size={24} /> Key Engineering Projects
        </h2>
      </div>

      <div className="projects-grid">
        {projects.map((proj) => (
          <div key={proj.id} className="executive-card" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, uppercase: true, color: 'var(--primary-accent)', backgroundColor: 'var(--primary-light)', padding: '0.2rem 0.6rem', borderRadius: '4px' }}>
                {proj.badge}
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                {proj.githubLink && (
                  <a href={proj.githubLink} target="_blank" rel="noopener noreferrer" title="View Source on GitHub" style={{ color: 'var(--text-main-secondary)' }}>
                    <Github size={18} />
                  </a>
                )}
                {proj.demoLink && (
                  <a href={proj.demoLink} target="_blank" rel="noopener noreferrer" title="Live Demo" style={{ color: 'var(--primary-accent)' }}>
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>
            </div>

            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.25rem 0' }}>
              {proj.icon} {proj.title}
            </h3>
            <p className="card-subtitle" style={{ fontSize: '0.85rem', marginBottom: '0.75rem' }}>
              {proj.subtitle}
            </p>

            <p className="card-body-text" style={{ flexGrow: 1 }}>
              {proj.description}
            </p>

            <div style={{ marginTop: '0.5rem', marginBottom: '1rem' }}>
              <strong style={{ fontSize: '0.85rem', color: 'var(--text-main-primary)' }}>Key Achievements:</strong>
              <ul className="card-bullet-list" style={{ marginTop: '0.3rem', fontSize: '0.85rem' }}>
                {proj.highlights.map((h, hIdx) => (
                  <li key={hIdx}>{h}</li>
                ))}
              </ul>
            </div>

            <div className="card-tags" style={{ marginTop: 'auto' }}>
              {proj.techStack.map((tech, tIdx) => (
                <span key={tIdx} className="card-tag">
                  {tech}
                </span>
              ))}
            </div>

            <div className="project-card-actions">
              <a href={proj.githubLink} target="_blank" rel="noopener noreferrer" className="btn-outline" style={{ width: '100%', justifyContent: 'center', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                <Github size={14} /> Repository
              </a>
              <a href={proj.demoLink} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
                <ExternalLink size={14} /> Live System
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
