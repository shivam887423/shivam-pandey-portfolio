"use client";

import { useState } from "react";

const skills = [
  ["▥", "Power BI & DAX", "Executive dashboards, KPI scorecards, advanced measures, RLS and report optimisation."],
  ["◈", "Microsoft Fabric", "Lakehouse, Warehouse, semantic models and modern analytics foundations."],
  ["⌘", "SQL & Data Modelling", "Advanced SQL, star schema, joins, CTEs, views and query tuning."],
  ["⇄", "ETL & Integration", "Power Query, Azure Data Factory, ERP integration and data pipelines."],
  ["⌁", "Automation", "Power Automate, repeatable reporting workflows and process improvement."],
  ["✳", "AI Solutions", "Practical AI use cases and Copilot Studio-enabled experiences."],
  ["▤", "Analytics", "Python, Pandas, NumPy, Excel and analytical problem-solving."],
  ["◎", "Delivery & Consulting", "Requirements discovery, stakeholder alignment, validation and enablement."]
];

const projects = [
  {
    no: "01 / INVESTMENT ANALYTICS",
    type: "POWER BI",
    title: "Portfolio & Investment Management",
    desc: "A reporting solution bringing portfolio performance, investment pipeline and financial KPIs into a unified view for stakeholder decision-making.",
    tags: ["Power BI", "DAX", "SQL", "Semantic Models"]
  },
  {
    no: "02 / FINANCE & ERP",
    type: "DATA INTEGRATION",
    title: "Enterprise Financial Reporting",
    desc: "ERP and business data integration for consistent reporting across revenue, costs, profitability and management KPIs, supported by automated workflows.",
    tags: ["Oracle NetSuite", "Azure Data Factory", "Power Query", "Power BI"]
  },
  {
    no: "03 / COMMERCIAL REAL ESTATE",
    type: "KPI REPORTING",
    title: "Commercial Performance Dashboard",
    desc: "Financial, leasing, occupancy and operational indicators structured into a management reporting experience for asset performance monitoring.",
    tags: ["Star Schema", "DAX", "KPI Design", "Power BI"]
  },
  {
    no: "04 / OPERATIONS",
    type: "AUTOMATION",
    title: "Workforce & Operations Analytics",
    desc: "Interactive reporting for timesheets, attendance, resource utilisation and task tracking, with repeatable data preparation workflows.",
    tags: ["SQL", "Power Query / M", "Excel", "Power BI"]
  }
];

const roles = [
  {
    date: "APRIL 2026 — PRESENT",
    title: "Consultant · Preferred Square Analytics Pvt. Ltd.",
    desc: "Leading end-to-end BI delivery, designing enterprise semantic models, advanced DAX and Power Query solutions, ERP integrations and performance improvements across portfolio, investment, commercial, strategy and operations."
  },
  {
    date: "APRIL 2025 — APRIL 2026",
    title: "Senior Power BI Developer · Preferred Square Analytics Pvt. Ltd.",
    desc: "Delivered enterprise dashboards, financial and operational KPI reporting, data modelling, SQL transformations and reporting optimisation for real estate clients."
  },
  {
    date: "NOVEMBER 2023 — APRIL 2025",
    title: "Power BI Developer · Preferred Square Analytics Pvt. Ltd.",
    desc: "Developed operational dashboards, automated ERP reporting, built SQL and Power Query transformations, and improved recurring reporting workflows."
  }
];

const services = [
  ["01 / ANALYTICS", "BI & Dashboards", "Power BI dashboards, KPI frameworks, executive reporting and self-service analytics."],
  ["02 / DATA", "Data & Integration", "SQL, data modelling, ETL workflows, ERP integration and Microsoft Fabric solutions."],
  ["03 / AUTOMATION", "Process Automation", "Reporting automation, workflow improvement and practical AI-enabled use cases."],
  ["04 / CONSULTING", "Technology Consulting", "Requirements discovery, solution planning, technical guidance and delivery support."]
];

