import "./index.css";
import { useState, useEffect, useRef } from "react";
import rachithaImg from "./assets/rachitha.jpg";
import ContactForm from "./ContactForm";
import ReactGA from "react-ga4";

/* ── Scroll-reveal hook ── */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("revealed");
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showContact, setShowContact] = useState(false);

  useReveal();

  // ── Google Analytics: pageview on load ──
  useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: "/", title: "Portfolio Home" });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home","about","skills","projects","experience","education","contact"];
      const scrollPos = window.scrollY + 100;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const { offsetTop, offsetHeight } = el;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(s);
            // ── Track section views in GA ──
            ReactGA.event({ category: "Navigation", action: "Section View", label: s });
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["home","about","skills","projects","experience","education","contact"];

  return (
    <div className="page">

      {/* ═══ NAVBAR ═══ */}
      <nav className="navbar">
        <div className="container nav-inner">
          <div className="logo">
            <span className="logo-accent">R</span>achitha
            <span className="logo-accent"> A</span>charya
          </div>

          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <i className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"}`}></i>
          </button>

          <ul className={`nav-links ${mobileMenuOpen ? "active" : ""}`}>
            {navLinks.map((s) => (
              <li key={s}>
                <a
                  href={`#${s}`}
                  className={activeSection === s ? "active" : ""}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* ═══ HERO ═══ */}
      <section id="home" className="section hero">
        <div className="container hero-grid">

          <div className="hero-left">
            <div className="hero-pill">
              <span className="pulse-dot"></span>
              Jr Software Developer · Data Science &amp; Machine Learning
            </div>

            <h1 className="hero-title">
              Hi, I'm{" "}
              <span className="hero-name">Rachitha Acharya</span>
            </h1>

            <p className="hero-subtitle">
              Motivated Software Developer specializing in Data Science and Machine Learning,
              delivering <span className="highlight">15+ ML projects</span> with{" "}
               across
              healthcare, agriculture, and enterprise domains.
            </p>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">15+</div>
                <div className="stat-label">ML Projects</div>
              </div>
              
              <div className="stat-item">
                <div className="stat-number">100%</div>
                <div className="stat-label">Dedication</div>
              </div>
            </div>

            <div className="hero-actions">
              <a href="#projects" className="btn primary">
                <span>View Projects</span>
              </a>
              <a
                href="/Rachitha_R_Acharya_Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn secondary"
                onClick={() => ReactGA.event({ category: "Engagement", action: "Resume Download" })}
              >
                <span>View Resume</span>
              </a>
            </div>

            <div className="social-links">
              <a href="https://github.com/rachithacharya" target="_blank" rel="noreferrer" aria-label="GitHub">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="https://linkedin.com/in/rachitha-acharya-44253a255" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin"></i>
              </a>
              <a href="mailto:rachithacharya18@gmail.com" aria-label="Email">
                <i className="fa-solid fa-envelope"></i>
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="profile-card float-card">
              <img
                src={rachithaImg}
                alt="Rachitha Acharya"
                className="profile-img profile-img-small"
              />
              <div className="profile-overlay">
                <div className="profile-info">
                  <div className="info-item">
                    <i className="fa-solid fa-location-dot"></i>
                    <span>Mangalore, Karnataka</span>
                  </div>
                  <div className="info-item">
                    <i className="fa-solid fa-briefcase"></i>
                    <span>Open to opportunities</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section id="about" className="section section-alt">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">About Me</span>
            <h2 className="section-title">Who I am</h2>
            <div className="title-underline"></div>
          </div>

          <div className="about-content">
            <p className="about-text" data-reveal data-delay="1">
              Hi, I'm Rachitha Acharya, a passionate Software Developer from Mangalore, Karnataka.
              Currently working as a Jr Software Developer specializing in Data Science &amp;
              Machine Learning at Accolade Tech Solution Private Limited since September 2023.
            </p>
            <p className="about-text" data-reveal data-delay="2">
              Skilled in Python, SQL, Pandas, NumPy, Scikit-learn, Tableau, Power BI, RAG systems,
              and LLaMA 3.1 — with strong capabilities in predictive analytics, data preprocessing,
              visualization, and model development. Known for analytical thinking, problem-solving,
              and transforming data into actionable insights.
            </p>

            <div className="about-highlights">
              {[
                { icon: "fa-solid fa-lightbulb", title: "Problem Solver", desc: "Turning business questions into actionable data insights", delay: "1" },
                { icon: "fa-solid fa-chart-line", title: "Data Storyteller", desc: "Creating compelling visualizations that drive decisions", delay: "2" },
                { icon: "fa-solid fa-rocket", title: "Continuous Learner", desc: "Always exploring new tools and methodologies", delay: "3" },
              ].map((c) => (
                <div key={c.title} className="highlight-card" data-reveal="scale" data-delay={c.delay}>
                  <div className="highlight-icon"><i className={c.icon}></i></div>
                  <h4>{c.title}</h4>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SKILLS ═══ */}
      <section id="skills" className="section">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">Technical Skills</span>
            <h2 className="section-title">What I work with</h2>
            <div className="title-underline"></div>
          </div>

          <div className="skills-container" data-reveal>
            {[
              {
                icon: "fa-brands fa-python",
                title: "Programming Languages",
                skills: [
                  { icon: "fa-brands fa-python", label: "Python" },
                  { label: "PHP" },
                ],
              },
              {
                icon: "fa-solid fa-database",
                title: "Data Tools",
                skills: [
                  { label: "SQL" }, { label: "Excel (Advanced)" },
                  { label: "Power BI" }, { label: "Tableau" },
                ],
              },
              {
                icon: "fa-solid fa-brain",
                title: "Frameworks & Libraries",
                skills: ["Flask","Streamlit","Gradio","TensorFlow","Pandas","NumPy","Seaborn","Matplotlib","Keras","Scikit-learn"].map(l => ({ label: l })),
              },
              {
                icon: "fa-solid fa-screwdriver-wrench",
                title: "Tools & Technologies",
                skills: ["Web Application Development","Databases","Computer Vision","Image Processing","Data Analysis","Data Visualization","Machine Learning","Artificial Intelligence","Ollama","LangChain","FAISS Vector Store"].map(l => ({ label: l })),
              },
              {
                icon: "fa-solid fa-diagram-project",
                title: "ML Techniques",
                skills: ["Deep Learning","Natural Language Processing","CNN","RNN","LSTM","Random Forest","Decision Tree","SVM","XGBoost","RAG","LLaMA 3.1"].map(l => ({ label: l })),
              },
            ].map((cat) => (
              <div key={cat.title} className="skill-category">
                <h3 className="category-title">
                  <i className={cat.icon}></i> {cat.title}
                </h3>
                <div className="skill-items">
                  {cat.skills.map((s) => (
                    <div key={s.label} className="skill-badge">
                      {s.icon && <i className={s.icon}></i>}
                      {s.label}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ PROJECTS ═══ */}
      <section id="projects" className="section section-alt">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">Featured Projects</span>
            <h2 className="section-title">Selected work</h2>
            <div className="title-underline"></div>
            <p className="section-subtitle">
              End-to-end data science projects across healthcare, agriculture, and enterprise domains.
            </p>
          </div>

          <div className="projects-grid">
            {/* Project 1 */}
            <article className="project-card" data-reveal data-delay="1">
              <div className="project-header">
                <div className="project-icon healthcare">
                  <i className="fa-solid fa-building"></i>
                </div>
                <span className="project-tag eda">Government System</span>
              </div>
              <h3 className="project-title">State-Level Dental Council Management Systems</h3>
              <p className="project-desc">
                Developed end-to-end council management systems including appointment slot management,
                role-based access control, analytics dashboards, and Excel/PDF export.
              </p>
              <div className="project-metrics">
                <div className="metric">
                  <span className="metric-label">Type</span>
                  <span className="metric-value">Gov System</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Status</span>
                  <span className="metric-value">Production</span>
                </div>
              </div>
              <div className="project-tech">
                {["PHP","MySQL","Role-Based Access","Reporting"].map(t => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>
            </article>

            {/* Project 2 */}
            <article className="project-card" data-reveal data-delay="2">
              <div className="project-header">
                <div className="project-icon nlp">
                  <i className="fa-solid fa-robot"></i>
                </div>
                <span className="project-tag ml">AI &amp; NLP</span>
              </div>
              <h3 className="project-title">Retrieval-Augmented Generation (RAG) Chatbot</h3>
              <p className="project-desc">
                Built a RAG chatbot using LLaMA 3.1 on the Ollama framework, enabling intelligent,
                context-aware responses from custom knowledge bases via FAISS and LangChain.
              </p>
              <div className="project-metrics">
                <div className="metric">
                  <span className="metric-label">Type</span>
                  <span className="metric-value">AI Chatbot</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Model</span>
                  <span className="metric-value">LLaMA 3.1</span>
                </div>
              </div>
              <div className="project-tech">
                {["LLaMA 3.1","Ollama","LangChain","FAISS","RAG"].map(t => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>
            </article>

            {/* Project 3 */}
            <article className="project-card" data-reveal data-delay="3">
              <div className="project-header">
                <div className="project-icon healthcare">
                  <i className="fa-solid fa-heart-pulse"></i>
                </div>
                <span className="project-tag ml">ML Models</span>
              </div>
              <h3 className="project-title">Domain-Specific Machine Learning Implementations</h3>
              <p className="project-desc">
                Developed and deployed ML models for disease detection, crop health monitoring,
                and predictive analytics — 15+ projects, 4 full end-to-end deployments.
              </p>
              <div className="project-metrics">
                <div className="metric">
                  <span className="metric-label">Projects</span>
                  <span className="metric-value">15+</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Deployed</span>
                  <span className="metric-value">4 E2E</span>
                </div>
              </div>
              <div className="project-tech">
                {["Python","TensorFlow","Scikit-learn","Pandas","ML Pipeline"].map(t => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>
            </article>

            {/* Project 4 */}
            <article className="project-card" data-reveal data-delay="4">
              <div className="project-header">
                <div className="project-icon nlp">
                  <i className="fa-solid fa-video"></i>
                </div>
                <span className="project-tag eda">Web Development</span>
              </div>
              <h3 className="project-title">Clipzo.in — Videography Platform</h3>
              <p className="project-desc">
                Designed and implemented a videography scheduling platform enabling portfolio
                uploads, client bookings, and project management.
              </p>
              <div className="project-metrics">
                <div className="metric">
                  <span className="metric-label">Type</span>
                  <span className="metric-value">Web App</span>
                </div>
                <div className="metric">
                  <span className="metric-label">Status</span>
                  <span className="metric-value">Live</span>
                </div>
              </div>
              <div className="project-tech">
                {["PHP","phpMyAdmin","MySQL","Web"].map(t => (
                  <span key={t} className="tech-pill">{t}</span>
                ))}
              </div>
              <div className="project-links">
                <a href="https://clipzo.in" target="_blank" rel="noreferrer" className="project-link">
                  View Live Site <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </article>
          </div>

          <div className="cta-section" data-reveal>
            <p>Want to see more projects?</p>
            <a href="https://github.com/rachithacharya" target="_blank" rel="noreferrer" className="btn primary"
            onClick={() => ReactGA.event({ category: "Engagement", action: "GitHub Visit", label: "CTA Section" })}>
              <i className="fa-brands fa-github"></i>
              <span>Visit GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* ═══ EXPERIENCE ═══ */}
      <section id="experience" className="section">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">Professional Experience</span>
            <h2 className="section-title">Work history</h2>
            <div className="title-underline"></div>
          </div>

          <div className="timeline">
            <div className="timeline-item" data-reveal>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>Jr Software Developer — Data Science &amp; Machine Learning</h4>
                <p className="timeline-meta">
                  <i className="fa-solid fa-building"></i>
                  Accolade Tech Solution Pvt. Ltd., Mangalore
                  &nbsp;·&nbsp;
                  <i className="fa-solid fa-calendar"></i>
                  Sep 2023 – Present
                </p>
                <ul className="experience-list">
                  <li>Designed and implemented ML solutions across healthcare, agriculture, analytics, and multiple domains.</li>
                  <li>Supported early disease detection, crop health monitoring, predictive analytics, and workflow automation.</li>
                  <li>Successfully delivered 15+ ML projects including 4 full end-to-end model implementations.</li>
                  <li>Built a RAG chatbot using LLaMA 3.1 on Ollama for intelligent, context-aware responses.</li>
                  <li>Delivered government council projects with appointment management, reporting, and role-based access control.</li>
                  <li>Actively involved in system maintenance and ongoing enhancements.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ EDUCATION ═══ */}
      <section id="education" className="section section-alt">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">Education &amp; Learning</span>
            <h2 className="section-title">Academic background</h2>
            <div className="title-underline"></div>
          </div>

          <div className="timeline">

            {/* MCA */}
            <div className="timeline-item" data-reveal>
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>Master of Computer Applications · Data Science</h4>
                <p className="timeline-meta">
                  <i className="fa-solid fa-university"></i>
                  Jain (Deemed-to-be University)
                  &nbsp;·&nbsp;
                  <i className="fa-solid fa-calendar"></i>
                  May 2024 – Present
                </p>
                <p className="timeline-desc">
                  Pursuing advanced studies in Data Science with focus on machine learning,
                  statistical analysis, and data-driven solutions.
                </p>
                <div className="timeline-skills">
                  <span>Data Science</span>
                  <span>Machine Learning</span>
                  <span>Advanced Analytics</span>
                </div>
              </div>
            </div>

            {/* BCA */}
            <div className="timeline-item" data-reveal data-delay="1">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>Bachelor of Computer Applications</h4>
                <p className="timeline-meta">
                  <i className="fa-solid fa-university"></i>
                  SDM College of Business Management
                  &nbsp;·&nbsp;
                  <i className="fa-solid fa-calendar"></i>
                  Sep 2020 – Jul 2023
                </p>
                <p className="timeline-desc">
                  Completed undergraduate studies in Computer Applications, building a strong
                  foundation in programming, databases, and software development.
                </p>
                <div className="timeline-skills">
                  <span>Computer Science</span>
                  <span>Programming</span>
                  <span>Database Systems</span>
                </div>
              </div>
            </div>

            {/* PUC */}
            <div className="timeline-item" data-reveal data-delay="2">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>Pre-University Course (PUC) · Science (PCMC)</h4>
                <p className="timeline-meta">
                  <i className="fa-solid fa-school"></i>
                  Frealkted Paduva PU College, Nanthoor
                  &nbsp;·&nbsp;
                  <i className="fa-solid fa-calendar"></i>
                  2018 – 2020
                </p>
                <p className="timeline-desc">
                  Completed PUC with Science stream specializing in Physics, Chemistry,
                  Mathematics, and Computer Science (PCMC).
                </p>
                <div className="timeline-skills">
                  <span>Physics</span>
                  <span>Chemistry</span>
                  <span>Mathematics</span>
                  <span>Computer Science</span>
                </div>
              </div>
            </div>

            {/* School */}
            <div className="timeline-item" data-reveal data-delay="3">
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <h4>LKG to Class 10 — Primary &amp; Secondary Schooling</h4>
                <p className="timeline-meta">
                  <i className="fa-solid fa-school"></i>
                  Navachethan English Medium Higher Primary School, Neermarga
                  &nbsp;·&nbsp;
                  <i className="fa-solid fa-calendar"></i>
                  Till 2018
                </p>
                <p className="timeline-desc">
                  Completed foundational schooling from LKG through Class 10 at Navachethan
                  English Medium Higher Primary School, Neermarga — building core academic
                  fundamentals and critical thinking from an early age.
                </p>
                <div className="timeline-skills">
                  <span>English Medium</span>
                  <span>SSLC</span>
                  <span>Neermarga</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ═══ WORKSHOPS ═══ */}
      <section id="workshops" className="section">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">Workshops &amp; Activities</span>
            <h2 className="section-title">Teaching &amp; outreach</h2>
            <div className="title-underline"></div>
          </div>

          <div className="workshops-content">
            <div className="workshop-item" data-reveal data-delay="1">
              <div className="workshop-icon">
                <i className="fa-solid fa-users"></i>
              </div>
              <div className="workshop-details">
                <h4>Mentored Workshops</h4>
                <p>Mentored and conducted technical workshops across multiple engineering colleges on Python, AI, and Data Science tools, helping students build real-world problem-solving skills.</p>
              </div>
            </div>

            <div className="workshop-item" data-reveal data-delay="2">
              <div className="workshop-icon">
                <i className="fa-solid fa-laptop-code"></i>
              </div>
              <div className="workshop-details">
                <h4>University-Level Workshops</h4>
                <p>Organized and led university-level workshops on PHP and MySQL, delivering practical hands-on training to large student groups.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="contact" className="section contact-section">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">Contact</span>
            <h2 className="section-title">Let's connect</h2>
            <div className="title-underline"></div>
            <p className="section-subtitle">
              Have a project in mind or want to discuss opportunities? I'd love to hear from you.
            </p>
          </div>

          <div className="contact-wrapper">
            <div className="contact-left-side" data-reveal="left">
              <div className="contact-decorative">
                <div className="contact-icon-large">
                  <i className="fa-solid fa-handshake"></i>
                </div>
                <p className="contact-message">
                  "Let's work together to turn your data into insights."
                </p>
              </div>
            </div>

            <div className="contact-right-side" data-reveal="right">
              <div className="contact-options">

                <a
                  href="mailto:rachithacharya18@gmail.com?subject=Portfolio Inquiry"
                  className="contact-option-card email-card"
                  onClick={() => ReactGA.event({ category: "Contact", action: "Email Click" })}
                >
                  <div className="contact-option-icon">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div className="contact-option-content">
                    <h3>Email Me</h3>
                    <p>rachithacharya18@gmail.com</p>
                    <span className="contact-action">
                      Send email <i className="fa-solid fa-arrow-right"></i>
                    </span>
                  </div>
                </a>

                <a
                  href="https://wa.me/918792235863?text=Hi%20Rachitha,%20I%20came%20across%20your%20portfolio..."
                  target="_blank"
                  rel="noreferrer"
                  className="contact-option-card whatsapp-card"
                  onClick={() => ReactGA.event({ category: "Contact", action: "WhatsApp Click" })}
                >
                  <div className="contact-option-icon">
                    <i className="fa-brands fa-whatsapp"></i>
                  </div>
                  <div className="contact-option-content">
                    <h3>WhatsApp</h3>
                    <span className="contact-action">
                      Message me <i className="fa-solid fa-arrow-right"></i>
                    </span>
                  </div>
                </a>

                <button
                  className="contact-option-card form-card"
                  onClick={() => {
                    setShowContact(true);
                    ReactGA.event({ category: "Contact", action: "Open Contact Form" });
                  }}
                >
                  <div className="contact-option-icon">
                    <i className="fa-solid fa-paper-plane"></i>
                  </div>
                  <div className="contact-option-content">
                    <h3>Contact Form</h3>
                    <p>Send a detailed message</p>
                    <span className="contact-action">
                      Open form <i className="fa-solid fa-arrow-right"></i>
                    </span>
                  </div>
                </button>

              </div>

              <div className="social-connect-footer">
                <p>Or connect on social media</p>
                <div className="social-icons-footer">
                  <a href="https://github.com/rachithacharya" target="_blank" rel="noreferrer" className="social-icon-footer">
                    <i className="fa-brands fa-github"></i>
                  </a>
                  <a href="https://linkedin.com/in/rachitha-acharya-44253a255" target="_blank" rel="noreferrer" className="social-icon-footer">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="footer">
        <div className="container footer-content">
          <p>© {new Date().getFullYear()} Rachitha Acharya</p>
          <div className="footer-links">
            <a href="#home">Back to top <i className="fa-solid fa-arrow-up"></i></a>
          </div>
        </div>
      </footer>

      {/* ═══ CONTACT MODAL ═══ */}
      {showContact && (
        <ContactForm onClose={() => setShowContact(false)} />
      )}

    </div>
  );
}

export default App;
