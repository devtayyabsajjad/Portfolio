"use client"

import Image from "next/image"
import { Calendar, MapPin } from "lucide-react"

const Education = () => {
  return (
    <section id="education" className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 scroll-fade-up">
          <span className="inline-block px-4 py-1.5 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium mb-6">
            Academic Background
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Education</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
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
                      <h3 className="font-bold text-white text-lg">Bachelor of Science in Information Technology</h3>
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
    </section>
  )
}

export default Education
