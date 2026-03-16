"use client"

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
    },
    {
      name: "CALICO Coding Competition",
      org: "UC Berkeley",
      year: "2024",
      description: "Competed in UC Berkeley's prestigious coding competition, ranked 133rd globally",
      badge: "Bronze Medal",
      badgeColor: "bg-amber-600/20 text-amber-500 border-amber-600/20",
    },
    {
      name: "MIT Coding Contest 2025",
      org: "MIT",
      year: "2025",
      description: "Placed 66th worldwide among 500+ elite global teams, top 1%",
      badge: "Top 1%",
      badgeColor: "bg-cyan-500/20 text-cyan-400 border-cyan-500/20",
    },
    {
      name: "Advent of Code 2024",
      org: "Advent of Code",
      year: "2024",
      description: "Completed daily programming puzzles throughout December, all 50 stars earned",
      badge: "Rank #36",
      badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/20",
    },
  ]

  return (
    <section id="competitions" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Trophy className="w-7 h-7 text-amber-400" />
            <h2 className="text-4xl sm:text-5xl font-bold text-white">International Coding Competitions</h2>
          </div>
          <p className="text-cyan-400">
            Competing globally in prestigious programming contests
          </p>
        </div>

        {/* Competition Cards */}
        <div className="grid md:grid-cols-2 gap-4 max-w-5xl mx-auto">
          {competitions.map((comp, index) => (
            <div
              key={index}
              className="bg-[#111111] rounded-2xl p-6 border border-gray-800/60 hover:border-gray-700 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center">
                    <Code className="w-4 h-4 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{comp.name}</h3>
                    <p className="text-cyan-400 text-sm">{comp.org}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 text-xs font-medium rounded border ${comp.badgeColor}`}>
                  {comp.badge}
                </span>
              </div>
              <p className="text-xs text-gray-600 mb-2">{comp.year}</p>
              <p className="text-gray-400 text-sm leading-relaxed">{comp.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CodingCompetitions
