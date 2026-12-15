import React from 'react';
import ReactDOM from 'react-dom/client';
import {
  Mail,
  ExternalLink,
  ChevronDown,
  MapPin,
  ShieldCheck,
  Network,
  MonitorCog,
  GraduationCap,
  Download,
  Award,
} from 'lucide-react';
import './styles.css';
import './certifications.css';

const experience = [
  {
    role: 'IT Support Engineer',
    company: 'Validity Inc',
    location: 'Boston, MA',
    date: 'December 2025 – Present',
    bullets: [
      'Serve as liaison to Security and Compliance teams, collecting, validating, and delivering 20 audit evidence artifacts for ISO 27001 controls to support external assessments.',
      'Analyze and triage approximately 15 suspected phishing emails per week using Mimecast, Exchange message tracing, and Authentic8 Silo, identifying IOCs and escalating confirmed threats.',
      'Investigate Microsoft Defender XDR alerts, impossible-travel sign-ins, and critical CVEs, reviewing Entra ID logs and assessing CVSS and device exposure across 360+ devices.',
      'Maintain 100% endpoint protection coverage with Microsoft Defender for Endpoint across 95% of the fleet and CrowdStrike.',
      'Manage macOS security and compliance policies across a 250-device Apple fleet with Jamf Pro and ABM, including groups and automated software deployment.',
      'Built a Microsoft Intune environment from the ground up with Autopilot, compliance policies, configuration profiles, app deployment, and 53 devices enrolled at 100% compliance.',
      'Implement SAML 2.0 SSO through Microsoft Entra ID for a SaaS platform serving 300+ users, with least-privilege group assignment and a separate admin portal.',
      'Automate recurring administrative and security tasks with PowerShell, Microsoft Graph API, and Bash, with AI-assisted development and manual code review and testing.'
    ]
  },
  {
    role: 'Lead Technical Support Specialist',
    company: 'HMH',
    location: 'Boston, MA',
    date: 'October 2022 – November 2025',
    bullets: [
      'Led U.S. desktop support operations for 4,000+ employees and contractors, including executive leadership.',
      'Managed annual deployment of 300+ laptops for new hires, hardware refreshes, and terminations.',
      'Enforced endpoint security controls and supported compliance efforts that contributed to HMH achieving ISO 27001:2022 certification.',
      'Served as the Level 2/3 escalation point across hardware, software, and network incidents.',
      'Supported CrowdStrike EDR, GlobalProtect VPN, and Bomgar secure remote support, with ServiceNow for ticketing.',
      'Supported Okta SSO applications, managed Windows endpoints via Intune, and oversaw Apple enrollment through Jamf Pro and ABM.'
    ]
  },
  {
    role: 'Jr. System Analyst',
    company: 'Boston Red Sox',
    location: 'Boston, MA',
    date: 'July 2017 – April 2022',
    bullets: [
      'Supported 2,000 front office users and scouts through ServiceNow.',
      'Administered new employee onboarding using Active Directory, Microsoft Exchange Admin Center, Mitel Connect Director, and Verizon Business Portal.',
      'Registered new iOS devices through MDM and secured and released devices through Apple Business Manager.'
    ]
  }
];

// Add certificate records here after uploading each file to public/certificates/.
const certifications = [
  {
    title: 'CompTIA Security+',
    issuer: 'CompTIA',
    date: 'November 2026',
    file: 'certificates/security-plus.pdf',
  },
  {
    title: 'CompTIA Network+',
    issuer: 'CompTIA',
    date: 'June 2026',
    file: 'certificates/network-plus.pdf',
  },
];

const skills = [
  { icon: ShieldCheck, title: 'Security & Compliance', items: 'ISO 27001, SOC 2 audit evidence, phishing analysis, CrowdStrike, Microsoft Defender XDR, Mimecast, Entra ID' },
  { icon: Network, title: 'Infrastructure & Identity', items: 'Active Directory, Azure, Exchange, SAML 2.0 SSO, Microsoft 365, Cisco Meraki, Okta' },
  { icon: MonitorCog, title: 'Endpoint & IT', items: 'Intune, Autopilot, Jamf Pro, ABM, macOS, Windows 10/11, ServiceNow, Freshservice, Jira, Confluence' },
  { icon: GraduationCap, title: 'Education', items: 'University of Massachusetts Amherst — B.S. Computer Engineering' }
];

