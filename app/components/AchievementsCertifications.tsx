"use client"

import { Award, ExternalLink } from "lucide-react"

const AchievementsCertifications = () => {
  const hackathonPlatforms = [
    { name: "Lablab.ai", wins: "2+", color: "text-cyan-400" },
    { name: "Devpost", wins: "1+", color: "text-blue-400" },
    { name: "Pak Angels", wins: "1+", color: "text-emerald-400" },
    { name: "iCodeGuru", wins: "1+", color: "text-pink-400" },
  ]

  const certifications = [
    "Harvard CS50x Puzzle Day Winner",
    "Advent of Code 2024 - All 50 Stars",
    "MIT Coding Contest 2025 - Top 1%",
    "UC Berkeley CALICO Bronze Medal",
    "Times Square NYC Feature",
    "Top 1% Mentor - Topmate",
  ]

  return (
    <section id="achievements" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Achievements & Certifications
          </h2>
          <p className="text-gray-500">
            15+ International Hackathons &bull; 4x Winner &bull; Professional Certifications
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Certifications & Recognitions */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Certificates & Recognitions</h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-[#111111] rounded-xl p-4 border border-gray-800/60 hover:border-gray-700 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Award className="w-4 h-4 text-amber-400" />
                    </div>
                    <p className="text-sm text-gray-300 font-medium">{cert}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hackathon Platforms */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-amber-400" />
              <h3 className="text-lg font-bold text-white">Hackathon Platforms</h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {hackathonPlatforms.map((platform, index) => (
                <div
                  key={index}
                  className="bg-[#111111] rounded-xl p-5 border border-gray-800/60 hover:border-gray-700 transition-all text-center"
                >
                  <p className={`text-lg font-bold ${platform.color} mb-1`}>{platform.name}</p>
                  <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-amber-500/10 rounded text-xs text-amber-400 font-medium">
                    {platform.wins} wins
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <a
              href="https://www.linkedin.com/in/devtayyabsajjad"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-cyan-500/30 text-cyan-400 font-medium rounded-full hover:bg-cyan-500/10 transition-all duration-300 text-sm"
            >
              View All Certifications on LinkedIn
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AchievementsCertifications