function SectionTitle({ eyebrow, title, copy }: { eyebrow: string; title: React.ReactNode; copy: string }) {
  return (
    <div className="sectionHead">
      <div><div className="eyebrow">{eyebrow}</div><h2>{title}</h2></div>
      <p>{copy}</p>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="topbar">
        <div className="wrap nav">
          <a className="brand" href="#home" onClick={closeMenu}>SHIVAM<span>.</span>PANDEY</a>
          <button className="menuButton" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          <nav className={menuOpen ? "navlinks open" : "navlinks"}>
            {["About", "Expertise", "Selected Work", "Experience", "Services", "Contact"].map((item) => (
              <a key={item} href={`#${item === "Selected Work" ? "work" : item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
            ))}
          </nav>
          <a className="navcta" href="mailto:shivampd09@gmail.com">LET&apos;S TALK ↗</a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="wrap heroGrid">
            <div>
              <div className="eyebrow">INDEPENDENT CONSULTANT · BI · DATA · AUTOMATION</div>
              <h1>Turning data<br />into <em>decisions.</em></h1>
              <p className="lead">I’m Shivam Pandey — a BI and data consultant helping businesses turn complex data into clear insights, reliable reporting and smarter operations.</p>
              <div className="actions">
                <a className="btn primary" href="#work">EXPLORE MY WORK ↗</a>
                <a className="btn secondary" href="mailto:shivampd09@gmail.com">START A CONVERSATION</a>
              </div>
            </div>
            <aside className="heroNote">
              <div className="eyebrow">THE FOCUS</div>
              <div className="big">Data<span>.</span><br />Clarity<span>.</span><br />Impact<span>.</span></div>
              <p>Practical analytics solutions built around the decisions that matter.</p>
              <div className="miniStats">
                <div><strong>3+ years</strong><small>BI & analytics experience</small></div>
                <div><strong>End-to-end</strong><small>From data to delivery</small></div>
              </div>
            </aside>
          </div>
        </section>

        <div className="strip"><div className="wrap"><b>Power BI</b><span>Microsoft Fabric</span><span>Advanced SQL</span><span>Data Engineering</span><span>AI & Automation</span><span>Business Intelligence</span></div></div>

        <section id="about"><div className="wrap">
          <SectionTitle eyebrow="01 / ABOUT" title={<>Business context.<br />Technical depth.</>} copy="Good analytics is not just about attractive dashboards. It is about trustworthy data, useful metrics and decisions people can act on." />
          <div className="aboutGrid">
            <div className="aboutCopy">
              <p>I’m a <strong>Power BI Developer and Consultant</strong> with 3+ years of experience designing and delivering enterprise business intelligence solutions.</p>
              <p>My work spans financial and operational reporting, semantic data modelling, ERP data integration, ETL automation and performance optimisation. I enjoy working across the full delivery lifecycle — understanding the business problem, shaping the data foundation and building experiences that make information easier to use.</p>
              <p>Currently working with <strong>Preferred Square Analytics</strong>, delivering BI solutions across portfolio, investment, commercial, strategy and operations functions.</p>
            </div>
            <div className="principles">
              {["Business-first thinking", "Reliable data foundations", "Clarity over complexity", "Collaborative delivery"].map((v, i) => <div className="principle" key={v}><small>0{i + 1}</small><strong>{v}</strong></div>)}
            </div>
          </div>
        </div></section>

        <section id="expertise"><div className="wrap">
          <SectionTitle eyebrow="02 / EXPERTISE" title={<>Tools that solve<br />real problems.</>} copy="A practical toolkit across analytics, data transformation, cloud integration and business process automation." />
          <div className="skills">{skills.map(([symbol, title, desc]) => <article className="skill" key={title}><div className="symbol">{symbol}</div><h3>{title}</h3><p>{desc}</p></article>)}</div>
        </div></section>

        <section id="work"><div className="wrap">
          <SectionTitle eyebrow="03 / SELECTED WORK" title={<>Solutions with<br />a business purpose.</>} copy="Representative project summaries based on my delivery experience. Client names, confidential data and private dashboard screenshots are intentionally excluded." />
          <div className="projects">{projects.map((p) => <article className="project" key={p.no}>
            <div className="projectTop"><span>{p.no}</span><span>{p.type}</span></div>
            <h3>{p.title}</h3><p>{p.desc}</p>
            <div className="tags">{p.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
          </article>)}</div>
          <p className="disclaimer">Project descriptions are anonymised capability summaries. Detailed case studies and measurable outcomes can be added where disclosure is permitted.</p>
        </div></section>

        <section id="experience"><div className="wrap">
          <SectionTitle eyebrow="04 / EXPERIENCE" title={<>Built through<br />hands-on delivery.</>} copy="Progressively broader responsibility across BI development, enterprise reporting and consulting." />
          <div className="timeline">{roles.map((role) => <article className="role" key={role.date}><div className="date">{role.date}</div><h3>{role.title}</h3><p>{role.desc}</p></article>)}</div>
        </div></section>

        <section id="services"><div className="wrap">
          <SectionTitle eyebrow="05 / SERVICES" title={<>From challenge<br />to working solution.</>} copy="Flexible consulting and project-based support for teams that want to get more value from their data and processes." />
          <div className="services">{services.map(([num, title, desc]) => <article className="service" key={num}><div className="num">{num}</div><h3>{title}</h3><p>{desc}</p></article>)}</div>
        </div></section>

        <section id="approach"><div className="wrap">
          <SectionTitle eyebrow="06 / HOW I WORK" title={<>A clear process.<br />A useful result.</>} copy="Structured collaboration keeps the solution aligned to the original business need." />
          <div className="process">
            {[["01 / DISCOVER", "Understand", "Users, decisions, pain points and business context."], ["02 / DEFINE", "Align", "Scope, data sources, KPI definitions and priorities."], ["03 / DESIGN", "Architect", "Data model, solution design and user experience."], ["04 / BUILD", "Deliver", "Develop, validate and refine with feedback."], ["05 / ENABLE", "Handover", "Documentation, adoption and continuous improvement."]].map(([num, title, desc]) => <article className="step" key={num}><b>{num}</b><h3>{title}</h3><p>{desc}</p></article>)}
          </div>
        </div></section>

        <section className="contact" id="contact"><div className="wrap contactGrid">
          <div><div className="eyebrow">07 / CONTACT</div><h2>Have a challenge<br />worth solving?</h2><p>If you’re looking to improve reporting, make better use of data, explore an AI use case or streamline a business process, let’s start with a conversation.</p><div className="actions"><a className="btn primary" href="mailto:shivampd09@gmail.com?subject=Let%27s%20work%20together">LET&apos;S CONNECT ↗</a></div></div>
          <div className="contactCard"><div className="eyebrow">GET IN TOUCH</div>
            <div className="contactRow"><span>Name</span><strong>Shivam Pandey</strong></div>
            <div className="contactRow"><span>Email</span><a href="mailto:shivampd09@gmail.com">shivampd09@gmail.com</a></div>
            <div className="contactRow"><span>Phone</span><a href="tel:+918874237749">+91 88742 37749</a></div>
            <div className="contactRow"><span>LinkedIn</span><span className="verify">Add verified profile URL</span></div>
            <div className="contactRow"><span>GitHub</span><span className="verify">Add verified profile URL</span></div>
            <div className="contactRow"><span>Based in</span><strong>Gurugram, India</strong></div>
          </div>
        </div></section>
      </main>
      <footer><div className="wrap foot"><span>© {new Date().getFullYear()} Shivam Pandey. All rights reserved.</span><span>INDEPENDENT CONSULTANT · BI · DATA · AUTOMATION</span><a href="#home">BACK TO TOP ↑</a></div></footer>
    </>
  );
}
