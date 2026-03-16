"use client"

import Image from "next/image"
import { Trophy, ExternalLink, Sparkles } from "lucide-react"

const HackathonWinners = () => {
  const hackathons = [
    {
      name: "Human to Mars",
      platform: "Lablab.ai",
      description: "AI-powered Mars exploration portal with NASA data",
      link: "https://lablab.ai/ai-hackathons/aistronauts-space-agents-on-a-mission/default/humans-to-mars",
      image: "https://cdn.leonardo.ai/users/b4c44e11-8cc9-4c47-b084-cded305deb9e/generations/4c1a6173-6357-4d41-8ae2-ff50c3fdbdb4/AlbedoBase_XL_A_highresolution_photorealistic_landscape_of_the_0.jpg",
      badge: "2nd Place - Lablab.ai",
    },
    {
      name: "Period Care",
      platform: "Lablab.ai",
      description: "Women's health platform with AI-powered support",
      link: "https://lablab.ai/ai-hackathons/replit-and-cursor-hackathon/b-taji-force/period-care?_gl=1*16d7mwr*_up*MQ..*_ga*MzI4NTc5MDQuMTc3MzY1NTE5NQ..*_ga_0DKXC1L0Y7*czE3NzM2NTUxOTQkbzEkZzAkdDE3NzM2NTUxOTQkajYwJGwwJGg2OTg3NDI3NDA.",
      image: "https://cdn.leonardo.ai/users/7e9e2c74-137e-4d06-ad43-401a2a0c7509/generations/84aad215-37ab-4251-8721-0ca67fee7efe/AlbedoBase_XL_Period_Care_Empowering_Womens_Health_Delicately_2.jpg",
      badge: "1st Place - Lablab.ai",
    },
    {
      name: "Dr. Well",
      platform: "Pak Angels",
      description: "AI virtual health assistant for patient monitoring",
      link: "https://github.com/devtayyabsajjad/dr_well",
      image: "https://cdn.leonardo.ai/users/7e9e2c74-137e-4d06-ad43-401a2a0c7509/generations/81b8f0e2-a218-4d2b-8b25-a5a9caab3a6a/AlbedoBase_XL_DrWell_an_innovative_AIpowered_health_dashboard_0.jpg",
      badge: "1st Place - Pak Angels",
    },
    {
      name: "Wordsprint Hackathon 5.0",
      platform: "Pak Angels",
      description: "Competitive hackathon showcasing AI innovation",
      link: "https://www.linkedin.com/in/devtayyabsajjad/overlay/1733253853148/single-media-viewer/?profileId=ACoAAEF68VIBwMWtkuE9qkrvbg772BGffwDeFC0",
      image: "https://media.licdn.com/dms/image/v2/D4E2DAQE832XLGdwNew/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1733253760741?e=1774263600&v=beta&t=mJ2XjZfJdAO7slRzR9WrLjKxyrEqSNGkgXR2h9W82ys",
      badge: "2nd Place - Pak Angels",
    },
  ]

  const stats = [
    { value: "4+", label: "Hackathons Won" },
    { value: "AI/ML", label: "Technologies" },
    { value: "15+", label: "Competitions" },
    { value: "200+", label: "Students Mentored" },
  ]

  return (
    <section id="hackathons" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12 scroll-fade-up">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Trophy className="w-8 h-8 text-amber-400" />
            <h2 className="text-4xl sm:text-5xl font-bold text-white">Hackathon Winners</h2>
          </div>
          <p className="text-gray-500">4+ Consecutive Victories</p>
        </div>

        {/* Hackathon Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto mb-16 scroll-fade-up scroll-stagger">
          {hackathons.map((hack, index) => (
            <div
              key={index}
              className="group bg-[#111111] rounded-2xl overflow-hidden border border-gray-800/60 hover:border-gray-700 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-32 sm:h-40 overflow-hidden">
                <Image
                  src={hack.image}
                  alt={hack.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />

                {/* Winner badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 bg-amber-500/20 backdrop-blur-sm text-amber-300 text-xs font-medium rounded-md border border-amber-500/20">
                  <Sparkles className="w-3 h-3" />
                  {hack.badge}
                </div>

                {/* Trophy */}
                <div className="absolute top-3 right-3">
                  <div className="w-7 h-7 rounded-full bg-amber-500/20 backdrop-blur-sm flex items-center justify-center border border-amber-500/20">
                    <Trophy className="w-3.5 h-3.5 text-amber-400" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-1">{hack.name}</h3>
                <p className="text-cyan-400 text-sm font-medium mb-2">{hack.platform}</p>
                <p className="text-gray-500 text-sm mb-4">{hack.description}</p>

                <a
                  href={hack.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-gray-400 text-sm hover:text-cyan-400 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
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

export default HackathonWinners
