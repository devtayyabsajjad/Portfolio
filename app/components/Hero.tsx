"use client"

import Image from "next/image"
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react"

const KaggleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.281.18.046.149.034.238-.036.27l-6.555 6.344 6.836 8.507c.095.104.117.208.075.328z" />
  </svg>
)

const ScholarIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M5.242 13.769L0 9.5 12 0l12 9.5-5.242 4.269C17.548 11.249 14.978 9.5 12 9.5c-2.977 0-5.548 1.748-6.758 4.269zM12 10a7 7 0 1 0 0 14 7 7 0 0 0 0-14z" />
  </svg>
)

const LeetCodeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
  </svg>
)

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/devtayyabsajjad", label: "GitHub", hover: "hover:text-white hover:border-white/40 hover:bg-white/5" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/devtayyabsajjad", label: "LinkedIn", hover: "hover:text-[#0A66C2] hover:border-[#0A66C2]/40 hover:bg-[#0A66C2]/5" },
    { icon: KaggleIcon, href: "https://www.kaggle.com/devtayyabsajjad", label: "Kaggle", hover: "hover:text-[#20BEFF] hover:border-[#20BEFF]/40 hover:bg-[#20BEFF]/5" },
    { icon: ScholarIcon, href: "https://scholar.google.com/citations?user=KSeY2O8AAAAJ&hl=en", label: "Google Scholar", hover: "hover:text-[#4285F4] hover:border-[#4285F4]/40 hover:bg-[#4285F4]/5" },
    { icon: LeetCodeIcon, href: "https://leetcode.com/u/devtayyabsajjad/", label: "LeetCode", hover: "hover:text-[#FFA116] hover:border-[#FFA116]/40 hover:bg-[#FFA116]/5" },
    { icon: Mail, href: "mailto:devtayyabsajjad@gmail.com", label: "Email", hover: "hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/5" },
  ]

  return (
    <section className="min-h-screen flex items-center relative overflow-hidden bg-[#0a0a0a]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-16 xl:px-20 pt-28 sm:pt-32 pb-12 sm:pb-16 relative z-10">
        <div className="flex flex-col lg:flex-row items-center lg:items-center gap-10 md:gap-16 lg:gap-0 lg:justify-between">

          {/* Left Content */}
          <div className="flex-shrink-0 text-center lg:text-left lg:max-w-[50%]">
            {/* Name */}
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[8rem] xl:text-[9rem] font-bold leading-[1.1] mb-6 lg:mb-8 tracking-tight">
              <span className="text-white block">Tayyab</span>
              <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent block pb-6">
                Sajjad
              </span>
            </h1>

            {/* Mobile & Tablet Profile Image - sits between name and roles */}
            <div className="lg:hidden flex justify-center mb-8">
              <div className="relative w-[220px] h-[275px] sm:w-[260px] sm:h-[325px] md:w-[300px] md:h-[375px]">
                <div className="absolute -inset-10 bg-cyan-500/[0.07] rounded-full blur-[70px]" />
                <div className="absolute -inset-[1.5px] rounded-[1.4rem] bg-gradient-to-b from-cyan-400/40 via-cyan-500/20 to-cyan-600/5" />
                <div className="relative w-full h-full rounded-[1.3rem] overflow-hidden bg-[#111]">
                  <Image
                    src="/img.png"
                    alt="Tayyab Sajjad"
                    fill
                    className="object-cover object-top"
                    priority
                    sizes="(max-width: 640px) 220px, (max-width: 768px) 260px, 300px"
                  />
                  <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-10 bg-[#181818]/90 backdrop-blur-sm text-white px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border border-cyan-500/20 whitespace-nowrap shadow-xl shadow-black/30">
                  Software <span className="text-cyan-400 font-semibold">Engineer</span>
                </div>
              </div>
            </div>

            {/* Roles */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-3 mb-7">
              <span className="text-cyan-400 font-semibold text-sm sm:text-[17px]">AI Engineer</span>
              <span className="text-gray-600 text-lg sm:text-xl">&bull;</span>
              <span className="text-gray-500 text-sm sm:text-[17px]">Hackathon Winner</span>
              <span className="text-gray-600 text-lg sm:text-xl">&bull;</span>
              <span className="text-gray-500 text-sm sm:text-[17px]">Tech Mentor</span>
            </div>

            {/* Description */}
            <p className="text-gray-500 text-sm sm:text-[17px] max-w-[480px] mx-auto lg:mx-0 mb-10 leading-[1.7]">
              Software Engineer | AI & ML Engineer | GenAI Specialist |
              Full Stack Developer | 4x Intl Hackathon Winner @lablab.ai |
              CS50x Harvard Puzzle Day Winner | Global Competitor | Topmate Top 1%
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-16">
              <a
                href="https://drive.google.com/file/d/1jYweHBURPWvdTXQxOsaDhpUI6LsIPsPW/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-cyan-500 text-black font-semibold py-3.5 px-8 rounded-full hover:bg-cyan-400 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25"
              >
                Download Resume
              </a>
              <a
                href="https://topmate.io/tayyabsajjad"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-cyan-400 font-semibold py-3.5 px-8 rounded-full border border-cyan-500/30 hover:bg-cyan-400 hover:text-black hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/25 transition-all duration-300"
              >
                Book a Call
              </a>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-4">
              <span className="text-sm text-gray-600">Connect:</span>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group w-11 h-11 rounded-full border border-gray-800 flex items-center justify-center text-gray-600 ${social.hover} transition-all duration-300`}
                  aria-label={social.label}
                >
                  <social.icon className="w-[18px] h-[18px]" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Content - Profile Image (desktop only) */}
          <div className="relative flex-shrink-0 hidden lg:block">
            {/* Soft cyan ambient glow behind image */}
            <div className="absolute -inset-16 bg-cyan-500/[0.07] rounded-full blur-[80px]" />

            {/* Image wrapper */}
            <div className="relative w-[240px] h-[300px] sm:w-[280px] sm:h-[360px] md:w-[340px] md:h-[420px] lg:w-[380px] lg:h-[470px] xl:w-[400px] xl:h-[500px] max-w-full">
              {/* Cyan gradient border glow */}
              <div className="absolute -inset-[1.5px] rounded-[1.4rem] bg-gradient-to-b from-cyan-400/40 via-cyan-500/20 to-cyan-600/5" />

              {/* Image */}
              <div className="relative w-full h-full rounded-[1.3rem] overflow-hidden bg-[#111]">
                <Image
                  src="/img.png"
                  alt="Tayyab Sajjad"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 340px, 400px"
                />
                {/* Bottom fade into background */}
                <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
              </div>

              {/* Badge overlapping bottom of image */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-10 bg-[#181818]/90 backdrop-blur-sm text-white px-5 py-2.5 rounded-xl text-sm font-medium border border-cyan-500/20 whitespace-nowrap shadow-xl shadow-black/30">
                Software <span className="text-cyan-400 font-semibold">Engineer</span>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator - bottom center */}
        <button
          onClick={() => {
            const nextSection = document.querySelector("section:nth-of-type(2)")
            nextSection?.scrollIntoView({ behavior: "smooth" })
          }}
          className="hidden lg:flex flex-col items-center gap-2 absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer group"
        >
          <span className="text-[10px] text-gray-500 uppercase tracking-[0.25em] group-hover:text-gray-400 transition-colors">Scroll to explore</span>
          <div className="w-10 h-10 rounded-full border border-cyan-500/30 flex items-center justify-center group-hover:border-cyan-500/50 group-hover:bg-cyan-500/5 transition-all">
            <ArrowDown className="w-4 h-4 text-cyan-400 animate-bounce" />
          </div>
        </button>
      </div>
    </section>
  )
}

export default Hero
