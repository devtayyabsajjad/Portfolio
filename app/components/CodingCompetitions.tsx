"use client"

import Image from "next/image"
import { Trophy, Code } from "lucide-react"

const CodingCompetitions = () => {
  const competitions = [
    {
      name: "CS50x Puzzle Day 2025",
      org: "Harvard University",
      year: "2025",
      description: "Team Lead - Won 1st place in Harvard's annual puzzle competition solving 9/9 puzzles",
      badge: "1st Place",
      badgeColor: "bg-amber-500 text-black border-amber-400",
      image: "/images/CS50x Puzzle Day 2025.png",
    },
    {
      name: "CALICO Coding Competition",
      org: "UC Berkeley",
      year: "2024",
      description: "Competed in UC Berkeley's prestigious coding competition, ranked 133rd globally",
      badge: "Bronze Medal",
      badgeColor: "bg-cyan-500 text-black border-cyan-400",
      image: "/coding_competitions/calico_fall_24_bronze_certificate_Tayyab Sajjad.png",
    },
    {
      name: "MIT Coding Contest 2025",
      org: "MIT",
      year: "2025",
      description: "Placed 66th worldwide among 500+ elite global teams, top 1%",
      badge: "Top 1%",
      badgeColor: "bg-cyan-500 text-black border-cyan-400",
      image: "/coding_competitions/1737406732389.jpg",
    },
    {
      name: "Advent of Code 2024",
      org: "Advent of Code",
      year: "2024",
      description: "Ranked 36th globally out of 252,800+ participants, earning all 50 stars across 25 daily challenges",
      badge: "Rank #36",
      badgeColor: "bg-cyan-500 text-black border-cyan-400",
      image: "/coding_competitions/1735109091926.gif",
    },
  ]

  const stats = [
    { value: "4+", label: "Hackathons Won" },
    { value: "AI/ML", label: "Technologies" },
    { value: "15+", label: "Competitions" },
    { value: "200+", label: "Students Mentored" },
  ]

  return (
    <section id="competitions" className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 scroll-fade-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="w-7 h-7 text-amber-400" />
            <h2 className="text-xl sm:text-3xl md:text-5xl font-bold text-white">International Coding Competitions</h2>
          </div>
          <p className="text-cyan-400">
            Competing globally in prestigious programming contests
          </p>
        </div>

        {/* Competition Cards */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-5xl mx-auto scroll-fade-up scroll-stagger">
          {competitions.map((comp, index) => (
            <div
              key={index}
              className="group bg-[#111111] rounded-2xl overflow-hidden border border-gray-800/60 hover:border-gray-700 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-36 sm:h-44 overflow-hidden">
                <Image
                  src={comp.image}
                  alt={comp.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />

                {/* Badge */}
                <div className="absolute top-3 right-3">
                  <span className={`px-2.5 py-1 text-xs font-bold rounded-md border shadow-lg ${comp.badgeColor}`}>
                    {comp.badge}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center">
                    <Code className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{comp.name}</h3>
                    <p className="text-cyan-400 text-xs">{comp.org} &bull; {comp.year}</p>
                  </div>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed mt-2">{comp.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12 sm:mt-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-[#111111] rounded-xl border border-gray-800/60 scroll-scale"
            >
              <p className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CodingCompetitions
