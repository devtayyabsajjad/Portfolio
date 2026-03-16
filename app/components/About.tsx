"use client"

import { MapPin, Briefcase } from "lucide-react"

const About = () => {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 scroll-fade-up">
          <span className="inline-block px-4 py-1.5 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium mb-6">
            About Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-white">Who I </span>
            <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Am</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed">
            A passionate AI engineer with expertise in building enterprise-grade
            solutions, winning hackathons, and mentoring developers. I transform
            complex ideas into elegant digital solutions.
          </p>
        </div>

        {/* Background Card */}
        <div className="max-w-3xl mx-auto scroll-fade-up">
          <div className="bg-[#111111] rounded-2xl p-8 md:p-10 border border-gray-800/60">
            <h3 className="text-xl font-bold text-white mb-6">Background</h3>

            <div className="space-y-5 text-gray-400 leading-relaxed">
              <p>
                A person. A developer. A challenger. Or you can better say &mdash;{" "}
                <span className="text-cyan-400 font-medium">Tayyab</span>.
              </p>

              <p>
                I have a thrive for everything. I want to see what I can achieve in life &mdash;
                not by sitting idle, but by working as hard as I can. Even when things aren&apos;t
                in my favor, I push forward with determination and purpose.
              </p>

              <p>
                My journey includes working as an <span className="text-white font-medium">AI Engineer at SAJCO</span> in
                Riyadh, winning <span className="text-white font-medium">Harvard&apos;s CS50x Puzzle Day 2025</span>,
                ranking <span className="text-white font-medium">36th globally</span> in Advent of Code 2024 out of
                252,800+ participants, and mentoring 200+ students worldwide.
              </p>

              <p>
                I believe in growth through action &mdash; learning by doing, failing fast,
                and rising stronger. Every line of code I write is a step toward something greater.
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
                Open to Opportunities
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
