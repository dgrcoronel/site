"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  Terminal as TerminalIcon, 
  Cpu, 
  Layers, 
  Database, 
  Calendar, 
  MapPin, 
  Mail, 
  Send, 
  ExternalLink, 
  Code2, 
  Settings, 
  Server, 
  CheckCircle2, 
  Award, 
  Languages,
  BookOpen
} from "lucide-react";

const Github = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 18 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
import styles from "./page.module.css";

// Interface for Terminal log entries
interface LogEntry {
  type: "input" | "output";
  text: string;
  color?: "cyan" | "emerald" | "default";
}

export default function Home() {
  // Terminal states
  const [terminalInput, setTerminalInput] = useState("");
  const [terminalLogs, setTerminalLogs] = useState<LogEntry[]>([
    { type: "output", text: "Daniela Coronel CLI [Version 1.0.0]" },
    { type: "output", text: "Connecting to secure banking host... SUCCESS" },
    { type: "output", text: "Type 'help' to view all available commands." },
  ]);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Comparison toggle state (legacy vs modern)
  const [activeComparison, setActiveComparison] = useState<"legacy" | "modern">("modern");

  // Skills filter tab state
  const [activeSkillsTab, setActiveSkillsTab] = useState<"all" | "backend" | "cloud" | "data" | "misc">("all");

  // Contact form submission state
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  // Scroll to terminal bottom on updates
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalLogs]);

  // Terminal commands interpreter
  const executeCommand = (cmdText: string) => {
    const trimmed = cmdText.trim().toLowerCase();
    const newLogs = [...terminalLogs, { type: "input" as const, text: `$ ${cmdText}` }];

    switch (trimmed) {
      case "help":
        newLogs.push({
          type: "output",
          text: `Available commands:\n  about       - Brief summary of professional focus\n  skills      - Key technical core expertise\n  mainframe   - Legacy modernization experience highlights\n  contact     - Reach out via email/socials\n  clear       - Clear CLI logs\n  help        - Show this menu`,
        });
        break;
      case "about":
        newLogs.push({
          type: "output",
          text: "Daniela Coronel is a Software Engineer based in Brasília, Brazil with 10+ years of experience. Specializing in high-throughput Java backend microservices, DevOps pipelines, and cloud-native database design, she excels at bridging the gap between historical banking mainframes and modern scalable architectures.",
          color: "cyan",
        });
        break;
      case "skills":
        newLogs.push({
          type: "output",
          text: "Core Competencies:\n  • Languages: Java (Quarkus), SQL, COBOL, Python\n  • Middleware/DB: Redis, Oracle DB, IBM MQ, DB2\n  • Architecture: Distributed Cloud Microservices, Mainframe Migrations\n  • DevOps: Docker, JUnit, Mockito, CI/CD, Agile Practices",
          color: "emerald",
        });
        break;
      case "mainframe":
        newLogs.push({
          type: "output",
          text: "Modernization Focus:\n  Successfully transitioned core financial pipelines at Banco do Brasil from legacy COBOL/DB2 mainframe setups to cloud-ready Java (Quarkus) container environments, achieving 10x throughput, reduced query latency, and high horizontal scaling capabilities.",
          color: "cyan",
        });
        break;
      case "contact":
        newLogs.push({
          type: "output",
          text: "Communication channels active:\n  • Email: daniela.gonzaga@gmail.com\n  • LinkedIn: linkedin.com/in/dani-coronel\n  • GitHub: github.com/dgrcoronel",
          color: "cyan",
        });
        break;
      case "clear":
        setTerminalLogs([]);
        setTerminalInput("");
        return;
      case "":
        break;
      default:
        newLogs.push({
          type: "output",
          text: `Command not found: '${cmdText}'. Type 'help' for available actions.`,
        });
    }

    setTerminalLogs(newLogs);
    setTerminalInput("");
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(terminalInput);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ name: "", email: "", message: "" });
      }, 5000);
    }
  };

  // Static Resume Data
  const careerTimeline = [
    {
      role: "Software Engineer",
      company: "Banco do Brasil",
      period: "July 2014 - Present (12 years)",
      location: "Brasília, Distrito Federal, Brazil",
      desc: "Collaborate in the design and development of enterprise-scale distributed systems, with a focus on scalability, resilience, and performance. Specialize in legacy mainframe modernization and cloud-native architecture.",
      bullets: [
        "Participated in architecting and delivering high-performance APIs for mission-critical banking operations, integrating with Oracle DB, Redis cache layers, and IBM MQ messaging systems.",
        "Actively modernizing legacy mainframe applications into cloud-native microservices built with Java (Quarkus) and containerized with Docker.",
        "Modeled robust relational databases, optimized highly complex SQL queries, and ensured consistent, reliable data across multiple distributed nodes.",
        "Developed automated testing strategies utilizing JUnit and Mockito to achieve extensive test coverage and increase overall product reliability.",
        "Collaborated closely within Agile teams to release highly secure, cloud-enabled infrastructure.",
      ],
      tags: ["Java", "Quarkus", "Redis", "Oracle DB", "IBM MQ", "Docker", "JUnit", "Mockito", "Agile"],
      type: "modern"
    },
    {
      role: "System Analyst",
      company: "Banco do Brasil",
      period: "July 2014 - Career Transition Era",
      location: "Brasília, Distrito Federal, Brazil",
      desc: "Managed structural analysis and code reliability for legacy core banking systems. Laid the conceptual foundation for legacy migrations by optimizing core transactions.",
      bullets: [
        "Developed and maintained mission-critical core banking programs written in COBOL and structured DB2 SQL.",
        "Analyzed transaction workloads to plan the migration path toward microservices architecture.",
        "Supported third-party financial integrations and legacy system updates to ensure 99.99% uptime of banking services.",
      ],
      tags: ["COBOL", "DB2 SQL", "System Analysis", "Mainframe", "IBM MQ"],
      type: "legacy"
    }
  ];

  const skillsData = [
    // Backend
    { name: "Java Backend Development", category: "backend", level: 95, icon: <Code2 size={18} />, desc: "Advanced object-oriented architectures and patterns." },
    { name: "Java (Quarkus)", category: "backend", level: 90, icon: <Cpu size={18} />, desc: "Fast, container-optimized Java cloud development." },
    { name: "COBOL & Mainframe Systems", category: "backend", level: 80, icon: <Layers size={18} />, desc: "Legacy modernization, code refactoring and translation." },
    
    // Cloud & DevOps
    { name: "Cloud Microservices", category: "cloud", level: 90, icon: <Server size={18} />, desc: "Scalable cloud-native banking system designs." },
    { name: "Docker Containerization", category: "cloud", level: 85, icon: <Layers size={18} />, desc: "Standardized service container packaging." },
    { name: "Agile & DevOps Practices", category: "cloud", level: 88, icon: <Settings size={18} />, desc: "Automated test suites (JUnit), CI/CD, Scrum." },
    
    // Database & Messaging
    { name: "Oracle DB & DB2 SQL", category: "data", level: 88, icon: <Database size={18} />, desc: "Database modeling, optimization, and queries." },
    { name: "Redis In-Memory Cache", category: "data", level: 85, icon: <Database size={18} />, desc: "Sub-millisecond data buffering and sessions." },
    { name: "IBM MQ Messaging", category: "data", level: 82, icon: <Mail size={18} />, desc: "Secure messaging broker integration." },
    
    // Languages, certs, etc
    { name: "Machine Learning (Python)", category: "misc", level: 75, icon: <Award size={18} />, desc: "Predictive algorithms and data pipeline models." },
    { name: "Languages (EN/ES/PT)", category: "misc", level: 95, icon: <Languages size={18} />, desc: "English (Professional), Spanish, Portuguese (Native)." },
    { name: "Scrum Professional Cert", category: "misc", level: 90, icon: <CheckCircle2 size={18} />, desc: "Certified Scrum Foundation Agile Master." }
  ];

  const futurePortfolio = [
    {
      title: "Mainframe Broker Bridge",
      badge: "Architecture",
      desc: "A high-performance asynchronous messaging gateway written in Java (Quarkus) that transforms legacy mainframe IBM MQ packets into secure JSON REST/gRPC endpoints, leveraging Redis for rapid request state storage.",
      techs: ["Java Quarkus", "IBM MQ", "Redis", "Docker", "gRPC"],
      link: "#"
    },
    {
      title: "Cloud Ledger Sync",
      badge: "Distributed DB",
      desc: "A synchronization engine solving dual-write inconsistencies across legacy DB2 databases and modern Oracle DB setups during phased cloud migrations, featuring fully automated validation tests with JUnit/Mockito.",
      techs: ["Oracle DB", "DB2 SQL", "JUnit", "Mockito", "Redis"],
      link: "#"
    },
    {
      title: "Predictive Transaction Shield",
      badge: "Machine Learning",
      desc: "A microservice executing machine learning pipelines built in Python to perform anomaly detection on high-frequency banking APIs, identifying legacy packet tampering or API rate abuses.",
      techs: ["Python", "Machine Learning", "Scrum Framework"],
      link: "#"
    }
  ];

  const filteredSkills = activeSkillsTab === "all" 
    ? skillsData 
    : skillsData.filter(s => s.category === activeSkillsTab);

  return (
    <div className={styles.pageContainer}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.nav}>
          <div className={styles.logo}>
            <span className={styles.logoDot}></span>
            DANIELA_CORONEL.IO
          </div>
          <nav className={styles.navLinks}>
            <a href="#about" className={styles.navLink}>[01] ABOUT</a>
            <a href="#modernizer" className={styles.navLink}>[02] MODERNIZATION</a>
            <a href="#journey" className={styles.navLink}>[03] JOURNEY</a>
            <a href="#education" className={styles.navLink}>[04] EDUCATION</a>
            <a href="#skills" className={styles.navLink}>[05] SKILLS</a>
            <a href="#portfolio" className={styles.navLink}>[06] PROJECTS</a>
            <a href="#contact" className={styles.navLink}>[07] CONTACT</a>
            <a href="/chat" className={styles.navLink}>[08] DIGITAL TWIN</a>
          </nav>
          <button 
            className={styles.ctaButton}
            onClick={() => {
              const el = document.getElementById("contact");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            id="nav-cta-btn"
          >
            CONNECT_
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className={`${styles.section} ${styles.hero}`} id="home">
        <div className={styles.container}>
          <div className={styles.heroContent}>
            <div className={styles.heroText}>
              <h2>
                <span className={styles.logoDot}></span>
                SYSTEMS ARCHITECT & CLOUD ENGINEER
              </h2>
              <h1>Modernizing Legacy Banking Systems</h1>
              <p className={styles.heroTagline}>
                Java Backend & Cloud Software Engineer with 10+ years of experience. 
                Designing scalable, secure, and resilient microservices while phasing out legacy mainframe architectures for the financial sector.
              </p>
              <div className={styles.heroButtons}>
                <button 
                  className={styles.primaryBtn}
                  onClick={() => {
                    const el = document.getElementById("modernizer");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  id="hero-explore-btn"
                >
                  EXPLORE ARCHITECTURE
                </button>
                <button 
                  className={styles.secondaryBtn}
                  onClick={() => {
                    const el = document.getElementById("contact");
                    el?.scrollIntoView({ behavior: "smooth" });
                  }}
                  id="hero-contact-btn"
                >
                  GET IN TOUCH
                </button>
              </div>
            </div>

            {/* Interactive Terminal */}
            <div className={styles.terminal}>
              <div className={styles.terminalHeader}>
                <div className={styles.terminalDots}>
                  <div className={`${styles.terminalDot} ${styles.dotRed}`}></div>
                  <div className={`${styles.terminalDot} ${styles.dotYellow}`}></div>
                  <div className={`${styles.terminalDot} ${styles.dotGreen}`}></div>
                </div>
                <div className={styles.terminalTitle}>bash - guest@dani-coronel-terminal</div>
              </div>
              <div className={styles.terminalBody}>
                <div className={styles.terminalIntro}>
                  // Type &apos;help&apos; for list of commands or click shortcuts below.
                </div>
                {terminalLogs.map((log, index) => (
                  <div 
                    key={index} 
                    className={`${styles.terminalOutput} ${
                      log.color === "cyan" ? styles.terminalCyan : 
                      log.color === "emerald" ? styles.terminalEmerald : ""
                    }`}
                  >
                    {log.text}
                  </div>
                ))}
                <form onSubmit={handleTerminalSubmit} className={styles.terminalPromptLine}>
                  <span>$</span>
                  <input
                    type="text"
                    value={terminalInput}
                    onChange={(e) => setTerminalInput(e.target.value)}
                    placeholder="type here..."
                    className={styles.terminalInput}
                    id="terminal-cli-input"
                  />
                  <span className="cursor-blink"></span>
                </form>
                <div ref={terminalEndRef}></div>
              </div>
              <div className={styles.terminalSuggestions}>
                <button onClick={() => executeCommand("about")} className={styles.suggestionBtn} id="cmd-about-btn">about</button>
                <button onClick={() => executeCommand("skills")} className={styles.suggestionBtn} id="cmd-skills-btn">skills</button>
                <button onClick={() => executeCommand("mainframe")} className={styles.suggestionBtn} id="cmd-mainframe-btn">mainframe</button>
                <button onClick={() => executeCommand("contact")} className={styles.suggestionBtn} id="cmd-contact-btn">contact</button>
                <button onClick={() => executeCommand("clear")} className={styles.suggestionBtn} id="cmd-clear-btn">clear</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className={styles.section} id="about">
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <span className={styles.sectionSubtitle}>01 // THE ENGINEER</span>
              <h3 className={styles.sectionTitle}>Daniela Coronel</h3>
              <p>
                My professional path is defined by a deep understanding of transactional finance systems. 
                For over a decade at <strong>Banco do Brasil</strong>, I have worked across the two most distinct realms of enterprise software development: legacy mainframes and modern cloud-native distributed microservices.
              </p>
              <p>
                As a Software Engineer, my mission is to design microservices that scale horizontally while upholding strict financial standards of consistency, zero downtime, and absolute data integrity.
              </p>
              <p>
                With a strong background in Object-Oriented patterns, clean SQL database design, and cloud containerization, I help leading financial institutions transition successfully into tomorrow's technologies.
              </p>
              <div className={styles.aboutBadges}>
                <span className={styles.aboutBadge}>Java (Quarkus)</span>
                <span className={styles.aboutBadge}>Cloud Microservices</span>
                <span className={styles.aboutBadge}>Docker</span>
                <span className={styles.aboutBadge}>Redis</span>
                <span className={styles.aboutBadge}>Oracle DB</span>
                <span className={styles.aboutBadge}>COBOL</span>
                <span className={styles.aboutBadge}>Agile (Scrum)</span>
              </div>
            </div>
            
            {/* Visual Callout - Mainframe Modernizer Panel */}
            <div className={styles.aboutCallout} id="modernizer">
              <span className={styles.sectionSubtitle} style={{ textAlign: "left" }}>02 // TRANSITION MATRIX</span>
              <h4 className={styles.sectionTitle} style={{ fontSize: "1.75rem", marginBottom: "1.5rem" }}>Mainframe to Cloud</h4>
              
              <div className={styles.comparisonWidget}>
                <div className={styles.comparisonTabs}>
                  <button 
                    onClick={() => setActiveComparison("legacy")} 
                    className={`${styles.comparisonTab} ${activeComparison === "legacy" ? styles.activeLegacyTab : ""}`}
                    id="tab-legacy-mainframe"
                  >
                    LEGACY MAINFRAME
                  </button>
                  <button 
                    onClick={() => setActiveComparison("modern")} 
                    className={`${styles.comparisonTab} ${activeComparison === "modern" ? styles.activeModernTab : ""}`}
                    id="tab-modern-cloud"
                  >
                    CLOUD NATIVE
                  </button>
                </div>
                
                <div className={styles.comparisonBody}>
                  {activeComparison === "legacy" ? (
                    <div className={styles.legacyContent}>
                      <div className={styles.comparisonTitle}>
                        <Layers size={18} /> MONOLITHIC COBOL PIPELINE
                      </div>
                      <p className={styles.comparisonDesc}>
                        Transactional core systems executing batch processing runs. High reliability but slow deployment cycles and resource-heavy licensing.
                      </p>
                      <div className={styles.comparisonMeta}>
                        <span className={styles.metaLabel}>RUNTIME:</span>
                        <span>IBM Mainframe z/OS</span>
                      </div>
                      <div className={styles.comparisonMeta}>
                        <span className={styles.metaLabel}>DATABASE:</span>
                        <span>DB2 SQL relational tables</span>
                      </div>
                      <div className={styles.comparisonMeta}>
                        <span className={styles.metaLabel}>MESSAGING:</span>
                        <span>IBM MQ heavy queues</span>
                      </div>
                      <div className={styles.comparisonSpecs}>
                        <span className={`${styles.specBadge} ${styles.legacyBadge}`}>COBOL</span>
                        <span className={`${styles.specBadge} ${styles.legacyBadge}`}>DB2 SQL</span>
                        <span className={`${styles.specBadge} ${styles.legacyBadge}`}>JCL</span>
                        <span className={`${styles.specBadge} ${styles.legacyBadge}`}>MONOLITH</span>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.modernContent}>
                      <div className={styles.comparisonTitle} style={{ color: "var(--accent-cyan)" }}>
                        <Cpu size={18} /> CONTAINERIZED MICROSERVICES (QUARKUS)
                      </div>
                      <p className={styles.comparisonDesc}>
                        Event-driven, cloud-ready Java microservices. Optimized for rapid boot time, minor memory footprints, and Kubernetes scalability.
                      </p>
                      <div className={styles.comparisonMeta}>
                        <span className={styles.metaLabel}>RUNTIME:</span>
                        <span>Docker Container / Kubernetes Pod</span>
                      </div>
                      <div className={styles.comparisonMeta}>
                        <span className={styles.metaLabel}>DATABASE:</span>
                        <span>Oracle DB + Redis Cache Layer</span>
                      </div>
                      <div className={styles.comparisonMeta}>
                        <span className={styles.metaLabel}>MESSAGING:</span>
                        <span>REST APIs + IBM MQ adapter microservices</span>
                      </div>
                      <div className={styles.comparisonSpecs}>
                        <span className={`${styles.specBadge} ${styles.modernBadge}`}>Java (Quarkus)</span>
                        <span className={`${styles.specBadge} ${styles.modernBadge}`}>Redis</span>
                        <span className={`${styles.specBadge} ${styles.modernBadge}`}>Docker</span>
                        <span className={`${styles.specBadge} ${styles.modernBadge}`}>Oracle DB</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Career Journey */}
      <section className={styles.section} id="journey">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>03 // CHRONOLOGY</span>
            <h3 className={styles.sectionTitle}>Professional Journey</h3>
            <p className={styles.sectionDesc}>
              A 12-year progression inside Brazil&apos;s leading bank, driving tech adoption and software engineering best practices.
            </p>
          </div>

          <div className={styles.timeline}>
            {careerTimeline.map((item, index) => (
              <div 
                key={index} 
                className={`${styles.timelineItem} ${styles.timelineItemActive}`}
              >
                <div className={styles.timelineIcon}></div>
                <div className={`${styles.timelineContent} glass`}>
                  <div className={styles.timelineHeaderRow}>
                    <div>
                      <h4 className={styles.timelineRole}>{item.role}</h4>
                      <div className={styles.timelineCompany}>{item.company}</div>
                    </div>
                    <div>
                      <span className={styles.timelinePeriod}>{item.period}</span>
                    </div>
                  </div>
                  <div className={styles.timelineLocation}>
                    <MapPin size={14} />
                    {item.location}
                  </div>
                  <p className={styles.timelineDesc}>{item.desc}</p>
                  <ul className={styles.timelineBullets}>
                    {item.bullets.map((bullet, bulletIdx) => (
                      <li key={bulletIdx}>{bullet}</li>
                    ))}
                  </ul>
                  <div className={styles.timelineTags}>
                    {item.tags.map((tag, tagIdx) => (
                      <span key={tagIdx} className={styles.timelineTag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Education & Credentials Section */}
      <section className={styles.section} id="education">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>04 // QUALIFICATIONS</span>
            <h3 className={styles.sectionTitle}>Education & Credentials</h3>
            <p className={styles.sectionDesc}>
              Academic degrees, postgraduate specializations, and professional credentials.
            </p>
          </div>

          <div className={styles.educationGrid}>
            {/* Left Column: Academic Degrees */}
            <div className={styles.educationDegrees}>
              <h4 className={styles.subSectionTitle}>Academic Education</h4>
              
              <div className={`${styles.educationCard} glass`}>
                <div className={styles.educationCardHeader}>
                  <BookOpen size={16} className={styles.eduIcon} />
                  <div>
                    <h5 className={styles.eduDegree}>Postgraduate Degree, DevOps Engineering and Planning</h5>
                    <div className={styles.eduInstitution}>Faculdade VINCIT</div>
                  </div>
                  <span className={styles.eduPeriod}>2021 - 2022</span>
                </div>
                <p className={styles.eduDesc}>
                  Advanced cloud operations and DevOps engineering, covering container orchestration (Kubernetes), standardized deployment automation (CI/CD), logging infrastructure, and high-availability architecture sizing.
                </p>
              </div>

              <div className={`${styles.educationCard} glass`}>
                <div className={styles.educationCardHeader}>
                  <BookOpen size={16} className={styles.eduIcon} />
                  <div>
                    <h5 className={styles.eduDegree}>Postgraduate Degree, Object Oriented Development in Java</h5>
                    <div className={styles.eduInstitution}>Centro de Inovação VincIT - UNICIV</div>
                  </div>
                  <span className={styles.eduPeriod}>2021</span>
                </div>
                <p className={styles.eduDesc}>
                  Deep dive into design patterns, object-oriented concepts, JVM structures, thread execution profiles, and memory footprint profiling for scalable systems.
                </p>
              </div>

              <div className={`${styles.educationCard} glass`}>
                <div className={styles.educationCardHeader}>
                  <BookOpen size={16} className={styles.eduIcon} />
                  <div>
                    <h5 className={styles.eduDegree}>Bachelor&apos;s Degree, Information Technology</h5>
                    <div className={styles.eduInstitution}>Centro Universitário do Leste de Minas Gerais</div>
                  </div>
                  <span className={styles.eduPeriod}>2003 - 2006</span>
                </div>
                <p className={styles.eduDesc}>
                  Core academic curriculum in software analysis, relational database systems, network topologies, algorithms, and modular design.
                </p>
              </div>

              <div className={`${styles.educationCard} glass`}>
                <div className={styles.educationCardHeader}>
                  <BookOpen size={16} className={styles.eduIcon} />
                  <div>
                    <h5 className={styles.eduDegree}>Bachelor&apos;s Degree, Theology</h5>
                    <div className={styles.eduInstitution}>Faculdade de Teologia de Ipatinga</div>
                  </div>
                  <span className={styles.eduPeriod}>1999 - 2002</span>
                </div>
                <p className={styles.eduDesc}>
                  Structured academic studies in historical records analysis, language translation systems, and logical parsing methods, developing deep text-based troubleshooting skills.
                </p>
              </div>

              <div className={`${styles.educationCard} glass`}>
                <div className={styles.educationCardHeader}>
                  <BookOpen size={16} className={styles.eduIcon} />
                  <div>
                    <h5 className={styles.eduDegree}>Exchange Program Student</h5>
                    <div className={styles.eduInstitution}>Adolfo Camarillo High School, California (USA)</div>
                  </div>
                  <span className={styles.eduPeriod}>1998</span>
                </div>
                <p className={styles.eduDesc}>
                  Academic student exchange program developing full professional English fluency, cross-cultural team management skills, and early adaptability.
                </p>
              </div>
            </div>

            {/* Right Column: Certifications & Languages */}
            <div className={styles.educationCredentials}>
              <h4 className={styles.subSectionTitle}>Credentials & Spoken Languages</h4>
              
              <div className={`${styles.credentialsBox} glass`}>
                <h5 className={styles.credentialsBoxTitle}>
                  <Award size={18} className={styles.boxIcon} />
                  Professional Certifications
                </h5>
                <ul className={styles.credentialsList}>
                  <li>
                    <span className={styles.certCheck}>✔</span>
                    <div>
                      <div className={styles.certName}>Linguaskill English Certification</div>
                      <div className={styles.certIssuer}>Cambridge Assessment English</div>
                    </div>
                  </li>
                  <li>
                    <span className={styles.certCheck}>✔</span>
                    <div>
                      <div className={styles.certName}>Machine Learning com Python</div>
                      <div className={styles.certIssuer}>Data Science Academy / Alura</div>
                    </div>
                  </li>
                  <li>
                    <span className={styles.certCheck}>✔</span>
                    <div>
                      <div className={styles.certName}>Scrum Foundation Professional Certificate (SFPC)</div>
                      <div className={styles.certIssuer}>CertiProf</div>
                    </div>
                  </li>
                  <li>
                    <span className={styles.certCheck}>✔</span>
                    <div>
                      <div className={styles.certName}>Introdução à Ciência de Dados 2.0</div>
                      <div className={styles.certIssuer}>Data Science Academy</div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className={`${styles.credentialsBox} glass`} style={{ marginTop: "2rem" }}>
                <h5 className={styles.credentialsBoxTitle}>
                  <Languages size={18} className={styles.boxIcon} />
                  Languages Fluency
                </h5>
                <ul className={styles.languagesList}>
                  <li>
                    <div className={styles.langName}>Português</div>
                    <div className={styles.langLevel}>Native or Bilingual Proficiency</div>
                  </li>
                  <li>
                    <div className={styles.langName}>English</div>
                    <div className={styles.langLevel}>Full Professional Proficiency</div>
                  </li>
                  <li>
                    <div className={styles.langName}>Espanhol</div>
                    <div className={styles.langLevel}>Elementary Proficiency</div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Matrix */}
      <section className={styles.section} id="skills">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>05 // COMPETENCIES</span>
            <h3 className={styles.sectionTitle}>Skills Matrix</h3>
            <p className={styles.sectionDesc}>
              A comprehensive breakdown of technical proficiencies across cloud, databases, backend stacks, and agile structures.
            </p>
          </div>

          <div className={styles.skillsTabs}>
            <button 
              onClick={() => setActiveSkillsTab("all")} 
              className={`${styles.skillsTab} ${activeSkillsTab === "all" ? styles.skillsTabActive : ""}`}
              id="skill-tab-all"
            >
              ALL SKILLS
            </button>
            <button 
              onClick={() => setActiveSkillsTab("backend")} 
              className={`${styles.skillsTab} ${activeSkillsTab === "backend" ? styles.skillsTabActive : ""}`}
              id="skill-tab-backend"
            >
              BACKEND DEVELOPMENT
            </button>
            <button 
              onClick={() => setActiveSkillsTab("cloud")} 
              className={`${styles.skillsTab} ${activeSkillsTab === "cloud" ? styles.skillsTabActive : ""}`}
              id="skill-tab-cloud"
            >
              CLOUD & DEVOPS
            </button>
            <button 
              onClick={() => setActiveSkillsTab("data")} 
              className={`${styles.skillsTab} ${activeSkillsTab === "data" ? styles.skillsTabActive : ""}`}
              id="skill-tab-data"
            >
              DATABASES & MSG
            </button>
            <button 
              onClick={() => setActiveSkillsTab("misc")} 
              className={`${styles.skillsTab} ${activeSkillsTab === "misc" ? styles.skillsTabActive : ""}`}
              id="skill-tab-misc"
            >
              CERTIFICATIONS & LANGUAGES
            </button>
          </div>

          <div className={styles.skillsGrid}>
            {filteredSkills.map((skill, index) => (
              <div key={index} className={`${styles.skillCard} glass`}>
                <div className={styles.skillHeader}>
                  <span className={styles.skillName}>{skill.name}</span>
                  <span className={styles.skillIconWrapper}>{skill.icon}</span>
                </div>
                <div className={styles.skillLevelContainer}>
                  <div className={styles.skillLevelBar} style={{ width: `${skill.level}%` }}></div>
                </div>
                <div className={styles.skillMeta}>
                  <span>{skill.desc}</span>
                  <span>{skill.level}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio/Future Projects Section */}
      <section className={styles.section} id="portfolio">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionSubtitle}>06 // PLANS & PROTOTYPES</span>
            <h3 className={styles.sectionTitle}>Featured Architecture Work</h3>
            <p className={styles.sectionDesc}>
              A showcase of architectural diagrams and blueprint designs designed for banking modernization scenarios.
            </p>
          </div>

          <div className={styles.portfolioGrid}>
            {futurePortfolio.map((proj, index) => (
              <div key={index} className={`${styles.portfolioCard} glass`}>
                <span className={styles.portfolioBadge}>{proj.badge}</span>
                <h4 className={styles.portfolioTitle}>{proj.title}</h4>
                <p className={styles.portfolioDesc}>{proj.desc}</p>
                <div className={styles.portfolioTechList}>
                  {proj.techs.map((tech, techIdx) => (
                    <span key={techIdx} className={styles.portfolioTechItem}>{tech}</span>
                  ))}
                </div>
                <a href={proj.link} className={styles.portfolioLink} id={`proj-link-${index}`}>
                  VIEW BLUEPRINT SPEC <ExternalLink size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.section} id="contact">
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <div className={styles.contactInfo}>
              <span className={styles.sectionSubtitle}>07 // ESTABLISH CONNECTION</span>
              <h3 className={styles.sectionTitle}>Get In Touch</h3>
              <p>
                Are you looking to modernize legacy COBOL monoliths, scale distributed Java/Quarkus systems, or design resilient cloud systems? Let&apos;s collaborate.
              </p>
              
              <div className={styles.contactDetails}>
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}><Mail size={18} /></div>
                  <div>
                    <div className={styles.contactItemLabel}>EMAIL</div>
                    <a href="mailto:daniela.gonzaga@gmail.com" className={styles.contactItemValue} id="contact-email-link">
                      daniela.gonzaga@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}><Linkedin size={18} /></div>
                  <div>
                    <div className={styles.contactItemLabel}>LINKEDIN</div>
                    <a 
                      href="https://www.linkedin.com/in/dani-coronel" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={styles.contactItemValue}
                      id="contact-linkedin-link"
                    >
                      linkedin.com/in/dani-coronel
                    </a>
                  </div>
                </div>

                <div className={styles.contactItem}>
                  <div className={styles.contactIcon}><Github size={18} /></div>
                  <div>
                    <div className={styles.contactItemLabel}>GITHUB PORTFOLIO</div>
                    <a 
                      href="https://github.com/dgrcoronel" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={styles.contactItemValue}
                      id="contact-github-link"
                    >
                      github.com/dgrcoronel
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleContactSubmit} className={`${styles.contactForm} glass`} id="contact-form">
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-name">NAME</label>
                <input
                  type="text"
                  id="contact-name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className={styles.formInput}
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-email">EMAIL</label>
                <input
                  type="email"
                  id="contact-email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. john@enterprise.com"
                  className={styles.formInput}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-message">MESSAGE</label>
                <textarea
                  id="contact-message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your architecture requirements..."
                  className={`${styles.formInput} styles.formTextarea`}
                  required
                ></textarea>
              </div>

              <button type="submit" className={styles.submitBtn} id="contact-submit-btn">
                SEND CONNECTION PACKET <Send size={16} />
              </button>

              {formSubmitted && (
                <div style={{ 
                  color: "var(--accent-cyan)", 
                  fontFamily: "var(--font-mono)", 
                  fontSize: "0.8rem", 
                  textAlign: "center",
                  marginTop: "1rem" 
                }}>
                  SUCCESS: Connection packet dispatched!
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerContent}>
            <div className={styles.footerText}>
              © {new Date().getFullYear()} DANIELA CORONEL. ALL RIGHTS RESERVED. SECURE TERMINAL ACTIVE.
            </div>
            <div className={styles.footerSocials}>
              <a href="https://github.com/dgrcoronel" target="_blank" rel="noopener noreferrer" className={styles.footerSocialLink} id="footer-github-link">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/dani-coronel" target="_blank" rel="noopener noreferrer" className={styles.footerSocialLink} id="footer-linkedin-link">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
