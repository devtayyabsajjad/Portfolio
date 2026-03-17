"use client"

import Image from "next/image"
import { Award, ExternalLink, Trophy, Calendar } from "lucide-react"

const AchievementsCertifications = () => {
  const certifications = [
    {
      name: "Google Code Jam 2023",
      org: "Google",
      image: "https://drive.google.com/thumbnail?id=1FJRqELpn9Ts2X-UFkggMOtuSeuxBQWuA&sz=w800",
    },
    {
      name: "Wordsprint Hackathon 5.0",
      org: "Pak Angels",
      image: "https://media.licdn.com/dms/image/v2/D4E2DAQHWO06NMDpPAg/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1732366236470?e=1774267200&v=beta&t=9tCs-1jxSF7IzRfvh2c3MU1CD8Do65gP4p4RuienYis",
    },
    {
      name: "United Hacks V4",
      org: "Devpost",
      image: "https://media.licdn.com/dms/image/v2/D4E2DAQF1N5YvHttiIg/profile-treasury-image-shrink_800_800/profile-treasury-image-shrink_800_800/0/1737988916504?e=1774267200&v=beta&t=k3_fOdSawKNY05moDCB0NdeRmrPm4eSzsRG4-wVxV9I",
    },
    {
      name: "CS50x Puzzle Day 2025",
      org: "Harvard",
      image: "https://media.licdn.com/dms/image/v2/D4E2DAQHeoAt9a52O_A/profile-treasury-image-shrink_800_800/B4EZgNN2iaHIAY-/0/1752568393582?e=1774267200&v=beta&t=irTHYnnnQgtWdnBJwEcuTdKxlCk4j_1XA4hgpq6fM1Y",
    },
  ]

  const hackathonPlatforms = [
    {
      name: "Lablab.ai",
      subtitle: "Hackathons",
      count: "5+",
      image: "https://media.licdn.com/dms/image/v2/D4D0BAQFADxlWWIYQkA/company-logo_200_200/B4DZq19tCZJMAM-/0/1763989443119/lablab_ai_logo?e=2147483647&v=beta&t=EyyFxYf2vikvTXOqLGp7ZBGD0mF6aNavUDTRusRL9eQ",
    },
    {
      name: "Devpost",
      subtitle: "Hackathons",
      count: "3+",
      image: "https://d2dmyh35ffsxbl.cloudfront.net/assets/reimagine2/devpost-logo-25d0005ec83e3b9ef6fce93235bb6d642d7c828f31758ebdb5b7ee87de7d45c3.svg",
    },
    {
      name: "GenerativeAI",
      subtitle: "Hackathons",
      count: "2+",
      image: "https://static.vecteezy.com/system/resources/previews/055/687/055/non_2x/rectangle-gemini-google-icon-symbol-logo-free-png.png",
    },
    {
      name: "Pak Angels",
      subtitle: "Hackathons",
      count: "2",
      image: "https://media.licdn.com/dms/image/v2/C4D0BAQFWjW-l1BBrsg/company-logo_400_400/company-logo_400_400/0/1679828393668?e=2147483647&v=beta&t=40daSlbFkF3OAyvFTiYkLqm5r7eByiu11ZS9xKCmSTs",
    },
    {
      name: "iCode Guru",
      subtitle: "Hackathons",
      count: "2",
      image: "https://icode.guru/wp-content/uploads/2024/05/image-1.png",
    },
  ]

  return (
    <section id="achievements" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 scroll-fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Achievements & Certifications
          </h2>
          <p className="text-gray-500">
            15+ International Hackathons &bull; 4x Winner &bull; Professional Certifications
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Certificates & Recognitions */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <Award className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-bold text-cyan-400">Certificates & Recognitions</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 scroll-stagger">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="group bg-[#111111] rounded-xl overflow-hidden border border-gray-800/60 hover:border-gray-700 transition-all duration-300"
                >
                  <div className="relative h-36 overflow-hidden">
                    <Image
                      src={cert.image}
                      alt={cert.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-semibold text-white line-clamp-1">{cert.name}</p>
                    <p className="text-xs text-gray-500">{cert.org}</p>
                  </div>
                </div>
              ))}

              {/* More Certificates Card */}
              <a
                href="https://www.linkedin.com/in/devtayyabsajjad"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#111111] rounded-xl border border-cyan-500/20 hover:border-cyan-500/40 transition-all duration-300 flex flex-col items-center justify-center p-6 text-center"
              >
                <p className="text-3xl font-bold text-cyan-400 mb-1">15+</p>
                <p className="text-sm font-semibold text-white mb-0.5">More Certificates</p>
                <p className="text-xs text-gray-500 mb-3">LinkedIn</p>
                <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-md text-cyan-400 text-xs font-medium group-hover:bg-cyan-500/20 transition-colors">
                  View on LinkedIn
                  <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            </div>
          </div>

          {/* Hackathons & Tech Events */}
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-8">
              <Calendar className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-bold text-cyan-400">Hackathons & Tech Events</h3>
            </div>

            <div className="space-y-6 scroll-fade-up">
              {/* FAST Daira - Full Width */}
              <div className="bg-[#111111] rounded-2xl overflow-hidden border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
                <div className="flex flex-col gap-1.5 p-3">
                  <div className="relative w-full h-64 sm:h-80 md:h-96 rounded-xl overflow-hidden">
                    <Image
                      src="https://media.licdn.com/dms/image/v2/D4E22AQGkwYWQHHNNNQ/feedshare-shrink_2048_1536/B4EZaZaWYQHMAw-/0/1746330544070?e=1775088000&v=beta&t=efrYZvxrb1yL91Lukm6a6Pp-AfXQGuQ8BroeY354quU"
                      alt="FAST Daira"
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      unoptimized
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden">
                      <Image
                        src="https://media.licdn.com/dms/image/v2/D4E22AQGkKEOzwUnpfA/feedshare-shrink_1280/B4EZaZaWYMHkAk-/0/1746330543883?e=1775088000&v=beta&t=26pvEoh_Dt2RrUb8J2nhFNYnfOWuUR0YudY-HM2v1cg"
                        alt="FAST Daira"
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        unoptimized
                      />
                    </div>
                    <div className="relative h-40 sm:h-48 rounded-xl overflow-hidden">
                      <Image
                        src="https://hassanmehmood1.com/unihack/fast/3.jpg"
                        alt="FAST Daira"
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        unoptimized
                      />
                    </div>
                  </div>
                </div>
                <div className="px-5 py-4">
                  <h4 className="text-lg font-bold text-white">FAST Daira</h4>
                  <p className="text-gray-500 text-sm">FAST University</p>
                </div>
              </div>

              {/* Oracle & Tuwaiq - 2 Columns */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Oracle AI World Tour 2026 */}
                <div className="bg-[#111111] rounded-2xl overflow-hidden border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
                  <div className="flex flex-col gap-1.5 p-3">
                    <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden">
                      <Image
                        src="https://media.licdn.com/dms/image/v2/D4E22AQGpBgFhjPYUfg/feedshare-shrink_1280/B4EZwDIGRWIMAc-/0/1769578980866?e=1775088000&v=beta&t=Xgp9yu2riedLX7SJrDcv6hJO2cl1X5OhYXNwUoo_j88"
                        alt="Oracle AI World Tour 2026"
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        unoptimized
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="relative h-32 sm:h-40 rounded-xl overflow-hidden">
                        <Image
                          src="https://media.licdn.com/dms/image/v2/D4E22AQHk8hlXfHkuiA/feedshare-shrink_1280/B4EZwDIGRLJgAc-/0/1769578980733?e=1775088000&v=beta&t=x0H7P0ga_VlZJb2QsVrOqVbRVrtEubMFMgbVRXufcZY"
                          alt="Oracle AI World Tour 2026"
                          fill
                          className="object-cover transition-transform duration-700 hover:scale-105"
                          unoptimized
                        />
                      </div>
                      <div className="relative h-32 sm:h-40 rounded-xl overflow-hidden">
                        <Image
                          src="https://media.licdn.com/dms/image/v2/D4E22AQH0DzfsYo5Xyg/feedshare-shrink_1280/B4EZwDIGRuHoAc-/0/1769578980764?e=1775088000&v=beta&t=OaxzaHh7bLkW6cwAhItMtslBBUFZCOSeg8kVeHJnbLc"
                          alt="Oracle AI World Tour 2026"
                          fill
                          className="object-cover transition-transform duration-700 hover:scale-105"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                  <div className="px-5 py-4">
                    <h4 className="text-lg font-bold text-white">Oracle AI World Tour 2026</h4>
                    <p className="text-gray-500 text-sm">Oracle</p>
                  </div>
                </div>

                {/* 8th Tuwaiq Program */}
                <div className="bg-[#111111] rounded-2xl overflow-hidden border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
                  <div className="flex flex-col gap-1.5 p-3">
                    <div className="relative w-full h-56 sm:h-64 rounded-xl overflow-hidden">
                      <Image
                        src="https://media.licdn.com/dms/image/v2/D4E22AQGOh2qcaI2Cfg/feedshare-shrink_1280/B4EZwtC_0KG0Ac-/0/1770282286614?e=1775088000&v=beta&t=cGz6lJ4K8YNc_w4lCq86Q2CsRmmw2blMWq0aTdIqj4c"
                        alt="8th Tuwaiq Program"
                        fill
                        className="object-cover transition-transform duration-700 hover:scale-105"
                        unoptimized
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="relative h-32 sm:h-40 rounded-xl overflow-hidden">
                        <Image
                          src="https://media.licdn.com/dms/image/v2/D4E22AQFvnm_9FL-BuA/feedshare-shrink_1280/B4EZwtC_5sIMAc-/0/1770282287027?e=1775088000&v=beta&t=WfxzBeOZ-h_gc9bkbTSuY0eK3jm41hXPHrWdUhKNp2E"
                          alt="8th Tuwaiq Program"
                          fill
                          className="object-cover transition-transform duration-700 hover:scale-105"
                          unoptimized
                        />
                      </div>
                      <div className="relative h-32 sm:h-40 rounded-xl overflow-hidden">
                        <Image
                          src="https://media.licdn.com/dms/image/v2/D4E22AQHVNLnXFEfkZg/feedshare-shrink_2048_1536/B4EZwtC_4GH8Ak-/0/1770282286963?e=1775088000&v=beta&t=Y_o4YDvxZW3dUBVmqgpj6GJTkre0_VR7YMvqGhMOBBw"
                          alt="8th Tuwaiq Program"
                          fill
                          className="object-cover transition-transform duration-700 hover:scale-105"
                          unoptimized
                        />
                      </div>
                    </div>
                  </div>
                  <div className="px-5 py-4">
                    <h4 className="text-lg font-bold text-white">8th Tuwaiq Program</h4>
                    <p className="text-gray-500 text-sm">Tuwaiq Academy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hackathon Platforms */}
          <div>
            <div className="flex items-center gap-2 mb-8">
              <Trophy className="w-5 h-5 text-cyan-400" />
              <h3 className="text-lg font-bold text-cyan-400">Hackathon Platforms</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 scroll-stagger">
              {hackathonPlatforms.map((platform, index) => (
                <div
                  key={index}
                  className="group bg-[#111111] rounded-xl overflow-hidden border border-gray-800/60 hover:border-gray-700 transition-all duration-300"
                >
                  {/* Logo area */}
                  <div className="relative h-32 bg-[#0d0d0d] flex items-center justify-center p-4">
                    <Image
                      src={platform.image}
                      alt={platform.name}
                      width={100}
                      height={100}
                      className="object-contain max-h-20"
                      unoptimized
                    />
                    {/* Count badge */}
                    <span className="absolute top-3 right-3 px-2 py-0.5 bg-cyan-500 text-black text-xs font-bold rounded-md">
                      {platform.count}
                    </span>
                  </div>
                  {/* Name */}
                  <div className="p-3 text-center border-t border-gray-800/60">
                    <p className="text-sm font-bold text-white">{platform.name}</p>
                    <p className="text-xs text-gray-500">{platform.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AchievementsCertifications
