import { useState } from 'react'
import { FiArrowDownRight, FiArrowUpRight, FiCode, FiDatabase, FiGithub, FiLayers, FiLinkedin, FiMenu, FiX } from 'react-icons/fi'
import portrait from './assets/Linkedin1.png'
import coreflow from './assets/projects/coreflow-crm.png'
import campuscore from './assets/projects/campuscore.png'
import stockpilot from './assets/projects/stockpilot.png'
import jobsphere from './assets/projects/jobsphere.png'
import './App.css'

const github = 'https://github.com/zweshinnthanthtun256-cloud'
const linkedin = 'https://www.linkedin.com/in/zwe-shin-thant-htun-4937662aa/'
const email = 'zweshinnthanthtun256@gmail.com'

const projects = [
  { title: 'CoreFlow CRM', label: 'Multi-tenant SaaS', image: coreflow, featured: true, text: 'A workspace CRM for teams managing contacts, deals, tasks, approvals, billing, and audit history.', stack: 'Laravel · PostgreSQL · Bootstrap', url: 'https://coreflow-crm-demo.onrender.com' },
  { title: 'CampusCore', label: 'Student management', image: campuscore, text: 'Academic operations across admissions, attendance, grading, finance, and role-based dashboards.', stack: 'Laravel · Vue · PostgreSQL' },
  { title: 'StockPilot', label: 'Inventory platform', image: stockpilot, text: 'Stock movement, warehouse controls, purchasing, transfers, and actionable low-stock reporting.', stack: 'React · Laravel · MySQL', url: 'https://github.com/zweshinnthanthtun256-cloud/Stock-Pilot' },
  { title: 'JobSphere', label: 'Recruitment platform', image: jobsphere, text: 'A role-aware hiring flow for candidates, employers, applications, interviews, and recommendations.', stack: 'React · Laravel · PostgreSQL', url: 'https://jobsphere-demo.onrender.com' },
]

const capabilities = [
  { icon: FiCode, title: 'Product interfaces', body: 'Responsive frontends that make dense business workflows easy to understand and use.', tools: 'React, Vue, JavaScript, TypeScript' },
  { icon: FiLayers, title: 'Application logic', body: 'Secure APIs, validation, permissions, and workflows that support real day-to-day operations.', tools: 'Laravel, PHP, Java, Spring Boot' },
  { icon: FiDatabase, title: 'Reliable data', body: 'Structured relational data, queries, and integrations designed for dependable decisions.', tools: 'MySQL, PostgreSQL, SQL' },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#top" onClick={closeMenu}>zwe<span>.dev</span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">{menuOpen ? <FiX /> : <FiMenu />}</button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#approach" onClick={closeMenu}>Approach</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
        <a className="resume-link" href="/ZSTHCV.pdf" target="_blank" rel="noreferrer">Resume <FiArrowUpRight /></a>
      </header>

      <main id="top">
        <section className="hero page-width">
          <div className="hero-copy">
            <p className="kicker"><i /> FULL-STACK DEVELOPER / MYANMAR</p>
            <h1>I build software that makes <em>work feel clear.</em></h1>
            <p className="hero-intro">I’m Zwe Shin Thant Htun, a full-stack developer working across interfaces, application logic, and data. I turn complicated processes into reliable web products.</p>
            <div className="hero-actions"><a className="button button-solid" href="#work">See selected work <FiArrowDownRight /></a><a className="button button-text" href={`mailto:${email}`}>Start a conversation <FiArrowUpRight /></a></div>
            <div className="availability"><span>Currently</span><strong>Full-Stack Developer at AYA Bank</strong><b>Available for the right opportunity</b></div>
          </div>
          <div className="hero-visual">
            <div className="portrait-note">01 / PROFILE</div>
            <div className="portrait-wrap"><img src={portrait} alt="Zwe Shin Thant Htun" /><div className="portrait-card"><span>From interface</span><strong>to dependable data.</strong></div></div>
            <p className="portrait-caption">Building with care, context, and a sharp eye for the people using the product.</p>
          </div>
        </section>

        <section className="proof-strip"><div className="page-width proof-grid"><span>PRODUCT-MINDED ENGINEERING</span><p>Front end <b>+</b> back end <b>+</b> data</p><span>REACT · VUE · LARAVEL · SQL</span></div></section>

        <section id="work" className="section page-width">
          <div className="section-lead"><p className="eyebrow">01 / SELECTED WORK</p><h2>Systems designed for people doing real work.</h2><p>I like projects with real constraints: different user roles, approvals, data rules, and workflows that need to stay understandable.</p></div>
          <div className="project-grid">
            {projects.map((project, index) => <article className={`project-card ${project.featured ? 'project-featured' : ''}`} key={project.title}>
              <div className="project-image"><img src={project.image} alt={`${project.title} interface`} /><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="project-content"><p className="eyebrow">{project.label}</p><h3>{project.title}</h3><p>{project.text}</p><footer><span>{project.stack}</span>{project.url ? <a href={project.url} target="_blank" rel="noreferrer">View project <FiArrowUpRight /></a> : <span className="private-label">Private project</span>}</footer></div>
            </article>)}
          </div>
        </section>

        <section id="approach" className="section section-approach"><div className="page-width"><div className="section-lead compact"><p className="eyebrow">02 / HOW I WORK</p><h2>A steady path from problem to product.</h2></div><div className="flow-grid"><article><b>01</b><h3>Understand the workflow</h3><p>Start with the users, the decisions they make, and the information they need at each step.</p></article><article><b>02</b><h3>Build the useful parts</h3><p>Create the interface, API, and data model as one connected system rather than separate pieces.</p></article><article><b>03</b><h3>Make it dependable</h3><p>Handle roles, validation, states, and edge cases so the product stays clear under real use.</p></article></div></div></section>

        <section id="about" className="section page-width about-section"><div className="about-copy"><p className="eyebrow">03 / ABOUT</p><h2>Comfortable across the stack. Focused on the outcome.</h2><p>I’m a fourth-year Computer Science student at West Yangon Technological University, and I work as a Full-Stack Developer at AYA Bank. I care about the details that make software trustworthy: clear user flows, thoughtful permissions, accurate data, and interfaces that don’t ask users to think too hard.</p><a className="inline-link" href="/ZSTHCV.pdf" target="_blank" rel="noreferrer">Read my resume <FiArrowUpRight /></a></div><div className="capability-list">{capabilities.map(({ icon: Icon, title, body, tools }) => <article key={title}><Icon /><div><h3>{title}</h3><p>{body}</p><span>{tools}</span></div></article>)}</div></section>

        <section id="contact" className="contact-section"><div className="page-width contact-inner"><div><p className="eyebrow">04 / CONTACT</p><h2>Have a product that needs a careful builder?</h2><p>I’m always open to discussing full-stack roles and focused web product work.</p></div><div className="contact-actions"><a className="email-link" href={`mailto:${email}`}>{email}<FiArrowUpRight /></a><div><a href={linkedin} target="_blank" rel="noreferrer"><FiLinkedin /> LinkedIn</a><a href={github} target="_blank" rel="noreferrer"><FiGithub /> GitHub</a></div></div></div></section>
      </main>

      <footer className="footer page-width"><span>© {new Date().getFullYear()} Zwe Shin Thant Htun</span><span>Designed and built with intention.</span></footer>
    </div>
  )
}
