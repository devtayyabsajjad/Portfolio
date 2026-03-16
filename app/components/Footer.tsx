"use client"

import { Github, Linkedin, Mail, ArrowUp } from "lucide-react"

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/devtayyabsajjad", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/devtayyabsajjad", label: "LinkedIn" },
    { icon: Mail, href: "mailto:devtayyabsajjad@gmail.com", label: "Email" },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-[#0a0a0a] border-t border-gray-800/60">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 scroll-fade-up">
          {/* Left */}
          <div className="text-center md:text-left">
            <p className="font-bold text-white">Tayyab Sajjad</p>
            <p className="text-sm text-gray-500">Software Engineer & AI Builder</p>
            <p className="text-xs text-gray-600 mt-1">Building exceptional digital experiences</p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#111111] border border-gray-800/60 flex items-center justify-center text-gray-500 hover:text-cyan-400 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-300"
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4" />
              </a>
            ))}
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500 text-black text-sm font-medium rounded-lg hover:bg-cyan-400 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
            Back to Top
          </button>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-800/60 mt-6 pt-6">
          <p className="text-center text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Tayyab Sajjad. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
