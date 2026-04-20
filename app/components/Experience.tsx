"use client"

import Image from "next/image"
import { Briefcase, MapPin, Calendar } from "lucide-react"

const Experience = () => {
  const experiences = [
    {
      title: "AI Engineer",
      company: "SAJCO",
      companyColor: "text-cyan-400",
      logo: "/saj.jpg",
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
      companyColor: "text-cyan-400",
      logo: "/1752331256179.jpg",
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
      companyColor: "text-cyan-400",
      logo: "/reimagineweb.png",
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
      companyColor: "text-cyan-400",
      logo: "/logo2bg.png",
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
  ]

  return (
    <section id="experience" className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 scroll-fade-up">
          <span className="inline-block px-4 py-1.5 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium mb-6">
            Career Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Experience</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Building AI solutions across startups and enterprises globally
          </p>
        </div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-3 sm:left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/20 via-cyan-500/60 to-cyan-500/20" />

          {/* Experience Cards */}
          <div className="space-y-6">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-10 sm:pl-14 scroll-fade-left">
                {/* Timeline dot */}
                <div className="absolute left-[6px] sm:left-[14px] top-8 w-3 h-3 rounded-full bg-[#0a0a0a] border-2 border-cyan-500 z-10" />

                <div className="group bg-[#111111] rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center flex-shrink-0 overflow-hidden">
                        {exp.logo ? (
                          <Image
                            src={exp.logo}
                            alt={exp.company}
                            width={40}
                            height={40}
                            className="object-contain w-full h-full p-1"
                          />
                        ) : (
                          <Briefcase className="w-5 h-5 text-gray-400" />
                        )}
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
                  <p className="text-gray-400 text-sm mb-4 ml-0 sm:ml-[52px]">{exp.description}</p>

                  {/* Key Responsibilities */}
                  <div className="ml-0 sm:ml-[52px] mb-4">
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
                  <div className="flex flex-wrap gap-1.5 ml-0 sm:ml-[52px]">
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
          </div>

          {/* Education Section */}
          <div className="mt-20">
            <div className="text-center mb-10">
              <span className="inline-block px-4 py-1.5 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium mb-4">
                Academic Background
              </span>
              <h3 className="text-3xl sm:text-4xl font-bold">
                <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Education</span>
              </h3>
            </div>

            <div className="relative scroll-fade-up">
              {/* Timeline line */}
              <div className="absolute left-3 sm:left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/20 via-cyan-500/60 to-cyan-500/20" />

              <div className="relative pl-10 sm:pl-14">
                {/* Timeline dot */}
                <div className="absolute left-[6px] sm:left-[14px] top-8 w-3 h-3 rounded-full bg-[#0a0a0a] border-2 border-cyan-500 z-10" />

                <div className="group bg-[#111111] rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white border border-gray-800/60 flex items-center justify-center flex-shrink-0 overflow-hidden">
                      <Image
                        src="/uaf-logo.png"
                        alt="University of Agriculture Faisalabad"
                        width={40}
                        height={40}
                        className="object-contain w-full h-full p-1"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="font-bold text-white text-lg">Bachelor of Science in Information Technology</h4>
                        <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 rounded text-xs font-medium border border-emerald-500/20">
                          Graduated
                        </span>
                      </div>
                      <p className="font-medium text-cyan-400 text-sm">
                        University of Agriculture Faisalabad (UAF)
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col items-start md:items-end gap-1 text-sm text-gray-500 flex-shrink-0">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      2020 - 2024
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      Faisalabad, Pakistan
                    </span>
                  </div>
                </div>

                <p className="text-gray-400 text-sm mb-4 ml-0 sm:ml-[52px]">
                  Built strong foundations in software engineering, algorithms, and artificial intelligence. This is where I discovered my passion for AI and started turning ideas into real products.
                </p>

                <div className="ml-0 sm:ml-[52px] mb-4">
                  <p className="text-white text-xs font-semibold mb-2 uppercase tracking-wide">Core Focus Areas:</p>
                  <ul className="space-y-1.5">
                    <li className="flex items-start gap-2 text-gray-500 text-sm">
                      <span className="w-1 h-1 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                      Data Structures, Algorithms, and Problem Solving
                    </li>
                    <li className="flex items-start gap-2 text-gray-500 text-sm">
                      <span className="w-1 h-1 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                      Artificial Intelligence and Machine Learning
                    </li>
                    <li className="flex items-start gap-2 text-gray-500 text-sm">
                      <span className="w-1 h-1 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                      Software Engineering and System Design
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 ml-0 sm:ml-[52px]">
                  <span className="px-2.5 py-1 bg-[#1a1a1a] text-gray-500 rounded-md text-xs border border-gray-800/60">
                    Information Technology
                  </span>
                  <span className="px-2.5 py-1 bg-[#1a1a1a] text-gray-500 rounded-md text-xs border border-gray-800/60">
                    AI & ML
                  </span>
                  <span className="px-2.5 py-1 bg-[#1a1a1a] text-gray-500 rounded-md text-xs border border-gray-800/60">
                    Algorithms
                  </span>
                  <span className="px-2.5 py-1 bg-[#1a1a1a] text-gray-500 rounded-md text-xs border border-gray-800/60">
                    Software Engineering
                  </span>
                </div>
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
