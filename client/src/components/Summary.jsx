import React from 'react';
import { Download, FileText, Compass, Zap, ShieldCheck } from 'lucide-react';

export default function Summary() {
  return (
    <section id="about" className="section-block">
      <div className="section-title-wrap">
        <h2 className="section-title">
          <FileText size={24} /> Professional Executive Summary
        </h2>
        <a 
          href="/resume.pdf" 
          download="B_MANIKANTA_Resume.pdf"
          className="btn-primary"
        >
          <Download size={18} /> Download Official Resume (PDF)
        </a>
      </div>

      <div className="executive-card">
        <h3 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--text-main-primary)', marginBottom: '0.75rem' }}>
          Senior Full-Stack & Machine Learning Systems Architect
        </h3>
        <p className="card-body-text">
          Results-oriented Senior Software Engineer with 6+ years of experience architecting high-concurrency 
          web applications, serverless execution engines, and real-time machine learning vision systems. Specializing 
          in building resilient React.js frontends, high-throughput Node.js/Express backends, and robust cloud data solutions on Supabase & PostgreSQL.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginTop: '1.5rem' }}>
          <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', borderRadius: '6px', borderLeft: '4px solid var(--primary-accent)' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-accent)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <Zap size={18} color="var(--primary-accent)" /> High Concurrency Systems
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-main-secondary)' }}>
              Built sub-second serverless execution engines capable of running thousands of isolated function invocations per minute.
            </p>
          </div>

          <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', borderRadius: '6px', borderLeft: '4px solid var(--primary-accent)' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-accent)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <Compass size={18} color="var(--primary-accent)" /> Edge LiDAR & Computer Vision
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-main-secondary)' }}>
              Engineered real-time 3D LiDAR point-cloud obstacle detection algorithms deployed for railway track safety.
            </p>
          </div>

          <div style={{ padding: '1rem', backgroundColor: 'var(--primary-light)', borderRadius: '6px', borderLeft: '4px solid var(--primary-accent)' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--primary-accent)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
              <ShieldCheck size={18} color="var(--primary-accent)" /> Enterprise Architecture
            </h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-main-secondary)' }}>
              End-to-end full stack development with clean REST APIs, strict validation, and Supabase RLS security policies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
