import { useState } from "react";

const projectLink = "";
// Add your project link here later.

const focusAreas = [
  "Linux Systems",
  "NAS / Storage",
  "IAM",
  "Log Analysis",
  "Incident Triage",
  "Network Troubleshooting",
  "MFA / VPN",
  "Access Control",
];

const affiliations = [
  {
    name: "UGREEN",
    src: "/logos/ugreen.jpeg",
    fallback: "UG",
  },
  {
    name: "Whitman College",
    src: "/logos/whitman.png",
    fallback: "WC",
  },
  {
    name: "UW Bothell",
    src: "/logos/uwb.jpeg",
    fallback: "UW",
  },
];

function Pill({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-neutral-300 hover:border-white/25 hover:bg-white/[0.08] transition">
      {children}
    </span>
  );
}

function Card({ title, children, className = "" }) {
  return (
    <section
      className={`rounded-3xl border border-white/10 bg-white/[0.045] p-6 sm:p-7 shadow-2xl shadow-black/30 backdrop-blur-xl hover:border-white/20 hover:bg-white/[0.065] transition duration-300 ${className}`}
    >
      <p className="mb-5 text-xs uppercase tracking-[0.25em] text-neutral-500">
        {title}
      </p>
      {children}
    </section>
  );
}

function LogoMark({ src, alt, fallback }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white text-black shadow-lg shadow-black/20">
      {!failed ? (
        <img
          src={src}
          alt={alt}
          className="max-h-8 max-w-9 object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="text-xs font-bold tracking-widest">{fallback}</span>
      )}
    </div>
  );
}

function LinkButton({ href, children }) {
  return (
    <a
      href={href}
      target={href.startsWith("mailto:") ? undefined : "_blank"}
      rel="noreferrer"
      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white transition"
    >
      {children}
    </a>
  );
}

function ActionButton({ onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-neutral-200 hover:bg-white/10 hover:text-white transition"
    >
      {children}
    </button>
  );
}

function LogoCard({ logo }) {
  return (
    <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-black/20 px-5 py-4 hover:border-white/20 hover:bg-white/[0.06] transition">
      <LogoMark src={logo.src} alt={logo.name} fallback={logo.fallback} />
      <p className="text-sm text-neutral-300 group-hover:text-white transition">
        {logo.name}
      </p>
    </div>
  );
}

