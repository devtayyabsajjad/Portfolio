"use client"

import Image from "next/image"
import { Github, Linkedin, Mail, ArrowDown } from "lucide-react"

const KaggleIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.281.18.046.149.034.238-.036.27l-6.555 6.344 6.836 8.507c.095.104.117.208.075.328z" />
  </svg>
)

const TopmateIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="6" r="4" />
    <path d="M12 12c-4.42 0-8 2.58-8 5.5V20h16v-2.5c0-2.92-3.58-5.5-8-5.5z" />
  </svg>
)

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/devtayyabsajjad", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/devtayyabsajjad", label: "LinkedIn" },
    { icon: KaggleIcon, href: "https://www.kaggle.com/devtayyabsajjad", label: "Kaggle" },
    { icon: TopmateIcon, href: "https://topmate.io/tayyabsajjad", label: "Topmate" },
    { icon: Mail, href: "mailto:devtayyabsajjad@gmail.com", label: "Email" },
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
              Software Engineer @SAJCO | AI & ML Engineer | GenAI Specialist |
              Full Stack Developer | 4x Intl Hackathon Winner @lablab.ai |
              CS50x Harvard Puzzle Day Winner | Global Competitor | Topmate Top 1%
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 mb-16">
              <a
                href="https://drive.google.com/file/d/1NiiRs0HOhrggrUYmz0SoSd0M2mQNt8WS/view?usp=sharing"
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
            <div className="flex justify-center lg:justify-start items-center gap-4">
              <span className="text-sm text-gray-600">Connect:</span>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-full border border-gray-800 flex items-center justify-center text-gray-600 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/5 transition-all duration-300"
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
