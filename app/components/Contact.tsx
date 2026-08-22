"use client"

import { useState, useRef, useEffect } from "react"
import { Mail, MapPin, Github, Linkedin, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react"

const Contact = () => {
  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
    website: "",
  })
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle")
  const [errorMessage, setErrorMessage] = useState("")
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  // A timer armed by one submission must not fire during the next one, or it flips
  // status back to "idle" and re-enables the button while a request is still open.
  useEffect(() => () => clearTimeout(resetTimer.current), [])

  const scheduleReset = () => {
    clearTimeout(resetTimer.current)
    resetTimer.current = setTimeout(() => setStatus("idle"), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    clearTimeout(resetTimer.current)
    setErrorMessage("")
    setStatus("sending")

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (!res.ok) {
        const { error } = await res.json().catch(() => ({ error: "" }))
        throw new Error(error)
      }

      setStatus("success")
      setFormData({ from_name: "", from_email: "", subject: "", message: "", website: "" })
      scheduleReset()
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "")
      setStatus("error")
      scheduleReset()
    }
  }

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 scroll-fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Let&apos;s Connect
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Ready to bring your next project to life? Let&apos;s discuss how we can create
            something amazing together.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-4 sm:gap-6">
          {/* Contact Form */}
          <div className="md:col-span-3 bg-[#111111] rounded-2xl p-4 sm:p-6 md:p-8 border border-gray-800/60 hover:border-gray-700 transition-all duration-300 scroll-fade-left">
            <h3 className="text-lg font-bold text-white mb-6">Send a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Hidden from people, irresistible to bots. */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={formData.website}
                onChange={handleChange}
                className="absolute left-[-9999px] w-px h-px opacity-0"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-cyan-400 font-medium mb-1.5 block">Name</label>
                  <input
                    type="text"
                    name="from_name"
                    required
                    placeholder="Your name"
                    value={formData.from_name}
                    onChange={handleChange}
                    className="w-full bg-[#1a1a1a] border border-gray-800/60 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-cyan-500/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm text-cyan-400 font-medium mb-1.5 block">Email</label>
                  <input
                    type="email"
                    name="from_email"
                    required
                    placeholder="your.email@example.com"
                    value={formData.from_email}
                    onChange={handleChange}
                    className="w-full bg-[#1a1a1a] border border-gray-800/60 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-cyan-500/30 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm text-cyan-400 font-medium mb-1.5 block">Subject</label>
                <input
                  type="text"
                  name="subject"
                  required
                  placeholder="Project Inquiry"
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-[#1a1a1a] border border-gray-800/60 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-cyan-500/30 transition-colors"
                />
              </div>

              <div>
                <label className="text-sm text-cyan-400 font-medium mb-1.5 block">Message</label>
                <textarea
                  name="message"
                  required
                  placeholder="Tell me about your project..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-[#1a1a1a] border border-gray-800/60 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-cyan-500/30 transition-colors resize-none"
                />
              </div>

              {status === "success" && (
                <div className="flex items-center gap-2 text-emerald-400 text-sm bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-4 py-3">
                  <CheckCircle className="w-4 h-4" />
                  Message sent successfully! I&apos;ll get back to you soon.
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                  <AlertCircle className="w-4 h-4" />
                  {errorMessage || "Failed to send message. Please try again or email me directly."}
                </div>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 py-3 bg-cyan-500 text-black font-medium rounded-lg hover:bg-cyan-400 transition-all duration-300 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Side Info */}
          <div className="md:col-span-2 space-y-4 scroll-fade-right">
            {/* Contact Info */}
            <div className="bg-[#111111] rounded-2xl p-6 border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center">
                    <Mail className="w-4 h-4 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Email</p>
                    <a href="mailto:devtayyabsajjad@gmail.com" className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors">
                      devtayyabsajjad@gmail.com
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center">
                    <MapPin className="w-4 h-4 text-gray-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Location</p>
                    <p className="text-sm text-white">Riyadh, Saudi Arabia</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Follow Me */}
            <div className="bg-[#111111] rounded-2xl p-6 border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
              <h4 className="text-cyan-400 font-semibold mb-4">Follow Me</h4>
              <div className="flex gap-3 flex-wrap">
                <a
                  href="https://github.com/devtayyabsajjad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/devtayyabsajjad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://www.kaggle.com/devtayyabsajjad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.825 23.859c-.022.092-.117.141-.281.141h-3.139c-.187 0-.351-.082-.492-.248l-5.178-6.589-1.448 1.374v5.111c0 .235-.117.352-.351.352H5.505c-.236 0-.354-.117-.354-.352V.353c0-.233.118-.353.354-.353h2.431c.234 0 .351.12.351.353v14.343l6.203-6.272c.165-.165.33-.246.495-.246h3.239c.144 0 .236.06.281.18.046.149.034.233-.036.315l-6.555 6.344 6.836 8.507c.095.104.117.208.075.378" />
                  </svg>
                </a>
                <a
                  href="https://medium.com/@devtayyabsajjad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-lg bg-[#1a1a1a] border border-gray-800/60 flex items-center justify-center text-gray-400 hover:text-white hover:border-gray-700 transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.54 12a6.8 6.8 0 01-6.77 6.82A6.8 6.8 0 010 12a6.8 6.8 0 016.77-6.82A6.8 6.8 0 0113.54 12zM20.96 12c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42M24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75C23.47 6.25 24 8.83 24 12z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Availability */}
            <div className="bg-[#111111] rounded-2xl p-6 border border-gray-800/60 hover:border-gray-700 transition-all duration-300">
              <h4 className="text-cyan-400 font-semibold mb-3">Availability</h4>
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-sm text-white">Open to <span className="font-medium">collaborations</span></span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Whether it&apos;s a contract role, a startup idea, or a hackathon team,
                I&apos;m always up for building something worth building.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Contact
