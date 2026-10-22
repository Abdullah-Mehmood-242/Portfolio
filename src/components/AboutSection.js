/**
 * AboutSection — Professional narrative about Abdullah's career trajectory.
 *
 * Highlights:
 * - AI Engineer specializing in Deep Learning, LLMs, and RAG pipelines
 * - Education: BSCS from University of Lahore (3.58 CGPA)
 * - Current focus on scalable enterprise AI, LangChain, and backend model integration
 * - Certifications in Python, cybersecurity
 */
'use client';

import {
  GraduationCap,
  BrainCircuit,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import ScrollReveal from './ScrollReveal';
import styles from './AboutSection.module.css';

/* ── Education & Certification data ── */
const EDUCATION = {
  institution: 'University of Lahore',
  campus: 'Sargodha Campus',
  degree: 'Bachelor of Science in Computer Science',
  period: '2022 – 2026',
  cgpa: '3.58 / 4.0',
};

const CERTIFICATIONS = [
  {
    title: 'Python Bootcamp',
    issuer: 'CodeWithHarry',
    date: 'Aug 2026',
    credential: '',
  },
  {
    title: 'Certified Ethical Hacking (v12) Specialization',
    issuer: 'LearnKartS / Coursera',
    date: 'Aug 2025',
    credential: 'D5WSTUQ34AGF',
  },
  {
    title: 'Junior Security Practitioner (DCjSP)',
    issuer: 'Defronix Cyber Security',
    date: 'Oct 2025',
    credential: 'DCJSP1353',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          title="About"
          subtitle="Engineering intelligent systems at scale"
        />

        <div className={styles.grid}>
          {/* ── Main Narrative ── */}
          <ScrollReveal>
            <div className={`glass-card ${styles.narrative}`}>
              <div className={styles.narrativeIcon}>
                <BrainCircuit size={28} />
              </div>
              <h3>AI Engineer</h3>
              <p>
                AI Engineer with a strong foundation in Deep Learning, Large Language Models (LLMs) and System Security. Specializing in Retrieval-Augmented Generation (RAG) pipelines, LangChain architectures, and backend model integration.
              </p>
              <p>
                Focused on building scalable, secure enterprise AI applications and predictive machine learning models. Whether engineering RAG pipelines for enterprise assistants, deploying AI microservices with FastAPI, or designing LSTM and CNN architectures for forecasting and computer vision, my work bridges cutting-edge ML research with production-ready systems.
              </p>
            </div>
          </ScrollReveal>

          {/* ── Right Column: Education + Certs + Achievement ── */}
          <div className={styles.rightColumn}>
            {/* Education Card */}
            <ScrollReveal delay={100}>
              <div className={`glass-card ${styles.infoCard}`}>
                <div className={styles.cardHeader}>
                  <GraduationCap size={22} />
                  <h3>Education</h3>
                </div>
                <div className={styles.eduDetails}>
                  <p className={styles.institution}>
                    {EDUCATION.institution}
                  </p>
                  <p className={styles.campus}>{EDUCATION.campus}</p>
                  <p className={styles.degree}>{EDUCATION.degree}</p>
                  <div className={styles.eduMeta}>
                    <span className="tag">{EDUCATION.period}</span>
                    <span className="tag">CGPA: {EDUCATION.cgpa}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* Achievement Card */}
            <ScrollReveal delay={200}>
              <div className={`glass-card ${styles.infoCard}`}>
                <div className={styles.cardHeader}>
                  <Trophy size={22} />
                  <h3>Achievement</h3>
                </div>
                <p className={styles.achievementText}>
                  Secured <strong>2nd position</strong> in the Speed Programming
                  Competition at the University of Lahore.
                </p>
              </div>
            </ScrollReveal>

            {/* Certifications Card */}
            <ScrollReveal delay={300}>
              <div className={`glass-card ${styles.infoCard}`}>
                <div className={styles.cardHeader}>
                  <ShieldCheck size={22} />
                  <h3>Certifications</h3>
                </div>
                <ul className={styles.certList}>
                  {CERTIFICATIONS.map((cert, i) => (
                    <li key={i} className={styles.certItem}>
                      <span className={styles.certTitle}>{cert.title}</span>
                      <span className={styles.certMeta}>
                        {cert.issuer} · {cert.date}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
