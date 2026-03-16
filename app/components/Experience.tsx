"use client"

import { Briefcase, MapPin, Calendar, GraduationCap } from "lucide-react"

const Experience = () => {
  const experiences = [
    {
      title: "AI Engineer",
      company: "SAJCO",
      companyColor: "text-cyan-400",
      location: "Riyadh, Saudi Arabia",
      date: "Nov 2025 – Present",
      duration: "Present",
      type: "Full-time",
      current: true,
      description: "Developing enterprise-grade AI solutions leveraging LLMs, designing scalable backend architectures for AI applications, and integrating APIs and AI services for intelligent systems.",
      responsibilities: [
        "Developing enterprise-grade AI solutions leveraging LLMs",
        "Designing scalable backend architectures for AI applications",
        "Integrating APIs and AI services for intelligent systems",
      ],
      tags: ["LLMs", "FastAPI", "Python", "AI"],
    },
    {
      title: "AI Engineer",
      company: "Bluwhale",
      companyColor: "text-blue-400",
      location: "United States (Remote)",
      date: "Sep 2025 – Nov 2025",
      duration: "3 mos",
      type: "Contract",
      current: false,
      description: "Built AI-driven web apps with LLMs for automated workflows, designing APIs and data models.",
      responsibilities: [
        "Built AI-driven web apps with LLMs for automated workflows",
        "Developed scalable APIs using FastAPI and Flask",
        "Ensured modular architectures for third-party integrations",
      ],
      tags: ["FastAPI", "Flask", "LLMs"],
    },
    {
      title: "AI Software Engineer",
      company: "ReimagineWeb.dev",
      companyColor: "text-emerald-400",
      location: "Netherlands (Remote)",
      date: "May 2025 – Sep 2025",
      duration: "5 mos",
      type: "Contract",
      current: false,
      description: "Contributed to AI platform for automated website redesign, implementing backend services using FastAPI.",
      responsibilities: [
        "Contributed to AI platform for automated website redesign",
        "Implemented backend services using FastAPI",
        "Delivered features through agile development practices",
      ],
      tags: ["FastAPI", "AI", "Agile"],
    },
    {
      title: "Software Engineer – Full Stack & AI Development",
      company: "Workedge UK Ltd",
      companyColor: "text-amber-400",
      location: "United Kingdom (Remote)",
      date: "Jan 2025 – May 2025",
      duration: "5 mos",
      type: "Full-time",
      current: false,
      description: "Built full-stack AI-powered applications integrating modern frontends with intelligent backend systems.",
      responsibilities: [
        "Built full-stack AI-powered applications integrating modern frontends with intelligent backend systems",
        "Developed RESTful APIs and backend services using Python and FastAPI",
        "Integrated LLMs and AI services to deliver automation, analytics, and decision-support features",
        "Collaborated with cross-functional teams to ship scalable, production-ready solutions",
      ],
      tags: ["Python", "FastAPI", "LLMs", "Full-Stack"],
    },
    {
      title: "Trainer & Moderator",
      company: "iCodeGuru",
      companyColor: "text-pink-400",
      location: "Santa Clara, CA (Remote)",
      date: "Nov 2024 – Present",
      duration: "Present",
      type: "Part-time",
      current: true,
      description: "Mentored 200+ students in Python programming, leading workshops and guiding hackathon teams.",
      responsibilities: [
        "Mentored 200+ students in Python programming",
        "Led workshops on 'Start Your Data Science Journey'",
        "Guided teams in international hackathons",
      ],
      tags: ["Python", "Data Science", "Mentorship"],
    },
    {
      title: "Mentor (Top 1%)",
      company: "Topmate",
      companyColor: "text-violet-400",
      location: "Remote",
      date: "2025 – Present",
      duration: "Present",
      type: "Freelance",
      current: true,
      description: "1-on-1 mentorship in AI and Software Engineering, featured on Times Square NYC.",
      responsibilities: [
        "1-on-1 mentorship in AI and Software Engineering",
        "Top 1% global mentor recognition",
        "Featured on Times Square, NYC",
      ],
      tags: ["AI", "Career Guidance", "Software Engineering"],
    },
  ]

  return (
    <section id="experience" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium mb-6">
            Career Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-white">Experience & </span>
            <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Education</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Building AI solutions across startups and enterprises globally
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-5 md:left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-gray-800 to-gray-800" />

          {/* Experience Cards */}
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-14">
                {/* Timeline dot */}
                <div className="absolute left-[14px] top-8 w-3 h-3 rounded-full bg-[#0a0a0a] border-2 border-cyan-500 z-10" />

                <div className="group bg-[#111111] rounded-2xl p-6 md:p-8 border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center flex-shrink-0">
                        <Briefcase className="w-5 h-5 text-gray-400" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-bold text-white text-lg">{exp.title}</h3>
                          {exp.current && (
                            <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-xs font-medium border border-emerald-500/20">
                              Current
                            </span>
                          )}
                        </div>
                        <p className={`font-medium ${exp.companyColor} text-sm`}>
                          {exp.company} &middot; {exp.type}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-col items-start md:items-end gap-1 text-sm text-gray-500 flex-shrink-0">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.date} &middot; {exp.duration}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-400 text-sm mb-4 ml-[52px]">{exp.description}</p>

                  {/* Key Responsibilities */}
                  <div className="ml-[52px] mb-4">
                    <p className="text-white text-xs font-semibold mb-2 uppercase tracking-wide">Key Responsibilities:</p>
                    <ul className="space-y-1.5">
                      {exp.responsibilities.map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-gray-500 text-sm">
                          <span className="w-1 h-1 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 ml-[52px]">
                    {exp.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-2.5 py-1 bg-[#1a1a1a] text-gray-500 rounded-md text-xs border border-gray-800/60"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education Section */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-8 ml-14">
              Education
            </h3>

            <div className="relative pl-14">
              {/* Timeline dot */}
              <div className="absolute left-[14px] top-8 w-3 h-3 rounded-full bg-[#0a0a0a] border-2 border-cyan-500 z-10" />

              <div className="bg-[#111111] rounded-2xl p-6 md:p-8 border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-lg">Bachelor of Science in Information Technology</h4>
                      <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-500">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>University of Agriculture, Faisalabad (UAF)</span>
                      </div>
                      <p className="text-gray-400 text-sm mt-3">
                        Focused on software engineering, algorithms, and artificial intelligence.
                      </p>
                      <p className="text-white font-medium text-sm mt-2">CGPA: 3.22 / 4.00</p>
                    </div>
                  </div>

                  <span className="flex items-center gap-1.5 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm font-medium flex-shrink-0 self-start">
                    <Calendar className="w-3.5 h-3.5" />
                    Sep 2020 – Nov 2024
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
