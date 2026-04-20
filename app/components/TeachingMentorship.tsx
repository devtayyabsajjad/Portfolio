"use client"

import Image from "next/image"
import { GraduationCap, Calendar, MapPin } from "lucide-react"

const TeachingMentorship = () => {
  const teachingStats = [
    { value: "200+", label: "Students Mentored" },
    { value: "15+", label: "Countries" },
    { value: "4+", label: "Organizations" },
    { value: "30+", label: "Workshops & Sessions" },
  ]

  const roles = [
    {
      title: "Trainer & Moderator",
      org: "iCodeGuru",
      orgColor: "text-cyan-400",
      logo: "/icode.jpg",
      type: "Volunteer",
      typeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      date: "Nov 2024 – Present",
      location: "Santa Clara, CA – Remote",
      description: "Dedicated to empowering students with a deep understanding of essential computational concepts and problem-solving techniques.",
      bullets: [
        "Teaching Python programming and Data Structures comprehensively",
        "Empowering students with computational concepts and logical thinking",
        "Preparing students for technical interviews at top companies",
        "Free volunteer teaching for underprivileged students",
      ],
      tags: ["Python", "Data Structures", "Problem Solving", "Mentorship"],
    },
    {
      title: "Mentor (Top 1%)",
      org: "Topmate",
      orgColor: "text-cyan-400",
      logo: "/top.jpg",
      type: "Volunteer",
      typeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      date: "2025 – Present",
      location: "Remote",
      description: "Providing 1-on-1 mentorship sessions on software engineering, hackathons, AI development, and career guidance.",
      bullets: [
        "1-on-1 mentorship in AI and Software Engineering",
        "Top 1% global mentor recognition",
        "Featured on Times Square, NYC for mentorship excellence",
        "Career guidance and resume review sessions",
      ],
      tags: ["AI", "Career Guidance", "Software Engineering", "Resume Review"],
    },
  ]

  return (
    <section id="teaching" className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 scroll-fade-up">
          <span className="inline-block px-4 py-1.5 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium mb-6">
            Professional Educator
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-white">Teaching & </span>
            <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Mentorship</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Sharing knowledge and empowering the next generation of developers
            through structured teaching and mentorship.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16 scroll-stagger">
          {teachingStats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-5 bg-[#111111] rounded-xl border border-gray-800/60"
            >
              <p className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent mb-1">
                {stat.value}
              </p>
              <p className="text-xs text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Teaching Roles */}
        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-3 sm:left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/20 via-cyan-500/60 to-cyan-500/20" />

          <div className="space-y-6">
          {roles.map((role, index) => (
            <div
              key={index}
              className="relative pl-10 sm:pl-14 scroll-fade-up"
            >
              {/* Timeline dot */}
              <div className="absolute left-[6px] sm:left-[14px] top-8 w-3 h-3 rounded-full bg-[#0a0a0a] border-2 border-cyan-500 z-10" />

              <div className="bg-[#111111] rounded-2xl p-6 md:p-8 border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center flex-shrink-0 mt-0.5 overflow-hidden">
                    {role.logo ? (
                      <Image
                        src={role.logo}
                        alt={role.org}
                        width={40}
                        height={40}
                        className="object-contain w-full h-full p-1"
                      />
                    ) : (
                      <GraduationCap className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-white text-lg">{role.title}</h3>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded border ${role.typeColor}`}>
                        {role.type}
                      </span>
                    </div>
                    <p className={`font-medium ${role.orgColor} mt-0.5`}>{role.org}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {role.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {role.location}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4 ml-0 sm:ml-14">{role.description}</p>

              {/* Bullets */}
              <ul className="space-y-2 mb-5 ml-0 sm:ml-14">
                {role.bullets.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-gray-400 text-sm">
                    <span className="w-1 h-1 rounded-full bg-cyan-500 mt-2 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 ml-0 sm:ml-14">
                {role.tags.map((tag, i) => (
                  <span
                    key={i}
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

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-500 text-sm mb-4">Interested in guest lectures, workshops, or curriculum development?</p>
          <a
            href="https://topmate.io/tayyabsajjad"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 text-black font-medium rounded-full hover:bg-cyan-400 transition-all duration-300 text-sm"
          >
            Let&apos;s Collaborate
          </a>
        </div>
      </div>
    </section>
  )
}

export default TeachingMentorship
