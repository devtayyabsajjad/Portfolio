"use client"

import { ExternalLink, Heart, Users, Flower2, BookOpen } from "lucide-react"

const MentorshipSection = () => {
  const badges = [
    { label: "Community Care", description: "Recognized for community impact", icon: Users, color: "text-cyan-400" },
    { label: "People's Choice", description: "Community favorite mentor", icon: Heart, color: "text-pink-400" },
    { label: "Top 1%", description: "Ranked in the top 1% of all mentors", icon: Flower2, color: "text-purple-400" },
    { label: "25 Bookings", description: "Completed mentorship sessions", icon: BookOpen, color: "text-amber-400" },
  ]

  const badgeCards = [
    {
      icon: Users,
      label: "Community\nCare",
      bgFrom: "from-slate-700/60",
      bgTo: "to-slate-800/80",
      iconColor: "text-cyan-300",
      iconBg: "bg-cyan-500/20",
    },
    {
      icon: Heart,
      label: "People's\nChoice",
      bgFrom: "from-rose-900/40",
      bgTo: "to-slate-800/80",
      iconColor: "text-pink-400",
      iconBg: "bg-pink-500/20",
    },
    {
      icon: Flower2,
      label: "Top 1%",
      bgFrom: "from-purple-900/40",
      bgTo: "to-slate-800/80",
      iconColor: "text-purple-400",
      iconBg: "bg-purple-500/20",
    },
    {
      icon: BookOpen,
      label: "25",
      subtitle: "Bookings",
      bgFrom: "from-gray-200/10",
      bgTo: "to-gray-100/5",
      iconColor: "text-gray-700",
      iconBg: "bg-transparent",
      isLight: true,
    },
  ]

  return (
    <section id="mentorship" className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12 scroll-fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Mentorship
          </h2>
          <p className="text-gray-500">
            Helping developers grow through 1-on-1 mentorship sessions
          </p>
        </div>

        {/* Mentorship Card */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#111111] rounded-2xl border border-gray-800/60 hover:border-gray-700 transition-all duration-300 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Left - Badge Cards Visual */}
              <div className="bg-[#0d0d0d] p-5 sm:p-8 flex flex-col items-center justify-center scroll-fade-left">
                <div className="grid grid-cols-2 gap-3 mb-6 w-full max-w-[320px] sm:max-w-[280px]">
                  {badgeCards.map((badge, index) => (
                    <div
                      key={index}
                      className={`relative rounded-2xl p-4 flex flex-col items-center justify-center text-center aspect-square bg-gradient-to-b ${badge.bgFrom} ${badge.bgTo} border border-gray-700/30 overflow-hidden`}
                    >
                      {badge.isLight ? (
                        <>
                          <div className="bg-gray-200/90 rounded-2xl absolute inset-0" />
                          <div className="relative z-10 flex flex-col items-center">
                            <span className="text-3xl font-bold text-gray-800 mb-0.5">{badge.label}</span>
                            <span className="text-sm text-gray-600 font-medium">{badge.subtitle}</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <badge.icon className={`w-8 h-8 ${badge.iconColor} mb-2`} />
                          <span className="text-white text-sm font-semibold leading-tight whitespace-pre-line">{badge.label}</span>
                        </>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-gray-500 text-sm">Featured on Times Square, NYC</p>
              </div>

              {/* Right - Content */}
              <div className="p-5 sm:p-8 scroll-fade-right">
                <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
                  Topmate Mentorship
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  Providing 1-on-1 mentorship sessions on software engineering,
                  hackathons, AI development, and career guidance through Topmate.
                  I&apos;m recognized as a top mentor helping developers worldwide.
                </p>

                {/* Badges Grid */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {badges.map((badge, index) => (
                    <div
                      key={index}
                      className="bg-[#1a1a1a] rounded-lg p-3 border border-gray-800/60"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <badge.icon className={`w-3.5 h-3.5 ${badge.color}`} />
                        <p className={`text-sm font-semibold ${badge.color}`}>{badge.label}</p>
                      </div>
                      <p className="text-xs text-gray-500">{badge.description}</p>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href="https://topmate.io/tayyabsajjad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 bg-cyan-500 text-black font-medium rounded-lg hover:bg-cyan-400 transition-colors text-sm"
                >
                  Book a Session on Topmate
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MentorshipSection
