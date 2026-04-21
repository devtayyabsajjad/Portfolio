"use client"

import { MapPin, Briefcase } from "lucide-react"

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] relative">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 scroll-fade-up">
          <span className="inline-block px-4 py-1.5 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium mb-6">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-white">Who I </span>
            <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Am</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            AI Engineer turning capable models into products people actually use.
          </p>
        </div>

        {/* Background Card */}
        <div className="max-w-3xl mx-auto scroll-fade-up">
          <div className="bg-[#111111] rounded-2xl p-5 sm:p-8 md:p-10 border border-gray-800/60">
            <h3 className="text-xl font-bold text-white mb-6">Background</h3>

            <div className="space-y-5 text-gray-400 leading-relaxed">
              <p>
                I&apos;m <span className="text-cyan-400 font-medium">Tayyab</span>, an AI Engineer.
                I build AI products, compete at a global level, and mentor other engineers.
                The products I build ship across the{" "}
                <span className="text-white font-medium">US, UK, and Netherlands</span>, with a
                focus on LLM integration, conversational AI, and intelligent automation.
              </p>

              <p>
                I compete globally. <span className="text-white font-medium">4x international hackathon winner</span>,
                presenting AI solutions against top teams from around the world.{" "}
                <span className="text-white font-medium">Two titles at LabLab.ai</span>,{" "}
                <span className="text-white font-medium">two at Pak Angels</span>. Last year I placed{" "}
                <span className="text-white font-medium">36th out of 252,800+</span> in Advent of
                Code and <span className="text-white font-medium">66th worldwide</span> at the MIT
                Coding Contest.
              </p>

              <p>
                <span className="text-white font-medium">200+ students</span> mentored, holding a{" "}
                <span className="text-white font-medium">global Top 1% mentor ranking</span> and featured
                on a <span className="text-white font-medium">Times Square billboard in NYC</span>.
              </p>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-gray-800/60 text-sm text-gray-500">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                Riyadh, Saudi Arabia
              </span>
              <span className="flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-cyan-500" />
                Building & Shipping
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
