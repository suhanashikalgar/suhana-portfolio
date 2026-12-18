'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  Clapperboard,
  Code2,
  Database,
  ExternalLink,
  Github,
  Headphones,
  Layers3,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Plane,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';
import { useState } from 'react';

const Orb = dynamic(() => import('./Orb'), {
  ssr: false,
  loading: () => <div className="orb-fallback" />,
});

const projects = [
  {
    number: '01',
    name: 'TowerMind',
    type: 'Agentic AI · Telecom Infrastructure',
    description:
      'An intelligent planning platform concept that combines agent orchestration, retrieval-augmented generation and predictive analytics to support telecom infrastructure decisions.',
    stack: ['LangGraph', 'RAG', 'Python', 'DBSCAN', 'Random Forest', 'LSTM'],
    note: 'Capstone · in development',
  },
  {
    number: '02',
    name: 'CineMatch',
    type: 'Machine Learning · Recommendation Systems',
    description:
      'A movie recommendation system built around collaborative filtering and data preprocessing to generate personalized top-five recommendations.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Collaborative Filtering'],
    note: 'Recommendation engine',
  },
  {
    number: '03',
    name: 'BriefAI',
    type: 'Natural Language Processing · Generative AI',
    description:
      'An AI-powered text summarization tool designed to extract key information from unstructured text and turn it into concise, structured summaries.',
    stack: ['Python', 'NLP', 'Text Processing', 'Generative AI'],
    note: 'Applied NLP project',
  },
  {
    number: '04',
    name: 'LinguaBridge',
    type: 'Java Application · API Integration',
    description:
      'A multilingual translation application integrating translation APIs with MySQL persistence, input validation and exception handling.',
    stack: ['Java', 'MySQL', 'REST APIs', 'Swing'],
    note: 'Software application',
  },
  {
    number: '05',
    name: 'Secure Enterprise Network',
    type: 'Cybersecurity · Network Engineering',
    description:
      'A segmented enterprise network design using firewall policies, intrusion detection and service monitoring to improve visibility and access control.',
    stack: ['pfSense', 'Snort', 'Nagios', 'Linux', 'Networking'],
    note: 'Security infrastructure',
  },
];

const skills = [
  {
    icon: BrainCircuit,
    title: 'AI & Machine Learning',
    items: 'Python · Scikit-learn · TensorFlow · PyTorch · OpenCV · RAG · Generative AI',
  },
  {
    icon: Code2,
    title: 'Software Development',
    items: 'Java · Python · JavaScript · React · Node.js · Express · HTML · CSS',
  },
  {
    icon: Database,
    title: 'Data & Databases',
    items: 'SQL · MySQL · Pandas · NumPy · Power BI · Excel · Matplotlib',
  },
  {
    icon: Cloud,
    title: 'Cloud & Engineering Tools',
    items: 'AWS · Docker · Git · GitHub · Linux · Streamlit',
  },
];

const experiences = [
  {
    role: 'Virtual Internship Trainee — Agentic AI & Workflow Automation',
    company: 'ServiceNow / SmartBridge',
    date: 'Dec 2025 — Jan 2026',
    detail:
      'Developed practical familiarity with Agentic AI concepts, ServiceNow administration, Flow Designer and Automated Test Framework workflows.',
  },
  {
    role: 'Cyber Security Intern',
    company: 'SunBeam Infotech Pvt. Ltd.',
    date: '2025 — 2026',
    detail:
      'Worked with network monitoring and security fundamentals, including pfSense firewall rules, Snort IDS/IPS signatures and Nagios service monitoring.',
  },
];

const navigation = [
  ['About', '#about'],
  ['Expertise', '#expertise'],
  ['Work', '#work'],
  ['Experience', '#experience'],
  ['Contact', '#contact'],
] as const;

