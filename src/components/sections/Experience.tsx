import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Calendar, ExternalLink } from "lucide-react";

const platforms = [
  {
    name: "TypeClash",
    url: "https://typeclash.in",
    desc: "Competitive typing platform with ranked, multiplayer and levels modes",
  },
  {
    name: "GetMySaloon",
    url: "https://getmysaloon.com",
    desc: "Free salon queue, booking and billing platform",
  },
  {
    name: "Doc24",
    url: "https://doc24.in",
    desc: "Doctor discovery and clinic appointment booking",
  },
  {
    name: "GymNow",
    url: "https://gymnow.in",
    desc: "Free gym management platform for owners and managers",
  },
  {
    name: "Hostel24",
    url: "https://hostel24.in",
    desc: "Hostel management platform with a public hostel directory",
  },
  {
    name: "Bug Bounty",
    url: "https://bugbountys.com",
    desc: "Bug bounty platform for companies and security researchers",
  },
];

const experiences = [
  {
    title: "Full Stack Web Developer",
    company: "Versatile Technology",
    location: "Chhatrapati Sambhajinagar, Maharashtra",
    period: "November 2025 - Present",
    showPlatforms: true,
    highlights: [
      "Own 20+ production platforms: TypeClash, GetMySaloon, Doc24, GymNow, Hostel24, a college ERP, a bug bounty platform, and an attendance suite with an NFC desktop scanner (Tauri, Rust)",
      "Architected and shipped GymNow from zero in under four weeks: memberships, POS, payroll, QR attendance, PWA push, Hindi/Marathi, SEO-indexed directories",
      "Built Versatile Hub, the central admin control plane: RBAC, audit and error logs, uptime alerts, TOTP 2FA, plus an in-house cron runner and mail API",
      "Shipped DPDP compliance across 5 products; triaged and fixed dozens of researcher-reported vulnerabilities",
      "Ran SEO, GEO and AEO across 8+ sites: structured data, prerendering, sitemaps, llms.txt",
      "Led client meetings and on-site presentations, distributed work across developers, and mentored 5+ interns",
    ],
  },
  {
    title: "Full Stack Web Developer Intern",
    company: "Versatile Technology",
    location: "Chhatrapati Sambhajinagar, Maharashtra",
    period: "May 2025 - November 2025",
    highlights: [
      "Built and shipped full-stack LAMP applications in a production environment from day one",
      "Debugged and resolved issues across multiple live projects with real user impact",
      "Mentored 25–30 students through hands-on web development training while still an intern on the team",
      "Participated in Agile sprint cycles - planning, standups, and retrospectives on real delivery timelines",
    ],
  },
];

export function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 md:py-32 bg-secondary/30">
      <div className="section-container">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <p className="section-title">Experience</p>

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                  <div className="md:w-64 flex-shrink-0">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                      <Calendar className="h-3.5 w-3.5" />
                      <span className="font-light">{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Building2 className="h-3.5 w-3.5" />
                      <span className="font-light">{exp.company}</span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-normal mb-1">{exp.title}</h3>
                    <p className="text-sm text-muted-foreground font-light mb-4">
                      {exp.location}
                    </p>
                    <ul className="space-y-3">
                      {exp.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground font-light leading-relaxed pl-4 border-l border-border"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    {"showPlatforms" in exp && exp.showPlatforms && (
                      <div className="mt-6 grid sm:grid-cols-2 gap-3">
                        {platforms.map((p) => (
                          <a
                            key={p.name}
                            href={p.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group rounded-lg border border-border/50 p-3 hover:border-foreground/20 transition-colors"
                          >
                            <span className="flex items-center gap-1.5 text-sm font-normal">
                              {p.name}
                              <ExternalLink className="h-3 w-3 text-muted-foreground group-hover:text-foreground transition-colors" />
                            </span>
                            <span className="block text-xs text-muted-foreground font-light mt-0.5">
                              {p.desc}
                            </span>
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}