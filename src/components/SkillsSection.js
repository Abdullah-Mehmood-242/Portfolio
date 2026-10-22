/**
 * SkillsSection — Skills matrix grouped by category matching resume technical skills.
 *
 * Groups:
 * 1. Languages & Frameworks: Python, FastAPI, LangChain, LangGraph, TensorFlow, PyTorch, Scikit-Learn
 * 2. AI & Domains: Large Language Models (LLMs), Retrieval-Augmented Generation (RAG), Computer Vision, Secure AI
 * 3. Tools & Infrastructure: Docker, Git, GitHub, Linux
 */
'use client';

import { Code2, Brain, Settings } from 'lucide-react';
import SectionHeading from './SectionHeading';
import ScrollReveal from './ScrollReveal';
import styles from './SkillsSection.module.css';

/* ── Skill Groups Data ── */
const SKILL_GROUPS = [
  {
    title: 'Languages & Frameworks',
    icon: <Code2 size={20} />,
    skills: [
      'Python',
      'FastAPI',
      'LangChain',
      'LangGraph',
      'TensorFlow',
      'PyTorch',
      'Scikit-Learn',
    ],
  },
  {
    title: 'AI & Domains',
    icon: <Brain size={20} />,
    skills: [
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'Computer Vision',
      'Secure AI',
    ],
  },
  {
    title: 'Tools & Infrastructure',
    icon: <Settings size={20} />,
    skills: [
      'Git',
      'GitHub',
      'Linux',
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          title="Skills"
          subtitle="Technologies and frameworks I work with"
        />

        <div className={styles.grid}>
          {SKILL_GROUPS.map((group, groupIdx) => (
            <ScrollReveal key={group.title} delay={groupIdx * 100}>
              <div className={`glass-card ${styles.groupCard}`}>
                {/* Group Header */}
                <div className={styles.groupHeader}>
                  <span className={styles.groupIcon}>{group.icon}</span>
                  <h3>{group.title}</h3>
                </div>

                {/* Skill Pills */}
                <div className={styles.skillPills}>
                  {group.skills.map((skill, skillIdx) => (
                    <span
                      key={skill}
                      className={`glass-pill ${styles.skillPill}`}
                      style={{
                        animationDelay: `${skillIdx * 50}ms`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