function Reveal({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileImageError, setProfileImageError] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <main>
      <div className="noise" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Suhana home">
          S<span>.</span>
        </a>
        <nav
          className={menuOpen ? 'nav-links open' : 'nav-links'}
          aria-label="Main navigation"
        >
          {navigation.map(([label, href]) => (
            <a key={label} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let’s talk <ArrowUpRight size={14} />
          </a>
        </nav>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div
            className="eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <span className="status-dot" />
            OPEN TO INTERNSHIPS · FULL-TIME · FREELANCE
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.16 }}
          >
            Suhana
            <br />
            Shikalgar<span className="blue-dot">.</span>
          </motion.h1>
          <motion.p
            className="hero-role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            AI/ML engineer <span>✳</span> software developer
          </motion.p>
          <motion.p
            className="hero-lead"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            I turn curious questions into thoughtful digital experiences —
            blending artificial intelligence, practical engineering and a
            little imagination.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65 }}
          >
            <a className="button button-primary" href="#work">
              Explore my work <ArrowUpRight size={16} />
            </a>
            <a className="button button-ghost" href="#contact">
              Let’s connect <ArrowUpRight size={16} />
            </a>
          </motion.div>
          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <a
              href="https://github.com/suhanashikalgar"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/suhanashikalgar"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
            <a href="mailto:suhanashikalgar2@gmail.com">
              <Mail size={16} /> Email
            </a>
          </motion.div>
          <div className="hero-interests" aria-label="A few things I enjoy">
            <span>
              <MapPin size={14} /> India
            </span>
            <span>
              <Headphones size={14} /> Music
            </span>
            <span>
              <Clapperboard size={14} /> Movies
            </span>
            <span>
              <Plane size={14} /> Travel
            </span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Suhana's portrait">
          <div className="visual-orb">
            <Orb />
          </div>
          <div className="visual-grid" />
          <div className="portrait-card">
            {!profileImageError ? (
              <Image
                src="/profile.jpeg"
                alt="Portrait of Suhana Shikalgar"
                fill
                priority
                sizes="(max-width: 680px) 72vw, 360px"
                className="portrait-image"
                onError={() => setProfileImageError(true)}
              />
            ) : (
              <div className="portrait-fallback" aria-hidden="true">
                SS
              </div>
            )}
            <div className="portrait-caption">
              <span className="portrait-caption-kicker">
                <span className="status-dot" /> BASED IN INDIA
              </span>
              <strong>Suhana Shikalgar</strong>
              <span>Building what’s next.</span>
            </div>
          </div>
          <div className="floating-note note-top">
            <Sparkles size={15} /> Ideas into impact
          </div>
          <div className="floating-note note-bottom">
            <span>01</span> CREATIVE ENGINEERING
          </div>
        </div>
        <a className="scroll-cue" href="#about">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={14} />
        </a>
      </section>

      <section className="ticker" aria-label="Areas of focus">
        <div className="ticker-track">
          {[
            'ARTIFICIAL INTELLIGENCE',
            'SOFTWARE ENGINEERING',
            'PRODUCT THINKING',
            'INTELLIGENT AUTOMATION',
            'ARTIFICIAL INTELLIGENCE',
            'SOFTWARE ENGINEERING',
          ].map((item, index) => (
            <span key={`${item}-${index}`}>
              {item} <i>✳</i>
            </span>
          ))}
        </div>
      </section>

      <section className="section section-wrap about-section" id="about">
        <Reveal>
          <div className="section-kicker">01 / THE PERSON BEHIND THE PIXELS</div>
          <div className="about-grid">
            <div className="about-heading">
              <span className="section-index">A curious mind</span>
              <h2>
                Curious by nature.
                <br />
                <span>Engineer by practice.</span>
              </h2>
            </div>
            <div className="about-text">
              <p>
                I’m a Computer Science undergraduate specializing in Artificial
                Intelligence and Machine Learning. I enjoy turning complex ideas
                into practical applications — from intelligent systems and
                data-driven tools to secure, reliable software.
              </p>
              <p>
                I bring together a problem-solving mindset, a growing
                engineering toolkit and the curiosity to keep learning. I’m
                interested in opportunities where I can contribute, collaborate
                and build technology that matters.
              </p>
              <div className="text-link-row">
                <a
                  href="https://github.com/suhanashikalgar"
                  target="_blank"
                  rel="noreferrer"
                >
                  Explore my GitHub <ArrowUpRight size={15} />
                </a>
                <span>OPEN TO GLOBAL OPPORTUNITIES</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="section section-wrap expertise-section" id="expertise">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="section-kicker">02 / MY TOOLKIT</div>
              <h2>
                Big ideas,
                <br />
                <span>meet the right tools.</span>
              </h2>
            </div>
            <p>
              A multidisciplinary toolkit across AI, software, data and
              engineering — applied with a focus on solving the right problem.
            </p>
          </div>
        </Reveal>
        <div className="skill-grid">
          {skills.map((skill, index) => (
            <Reveal key={skill.title} delay={index * 0.07}>
              <article className="skill-card">
                <div className="skill-icon">
                  <skill.icon size={21} strokeWidth={1.5} />
                </div>
                <div className="skill-index">0{index + 1}</div>
                <h3>{skill.title}</h3>
                <p>{skill.items}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section-wrap work-section" id="work">
        <Reveal>
          <div className="section-heading">
            <div>
              <div className="section-kicker">03 / SELECTED WORK</div>
              <h2>
                Built with intent.
                <br />
                <span>Designed to solve.</span>
              </h2>
            </div>
            <p>
              A selection of projects reflecting my interest in intelligent
              systems, applied machine learning and practical engineering.
            </p>
          </div>
        </Reveal>
        <div className="project-list">
          {projects.map((project, index) => (
            <Reveal key={project.number} delay={index * 0.04}>
              <article className="project-card">
                <div className="project-number">{project.number}</div>
                <div className="project-main">
                  <div className="project-type">{project.type}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="stack-list">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <span className="project-note">
                    <Sparkles size={13} /> {project.note}
                  </span>
                </div>
                <a
                  className="project-link"
                  href="https://github.com/suhanashikalgar"
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View ${project.name} on GitHub`}
                >
                  <ArrowUpRight size={21} />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="work-footnote">
          <span>MORE PROJECTS & CODE</span>
          <a
            href="https://github.com/suhanashikalgar"
            target="_blank"
            rel="noreferrer"
          >
            Visit GitHub <ExternalLink size={14} />
          </a>
        </div>
      </section>

      <section className="section experience-section" id="experience">
        <div className="section-wrap">
          <Reveal>
            <div className="section-kicker">04 / EXPERIENCE & EDUCATION</div>
            <div className="section-heading">
              <h2>
                Learning by doing.
                <br />
                <span>Growing by building.</span>
              </h2>
              <p>
                Practical exposure, continuous learning and a strong foundation
                in computer science.
              </p>
            </div>
          </Reveal>
          <div className="timeline">
            {experiences.map((item, index) => (
              <Reveal key={item.role} delay={index * 0.08}>
                <article className="timeline-item">
                  <div className="timeline-date">{item.date}</div>
                  <div className="timeline-content">
                    <div className="timeline-marker" />
                    <h3>{item.role}</h3>
                    <div className="timeline-company">{item.company}</div>
                    <p>{item.detail}</p>
                  </div>
                </article>
              </Reveal>
            ))}
            <Reveal>
              <article className="timeline-item">
                <div className="timeline-date">2023 — 2027</div>
                <div className="timeline-content">
                  <div className="timeline-marker" />
                  <h3>B.Tech — Computer Science & Engineering (AI & ML)</h3>
                  <div className="timeline-company">
                    DKTE’S Textile & Engineering Institute · Ichalkaranji
                  </div>
                  <p>
                    Building a foundation in computer science, artificial
                    intelligence, machine learning and software development.
                  </p>
                </div>
              </article>
            </Reveal>
          </div>
          <div className="credentials-grid">
            <section className="credentials-group" aria-labelledby="certifications-title">
              <div className="credentials-group-heading">
                <span className="cert-label">CERTIFICATIONS</span>
                <h3 id="certifications-title">Learning, recognized.</h3>
              </div>
              <div className="credential-list">
                <article className="credential-card">
                  <span className="credential-number">01</span>
                  <div className="credential-copy">
                    <strong>
                      Oracle Cloud Infrastructure 2025 Certified AI Foundations
                      Associate
                    </strong>
                    <span>Oracle</span>
                  </div>
                </article>
                <article className="credential-card">
                  <span className="credential-number">02</span>
                  <div className="credential-copy">
                    <strong>Gemini Certified University Student</strong>
                    <span>Google</span>
                  </div>
                </article>
                <article className="credential-card">
                  <span className="credential-number">03</span>
                  <div className="credential-copy">
                    <strong>Introduction to Large Language Models</strong>
                    <span>IBM SkillsBuild</span>
                  </div>
                </article>
              </div>
            </section>
            <section className="credentials-group" aria-labelledby="leadership-title">
              <div className="credentials-group-heading">
                <span className="cert-label">LEADERSHIP & ACHIEVEMENTS</span>
                <h3 id="leadership-title">Learning beyond the classroom.</h3>
              </div>
              <div className="achievement-list">
                <article className="achievement-card">
                  <span className="credential-number">01</span>
                  <div>
                    <strong>Wadhwani Foundation JobReady</strong>
                    <p>
                      Employability Skills (Basic Level) · achieved a 99%
                      overall score.
                    </p>
                  </div>
                </article>
                <article className="achievement-card">
                  <span className="credential-number">02</span>
                  <div>
                    <strong>Internshala Student Partner (ISP)</strong>
                    <p>
                      Promoted internship and upskilling opportunities among
                      students.
                    </p>
                  </div>
                </article>
              </div>
            </section>
          </div>
        </div>
      </section>

      <section className="section section-wrap services-section" id="services">
        <Reveal>
          <div className="section-kicker">05 / WHAT I CAN HELP WITH</div>
          <div className="section-heading">
            <h2>
              Good ideas deserve
              <br />
              <span>great execution.</span>
            </h2>
            <p>
              Available for selected freelance projects and collaborations.
              Let’s define the problem, build the right solution and make it
              useful.
            </p>
          </div>
        </Reveal>
        <div className="service-grid">
          <article>
            <BrainCircuit />
            <h3>AI & Intelligent Applications</h3>
            <p>
              AI-powered prototypes, workflow automation and data-informed
              applications.
            </p>
          </article>
          <article>
            <Layers3 />
            <h3>Web & Software Development</h3>
            <p>
              Responsive websites, frontend experiences and database-backed
              applications.
            </p>
          </article>
          <article>
            <Terminal />
            <h3>Data & Technical Solutions</h3>
            <p>
              Data cleaning, analysis, dashboards and practical Python-based
              tooling.
            </p>
          </article>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="section-wrap contact-inner">
          <Reveal>
            <div className="section-kicker">06 / LET’S MAKE SOMETHING</div>
            <div className="contact-layout">
              <div>
                <h2>
                  Have a challenge?
                  <br />
                  <em>Let’s build</em> something.
                </h2>
                <p>
                  Whether you’re hiring, have a freelance project or want to
                  collaborate on an idea, I’d love to hear from you.
                </p>
                <a
                  className="button button-primary contact-button"
                  href="mailto:suhanashikalgar2@gmail.com?subject=Let%27s%20connect"
                >
                  Start a conversation <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="contact-links">
                <a href="mailto:suhanashikalgar2@gmail.com">
                  <span>EMAIL</span>
                  <strong>suhanashikalgar2@gmail.com</strong>
                  <ArrowUpRight size={17} />
                </a>
                <a
                  href="https://www.linkedin.com/in/suhanashikalgar"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>LINKEDIN</span>
                  <strong>Connect professionally</strong>
                  <ArrowUpRight size={17} />
                </a>
                <a
                  href="https://github.com/suhanashikalgar"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>GITHUB</span>
                  <strong>Explore my code</strong>
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="footer section-wrap">
        <a className="brand" href="#home">
          S<span>.</span>
        </a>
        <span>
          © {new Date().getFullYear()} Suhana Shikalgar. Built with curiosity
          and code.
        </span>
        <a href="#home">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