function ExperienceItem({ role, company, date, location, logo, children }) {
  return (
    <div className="relative border-l border-white/10 pl-6">
      <div className="absolute -left-[5px] top-5 h-2.5 w-2.5 rounded-full bg-neutral-300" />

      <div className="flex gap-4">
        <LogoMark src={logo.src} alt={company} fallback={logo.fallback} />

        <div>
          <p className="text-lg text-white">
            {role} <span className="text-neutral-500">— {company}</span>
          </p>
          <p className="mt-1 text-sm text-neutral-500">
            {location} · {date}
          </p>
          <div className="mt-4 space-y-2 leading-7 text-neutral-300">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

function EducationItem({ school, degree, date, logo }) {
  return (
    <div className="flex gap-4 rounded-2xl border border-white/10 bg-black/20 p-5 hover:border-white/20 hover:bg-white/[0.05] transition">
      <LogoMark src={logo.src} alt={school} fallback={logo.fallback} />

      <div>
        <p className="text-xl text-white">{school}</p>
        <p className="mt-2 text-neutral-300">{degree}</p>
        <p className="mt-1 text-sm text-neutral-500">{date}</p>
      </div>
    </div>
  );
}

function ProjectCard({ title, label, children, link }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-black/20 p-6 hover:border-white/20 hover:bg-white/[0.05] transition duration-300">
      <p className="text-lg text-white">{title}</p>
      <p className="mt-1 text-sm text-neutral-500">{label}</p>

      <div className="mt-4 space-y-2 leading-7 text-neutral-300">
        {children}
      </div>

      {link ? (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-block rounded-full border border-white/10 px-4 py-2 text-sm hover:bg-white/10 hover:text-white transition"
        >
          view project →
        </a>
      ) : (
        <span className="mt-5 inline-block rounded-full border border-white/10 px-4 py-2 text-sm text-neutral-500">
          project link coming soon
        </span>
      )}
    </div>
  );
}

function ResumeModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
        <div>
          <p className="text-white text-sm">Ruru Rajbhandari — Resume</p>
          <p className="text-xs text-neutral-500">Preview</p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/resume-preview.png"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 px-4 py-2 text-xs text-neutral-300 hover:bg-white/10 hover:text-white transition"
          >
            open
          </a>

          <button
            onClick={onClose}
            className="rounded-full border border-white/10 px-4 py-2 text-xs text-neutral-300 hover:bg-white/10 hover:text-white transition"
          >
            close
          </button>
        </div>
      </div>

      <div className="h-[calc(100vh-73px)] overflow-y-auto bg-black px-6 py-8">
        <img
          src="/resume-preview.png"
          alt="Resume preview"
          className="mx-auto block w-full max-w-5xl rounded-xl border border-white/10 shadow-2xl shadow-black/60"
        />
      </div>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <main className="min-h-screen overflow-hidden bg-[#070707] text-neutral-200 font-mono">
      {resumeOpen && <ResumeModal onClose={() => setResumeOpen(false)} />}

      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.14),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(120,120,255,0.09),transparent_25%),radial-gradient(circle_at_50%_100%,rgba(255,255,255,0.07),transparent_25%)]" />
      <div className="noise pointer-events-none fixed inset-0 opacity-[0.04]" />

      <section className="relative mx-auto max-w-6xl px-6 py-10 sm:py-16">
        <header className="mb-14 flex items-center justify-between gap-6">
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="group text-left"
          >
            <p className="text-5xl tracking-[0.35em] text-white sm:text-7xl">
              Ruru
            </p>
            <p className="mt-4 text-sm text-neutral-500 group-hover:text-neutral-300 transition">
              {open ? "click to collapse" : "click to expand"}
            </p>
          </button>

          <div className="hidden rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs text-neutral-400 sm:block">
            Seattle, WA · Cybersecurity
          </div>
        </header>

        {!open && (
          <div className="max-w-3xl animate-fadeIn">
            <p className="text-xl leading-9 text-neutral-300 sm:text-2xl">
              Cybersecurity-focused technical support engineer building a
              portfolio around Linux-based NAS security, identity/access, log
              analysis, and incident-style technical triage.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {focusAreas.slice(0, 5).map((item) => (
                <Pill key={item}>{item}</Pill>
              ))}
            </div>
          </div>
        )}

        {open && (
          <div className="animate-fadeIn space-y-8">
            <div className="grid gap-8 lg:grid-cols-[1.6fr_0.9fr]">
              <Card title="/whoami" className="min-h-[360px]">
                <div className="flex h-full flex-col justify-between gap-10">
                  <div>
                    <p className="text-3xl leading-tight text-white sm:text-5xl">
                      Ruru Rajbhandari
                    </p>

                    <p className="mt-6 max-w-3xl text-base leading-8 text-neutral-300 sm:text-lg">
                      Cybersecurity-focused technical support engineer with
                      hands-on experience in Linux-based NAS troubleshooting,
                      identity and access support, VPN/MFA issues, diagnostic
                      log analysis, and incident-style technical triage.
                    </p>

                    <p className="mt-4 max-w-3xl leading-8 text-neutral-400">
                      Incoming MS Cybersecurity Engineering student at the
                      University of Washington Bothell, targeting Security
                      Analyst, SOC Analyst, IAM, and Security Operations roles.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {focusAreas.map((item) => (
                      <Pill key={item}>{item}</Pill>
                    ))}
                  </div>
                </div>
              </Card>

              <Card title="/status">
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-neutral-500">Currently</p>
                    <p className="mt-2 text-white">
                      Technical Support Engineer @ UGREEN
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-neutral-500">Studying Next</p>
                    <p className="mt-2 text-white">
                      MS Cybersecurity Engineering @ UW Bothell
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-neutral-500">Target Roles</p>
                    <p className="mt-2 leading-7 text-neutral-300">
                      Security Analyst · SOC Analyst · IAM Analyst · Security
                      Operations
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-3">
                    <ActionButton onClick={() => setResumeOpen(true)}>
                      resume
                    </ActionButton>

                    <LinkButton href="https://linkedin.com/in/ruru-rajbhandari/">
                      linkedin
                    </LinkButton>

                    <LinkButton href="mailto:rajbhandarir4@gmail.com">
                      email
                    </LinkButton>

                    <LinkButton href="https://github.com/rururajb">
                      github
                    </LinkButton>
                  </div>
                </div>
              </Card>
            </div>

            <Card title="/affiliations">
              <div className="grid gap-4 sm:grid-cols-3">
                {affiliations.map((logo) => (
                  <LogoCard key={logo.name} logo={logo} />
                ))}
              </div>
            </Card>

            <div className="grid gap-8 lg:grid-cols-2">
              <Card title="/technical skills">
                <div className="space-y-5">
                  <div>
                    <p className="text-white">Security Operations</p>
                    <p className="mt-2 leading-7 text-neutral-300">
                      Incident triage, diagnostic log analysis, root-cause
                      analysis, structured testing, security documentation, and
                      escalation preparation.
                    </p>
                  </div>

                  <div>
                    <p className="text-white">Identity & Access</p>
                    <p className="mt-2 leading-7 text-neutral-300">
                      Permissions, ACLs, MFA, VPN, least privilege, account
                      access, Google OAuth, and role-based access control.
                    </p>
                  </div>

                  <div>
                    <p className="text-white">Systems & Networking</p>
                    <p className="mt-2 leading-7 text-neutral-300">
                      Linux systems, remote access, SSH, endpoint provisioning,
                      storage services, SMB/NFS concepts, and network
                      troubleshooting.
                    </p>
                  </div>

                  <div>
                    <p className="text-white">Tools & Languages</p>
                    <p className="mt-2 leading-7 text-neutral-300">
                      Python, C++, React, TypeScript, Cisco AnyConnect, Bomgar,
                      and Web Help Desk.
                    </p>
                  </div>
                </div>
              </Card>

              <Card title="/education">
                <div className="space-y-5">
                  <EducationItem
                    school="University of Washington Bothell"
                    degree="Master of Science, Cybersecurity Engineering"
                    date="Incoming Graduate Student · Sep 2026 – Jun 2028"
                    logo={{
                      src: "/logos/uwb.jpeg",
                      fallback: "UW",
                    }}
                  />

                  <EducationItem
                    school="Whitman College"
                    degree="Bachelor’s in Computer Science · Minor in Data Science"
                    date="Aug 2021 – May 2025"
                    logo={{
                      src: "/logos/whitman.png",
                      fallback: "WC",
                    }}
                  />

                  <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                    <p className="text-sm text-neutral-500">Portfolio Focus</p>
                    <p className="mt-2 leading-7 text-neutral-300">
                      Building toward cybersecurity, systems administration,
                      security operations, IAM, and infrastructure-focused
                      technical roles.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <Card title="/experience">
              <div className="space-y-10">
                <ExperienceItem
                  role="Technical Support Engineer"
                  company="UGREEN Group Limited"
                  location="Bellevue, WA"
                  date="Sep 2025 – Present"
                  logo={{
                    src: "/logos/ugreen.jpeg",
                    fallback: "UG",
                  }}
                >
                  <p>
                    Triage Linux-based NAS issues involving authentication,
                    shared-folder access, permissions/ACLs, connectivity,
                    storage services, and performance across customer
                    environments.
                  </p>
                  <p>
                    Analyze diagnostic bundles, system logs, access behavior,
                    and configuration data to identify root cause, severity, and
                    remediation or escalation paths.
                  </p>
                  <p>
                    Reproduce reported issues in controlled environments and
                    prepare engineering-ready escalations with timestamps, log
                    excerpts, reproduction steps, impact, and suspected cause.
                  </p>
                </ExperienceItem>

                <ExperienceItem
                  role="Technology Services Consultant"
                  company="Whitman College"
                  location="Walla Walla, WA"
                  date="Aug 2023 – May 2025"
                  logo={{
                    src: "/logos/whitman.png",
                    fallback: "WC",
                  }}
                >
                  <p>
                    Resolved approximately 90% of assigned tickets involving
                    endpoint issues, VPN access, MFA, account access, network
                    connectivity, software errors, and secure remote access.
                  </p>
                  <p>
                    Supported identity and access requests including password
                    resets, MFA troubleshooting, permissions, VPN access, and
                    account-access issues while following campus IT procedures.
                  </p>
                  <p>
                    Used Cisco AnyConnect, Bomgar, and Web Help Desk to
                    troubleshoot secure remote-access issues, document findings,
                    and escalate complex cases with reproducible evidence.
                  </p>
                </ExperienceItem>
              </div>
            </Card>

            <Card title="/selected projects">
              <div className="grid gap-6 lg:grid-cols-2">
                <ProjectCard
                  title="NAS Security Hardening & Log Analysis Home Lab"
                  label="Personal Security Lab · Sep 2025 – Nov 2025"
                  link={projectLink}
                >
                  <p>
                    Built a Linux-based NAS lab focused on secure access
                    control, network segmentation, least-privilege permissions,
                    and practical log analysis.
                  </p>
                  <p>
                    Applied users, groups, shared-folder permissions, and ACLs
                    to validate access boundaries through positive and negative
                    test cases.
                  </p>
                  <p>
                    Reviewed authentication, system, access, and configuration
                    logs to track login activity, permission changes, service
                    changes, and administrative actions.
                  </p>
                </ProjectCard>

                <ProjectCard
                  title="Research Study Manager Web App"
                  label="Front-End Developer · Aug 2024 – May 2025"
                  link="https://www.youtube.com/watch?v=AMciEs5Ssfs"
                >
                  <p>
                    Built a React + TypeScript web app with Google OAuth
                    authentication and role-based UI flows.
                  </p>
                  <p>
                    Separated researcher and participant access based on user
                    type, permitted actions, and authentication state.
                  </p>
                  <p>
                    Strengthened front-end architecture, authentication flow,
                    and access-control design experience.
                  </p>
                </ProjectCard>
              </div>
            </Card>

            <footer className="flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
              <p>Designed and built by Ruru Rajbhandari.</p>
              <p>Cybersecurity · Security Operations · IAM</p>
            </footer>
          </div>
        )}
      </section>
    </main>
  );
}