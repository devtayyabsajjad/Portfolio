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
      badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/20",
      image: "https://media.licdn.com/dms/image/v2/D4E2DAQHeoAt9a52O_A/profile-treasury-image-shrink_800_800/B4EZgNN2iaHIAY-/0/1752568393582?e=1774263600&v=beta&t=r2JIJWEtwoD9yO8e_f-2QxzWLSj9ZFPQMo8knl07KKU",
    },
    {
      name: "CALICO Coding Competition",
      org: "UC Berkeley",
      year: "2024",
      description: "Competed in UC Berkeley's prestigious coding competition, ranked 133rd globally",
      badge: "Bronze Medal",
      badgeColor: "bg-amber-600/20 text-amber-500 border-amber-600/20",
      image: "https://media.licdn.com/dms/image/v2/D4E22AQGfprJcgJ538g/feedshare-shrink_800/feedshare-shrink_800/0/1733075642327?e=1775088000&v=beta&t=L9ZqWkjurUrfTAkHmoik-mfmYovkMI18wbbpN2JQ8IQ",
    },
    {
      name: "MIT Coding Contest 2025",
      org: "MIT",
      year: "2025",
      description: "Placed 66th worldwide among 500+ elite global teams, top 1%",
      badge: "Top 1%",
      badgeColor: "bg-cyan-500/20 text-cyan-400 border-cyan-500/20",
      image: "https://media.licdn.com/dms/image/v2/D4E22AQEBDOGfAyrrEw/feedshare-shrink_800/B4EZSFgpnXGgAg-/0/1737406732389?e=1775088000&v=beta&t=mkUbsZpBst1CRr4JO-EJcDo3j6tdSvcTLT0Kscu6U30",
    },
    {
      name: "Advent of Code 2024",
      org: "Advent of Code",
      year: "2024",
      description: "Completed daily programming puzzles throughout December, all 50 stars earned",
      badge: "Rank #36",
      badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/20",
      image: "https://media.licdn.com/dms/image/v2/D4E22AQHH5xlxaLZvZw/feedshare-shrink_800/B4EZP8jzQRHkAg-/0/1735109091926?e=1775088000&v=beta&t=7qfQ61BRD7JmNL5NZeuyUQb6OpIxTDae-xrsO_8egKE",
    },
  ]

  return (
    <section id="competitions" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 scroll-fade-up">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="w-7 h-7 text-amber-400" />
            <h2 className="text-4xl sm:text-5xl font-bold text-white">International Coding Competitions</h2>
          </div>
          <p className="text-cyan-400">
            Competing globally in prestigious programming contests
          </p>
        </div>

        {/* Competition Cards */}
        <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto scroll-fade-up scroll-stagger">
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
                  <span className={`px-2.5 py-1 text-xs font-medium rounded-md border backdrop-blur-sm ${comp.badgeColor}`}>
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
      </div>
    </section>
  )
}

export default CodingCompetitions