function App() {
  return (
    <>
      <nav className="nav" aria-label="Main navigation">
        <a className="brand" href="#top">JC<span>.</span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#certifications">Certifications</a>
          <a href="#skills">Expertise</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main id="top">
        <header className="hero">
          <div className="hero-grid" aria-hidden="true" />

          <div className="hero-content">
            <h1>Jackie <span>Chan</span></h1>
            <p className="subtitle">IT Support Engineer <b>→</b> Information Security</p>
            <p className="intro">Building practical security experience through endpoint management, incident triage, compliance, identity, and audit operations.</p>
            <div className="hero-actions">
              <a className="button primary" href="#experience">View experience</a>
              <a className="button" href="#contact"><Mail size={17} /> Get in touch</a>
              <a
                className="button"
                href={`${import.meta.env.BASE_URL}resume.pdf?v=20261215`}
                target="_blank"
                rel="noreferrer"
              >
                <Download size={17} /> View resume
              </a>
            </div>
          </div>

          <img
            className="headshot"
            src={`${import.meta.env.BASE_URL}headshot.jpg`}
            alt="Jackie Chan"
          />

          <a className="scroll" href="#about" aria-label="Scroll to about section"><ChevronDown /></a>
        </header>

        <section id="about" className="section">
          <p className="eyebrow">01 / ABOUT</p>
          <div className="about-grid">
            <h2>Turning hands-on IT experience into a security-focused career.</h2>
            <p>I’m an IT Support Engineer with 8+ years of enterprise IT experience transitioning into information security and GRC. My hands-on work includes ISO 27001 and SOC 2 audit evidence, phishing triage, CVE and CVSS assessment, endpoint protection, identity security, SAML SSO, and macOS and Windows compliance.</p>
          </div>
          <div className="fact-row">
            <div><strong>8+</strong><span>Years in IT</span></div>
            <div><strong>4K+</strong><span>Users supported</span></div>
            <div><strong>360+</strong><span>Devices in CVE exposure reviews</span></div>
          </div>
        </section>

        <section id="experience" className="section">
          <p className="eyebrow">02 / EXPERIENCE</p>
          <h2 className="section-title">Professional journey</h2>
          <div className="timeline">
            {experience.map((job) => (
              <article className="job" key={job.role + job.company}>
                <div className="job-meta">
                  <span className="date">{job.date}</span>
                  <span className="location"><MapPin size={14} /> {job.location}</span>
                </div>
                <div className="job-content">
                  <h3>{job.role}</h3>
                  <p className="company">{job.company}</p>
                  <ul>{job.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" className="section certifications">
          <p className="eyebrow">03 / CERTIFICATIONS</p>
          <h2 className="section-title">Certifications & credentials</h2>
          {certifications.length ? (
            <div className="certification-grid">
              {certifications.map((cert) => (
                <article className="certification-card" key={cert.title}>
                  <Award size={24} aria-hidden="true" />
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}{cert.date ? ` · ${cert.date}` : ''}</p>
                  <a
                    className="button"
                    href={`${import.meta.env.BASE_URL}${cert.file}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink size={16} /> View certificate
                  </a>
                </article>
              ))}
            </div>
          ) : (
            <p className="certification-empty">Certificates will be added here soon.</p>
          )}
        </section>

        <section id="skills" className="section">
          <p className="eyebrow">04 / EXPERTISE</p>
          <h2 className="section-title">Skills & knowledge</h2>
          <div className="skill-grid">
            {skills.map(({ icon: Icon, title, items }) => (
              <article className="skill-card" key={title}>
                <Icon size={24} />
                <h3>{title}</h3>
                <p>{items}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <p className="eyebrow">05 / CONTACT</p>
          <h2>Let’s connect.</h2>
          <div className="contact-links">
            <a className="button primary" href="mailto:jackchan1119@gmail.com"><Mail size={17} /> jackchan1119@gmail.com</a>
            <a className="button" href="https://www.linkedin.com/in/jackiechan11" target="_blank" rel="noreferrer"><ExternalLink size={17} /> LinkedIn</a>
          </div>
        </section>
      </main>

      <footer><p>© {new Date().getFullYear()} Jackie Chan</p><a href="#top">Back to top ↑</a></footer>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
