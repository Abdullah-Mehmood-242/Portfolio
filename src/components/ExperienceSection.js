/**
 * ExperienceSection — Professional work experience timeline.
 *
 * Displays:
 * - Role, company, location, and date
 * - Key accomplishments as bullet points
 * - Glassmorphic card with timeline accent
 */
'use client';

import { Briefcase } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ScrollReveal from './ScrollReveal';
import styles from './ExperienceSection.module.css';

/* ── Experience Data ── */
const EXPERIENCES = [
  {
    role: 'AI Engineer',
    company: 'Think & Code (Pvt) Ltd.',
    location: 'Sargodha, Pakistan',
    period: 'Jul 2026 – Oct 2026',
    highlights: [
      'Engineered advanced Retrieval-Augmented Generation (RAG) pipelines using LangChain and Python to optimize enterprise assistant.',
      'Analyzed and resolved concurrency bottlenecks, significantly improving the scalability and response latency of backend LLM services.',
      'Deployed production-ready AI microservices utilizing FastAPI, bridging machine learning architectures with scalable enterprise systems.',
    ],
  },
  {
    role: 'AI Engineering Intern / Trainee',
    company: 'Think & Code (Pvt) Ltd.',
    program: 'Think & Code Internship Program',
    location: 'Sargodha, Pakistan',
    period: 'Jul 2026 – Aug 2026',
    highlights: [
      'Completed intensive training in the Think & Code Internship Program focused on enterprise AI and LangChain pipelines.',
      'Contributed to the initial prototyping and testing of LLM-based assistant modules and RAG workflows.',
      'Developed and integrated RESTful endpoints with FastAPI for model inference and data retrieval.',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          title="Experience"
          subtitle="Building production-grade AI systems"
        />

        <div className={styles.timeline}>
          {EXPERIENCES.map((exp, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className={`glass-card ${styles.card}`}>
                {/* Timeline accent */}
                <div className={styles.accent} aria-hidden="true" />

                <div className={styles.header}>
                  <div className={styles.iconWrapper}>
                    <Briefcase size={22} />
                  </div>
                  <div className={styles.headerText}>
                    <h3 className={styles.role}>{exp.role}</h3>
                    <p className={styles.company}>{exp.company}</p>
                    <div className={styles.meta}>
                      <span className="tag">{exp.location}</span>
                      <span className="tag">{exp.period}</span>
                      {exp.program && <span className="tag">{exp.program}</span>}
                    </div>
                  </div>
                </div>

                <ul className={styles.highlights}>
                  {exp.highlights.map((item, i) => (
                    <li key={i} className={styles.highlightItem}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
