import coreflow from '../../assets/projects/coreflow-crm.png'
import campuscore from '../../assets/projects/campuscore.png'
import stockpilot from '../../assets/projects/stockpilot.png'
import jobsphere from '../../assets/projects/jobsphere.png'

const projects = [
  {
    title: 'CoreFlow CRM',
    type: 'Multi-tenant SaaS',
    description: 'A production-ready CRM with company workspaces, role-based access, contacts, deals, tasks, billing, and audit logs.',
    image: coreflow,
    stack: ['Laravel 13', 'PostgreSQL', 'Bootstrap'],
    live: 'https://coreflow-crm-demo.onrender.com',
    source: 'https://github.com/zweshinnthanthtun256-cloud/multi_tenant',
  },
  {
    title: 'CampusCore',
    type: 'Student management system',
    description: 'A university operations platform for admissions, students, teachers, courses, attendance, grading, finance, and reports.',
    image: campuscore,
    stack: ['Laravel 12', 'Vue 3', 'PostgreSQL'],
    privateProject: true,
  },
  {
    title: 'StockPilot',
    type: 'Inventory platform',
    description: 'Warehouse and inventory workflows for purchases, transfers, orders, stock alerts, reporting, and access control.',
    image: stockpilot,
    stack: ['React 19', 'Laravel 13', 'MySQL'],
    source: 'https://github.com/zweshinnthanthtun256-cloud/Stock-Pilot',
  },
  {
    title: 'JobSphere',
    type: 'Recruitment platform',
    description: 'A role-aware job portal for candidates, employers, and administrators with applications, interviews, and recommendations.',
    image: jobsphere,
    stack: ['Laravel 12', 'React 19', 'PostgreSQL'],
    live: 'https://jobsphere-demo.onrender.com',
    source: 'https://github.com/zweshinnthanthtun256-cloud/Job-Portal-System',
  },
]

export default function Projects() {
  return (
    <section className="container px-4 py-20" id="projects">
      <h2 className="text-center text-[36px] text-slate-100 font-bold" data-aos="fade-right">Projects</h2>
      <span className="block text-center text-[16px] mb-14 font-medium text-violet-400" data-aos="fade-left">Most recent work</span>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-[1050px] mx-auto">
        {projects.map((project, index) => (
          <article
            key={project.title}
            className="group overflow-hidden rounded-[20px] border border-violet-500/20 bg-white/[0.04] shadow-[0_0_35px_rgba(139,92,246,0.10)] transition duration-500 hover:-translate-y-2 hover:border-violet-500/50 hover:shadow-[0_0_48px_rgba(139,92,246,0.22)]"
            data-aos="fade-up"
            data-aos-delay={index * 90}
          >
            <div className="h-[245px] overflow-hidden border-b border-violet-500/15 bg-[#0f1528]">
              <img className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.035]" src={project.image} alt={`${project.title} interface`} loading="lazy" />
            </div>
            <div className="p-7">
              <span className="text-[12px] font-semibold uppercase tracking-[.12em] text-cyan-400">{project.type}</span>
              <h3 className="mt-2 text-[24px] font-bold text-slate-100">{project.title}</h3>
              <p className="mt-3 min-h-[72px] text-[14px] leading-6 text-slate-400">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map(item => <span key={item} className="rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1 text-[11px] text-violet-300">{item}</span>)}
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.live && <a className="rounded-lg bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-2 text-[13px] font-semibold text-white transition hover:shadow-[0_0_24px_rgba(139,92,246,.45)]" href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a>}
                {project.source && <a className="rounded-lg border border-slate-600 px-4 py-2 text-[13px] font-medium text-slate-300 transition hover:border-cyan-400 hover:text-cyan-300" href={project.source} target="_blank" rel="noreferrer">GitHub ↗</a>}
                {project.privateProject && <span className="rounded-lg border border-slate-700 px-4 py-2 text-[13px] text-slate-500">Private project</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
