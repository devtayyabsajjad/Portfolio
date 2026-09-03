"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, X, Sparkles, ChevronDown } from "lucide-react"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [moreOpen, setMoreOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const moreRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const sections = [
        "contact", "mentorship", "testimonials", "achievements",
        "projects", "skills", "research", "education",
        "volunteer", "experience", "about", "competitions", "hackathons"
      ]
      let found = false
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element && window.scrollY >= element.offsetTop - 150) {
          setActiveSection(section)
          found = true
          break
        }
      }
      if (!found) setActiveSection("home")
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      window.removeEventListener("scroll", handleScroll)
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const mainNav = [
    { name: "Home", href: "#", id: "home" },
    { name: "About", href: "#about", id: "about" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Contact", href: "#contact", id: "contact" },
  ]

  const moreNav = [
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Volunteer", href: "#volunteer", id: "volunteer" },
    { name: "Competitions", href: "#competitions", id: "competitions" },
    { name: "Experience", href: "#experience", id: "experience" },
    { name: "Education", href: "#education", id: "education" },
    { name: "Research", href: "#research", id: "research" },
    { name: "Achievements", href: "#achievements", id: "achievements" },
    { name: "Hackathons", href: "#hackathons", id: "hackathons" },
    { name: "Mentorship", href: "#mentorship", id: "mentorship" },
    { name: "Testimonials", href: "#testimonials", id: "testimonials" },
  ]

  const allNav = [...mainNav, ...moreNav]
  const isMoreActive = moreNav.some(item => item.id === activeSection)

  return (
    <header className="fixed w-full z-50 flex justify-center px-4 pt-5">
      <nav
        className={`transition-all duration-500 ${scrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-xl shadow-lg shadow-cyan-500/5"
            : "bg-[#0a0a0a]/80 backdrop-blur-md"
          } rounded-full border border-gray-800/60 px-2 py-2`}
      >
        <div className="flex items-center gap-1">
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {mainNav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className={`relative px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ease-out ${activeSection === item.id
                    ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/20"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
              >
                {item.name}
              </a>
            ))}

            {/* More Dropdown */}
            <div className="relative" ref={moreRef}>
              <button
                onClick={() => setMoreOpen(!moreOpen)}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-full transition-all duration-300 ${isMoreActive
                    ? "bg-cyan-500 text-black shadow-lg shadow-cyan-500/20"
                    : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`}
              >
                <Sparkles className={`w-3.5 h-3.5 ${isMoreActive ? "text-black" : "text-cyan-400"}`} />
                More
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`} />
              </button>

              {/* Dropdown Menu */}
              {moreOpen && (
                <div className="absolute top-full right-0 mt-3 w-44 md:w-52 bg-[#111111] rounded-2xl border border-gray-800/60 shadow-2xl shadow-black/50 py-2 animate-fade-in overflow-hidden">
                  {moreNav.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      onClick={() => setMoreOpen(false)}
                      className={`block px-5 py-3 text-sm font-medium transition-all duration-200 ${activeSection === item.id
                          ? "bg-cyan-500/10 text-cyan-400"
                          : "text-gray-400 hover:bg-white/5 hover:text-white"
                        }`}
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden w-10 h-10 rounded-full bg-gray-900 flex items-center justify-center text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden fixed inset-x-4 top-24 bg-[#111111] rounded-2xl shadow-2xl border border-gray-800 p-3 animate-fade-in max-h-[70vh] overflow-y-auto scrollbar-hide">
          <div className="space-y-0.5">
            {allNav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`block px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${activeSection === item.id
                    ? "bg-cyan-500 text-black"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
