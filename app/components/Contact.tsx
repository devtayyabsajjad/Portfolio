"use client"

import { useState } from "react"
import { Mail, MapPin, Github, Linkedin, Send, Briefcase } from "lucide-react"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Project Inquiry",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const mailtoLink = `mailto:devtayyabsajjad@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`)}`
    window.location.href = mailtoLink
  }

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 scroll-fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Let&apos;s Connect
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Ready to bring your next project to life? Let&apos;s discuss how we can create
            something amazing together.
          </p>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-6">
          {/* Contact Form */}
          <div className="md:col-span-3 bg-[#111111] rounded-2xl p-6 md:p-8 border border-gray-800/60 scroll-fade-left">
            <h3 className="text-lg font-bold text-white mb-6">Send a Message</h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm text-cyan-400 font-medium mb-1.5 block">Name</label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#1a1a1a] border border-gray-800/60 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-cyan-500/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm text-cyan-400 font-medium mb-1.5 block">Email</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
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
                  placeholder="Tell me about your project..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-[#1a1a1a] border border-gray-800/60 rounded-lg px-4 py-3 text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-cyan-500/30 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-gray-700 to-gray-600 text-white font-medium rounded-lg hover:from-gray-600 hover:to-gray-500 transition-all duration-300 text-sm"
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          </div>

          {/* Right Side Info */}
          <div className="md:col-span-2 space-y-4 scroll-fade-right">
            {/* Contact Info */}
            <div className="bg-[#111111] rounded-2xl p-6 border border-gray-800/60">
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
            <div className="bg-[#111111] rounded-2xl p-6 border border-gray-800/60">
              <h4 className="text-cyan-400 font-semibold mb-4">Follow Me</h4>
              <div className="flex gap-3">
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
              </div>
            </div>

            {/* Availability */}
            <div className="bg-[#111111] rounded-2xl p-6 border border-gray-800/60">
              <h4 className="text-cyan-400 font-semibold mb-3">Availability</h4>
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </span>
                <span className="text-sm text-white">Available for <span className="font-medium">new projects</span></span>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Currently accepting new freelance projects and full-time opportunities.
                Let&apos;s discuss how I can help bring your vision to life.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Contact
