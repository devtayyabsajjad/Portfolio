"use client"

import Image from "next/image"
import { ExternalLink, Github, Sparkles } from "lucide-react"

const Projects = () => {
  const projects = [
    {
      name: "Human to Mars",
      description: "AI-powered portal showcasing Mars exploration with real-time NASA data and interactive learning tools.",
      technologies: ["Groq LLaMA", "NASA APIs", "Streamlit", "Python"],
      github: "https://github.com/devtayyabsajjad/Humans-to-Mars",
      demo: "https://lablab.ai/ai-hackathons/aistronauts-space-agents-on-a-mission/default/humans-to-mars",
      image: "https://cdn.leonardo.ai/users/b4c44e11-8cc9-4c47-b084-cded305deb9e/generations/4c1a6173-6357-4d41-8ae2-ff50c3fdbdb4/AlbedoBase_XL_A_highresolution_photorealistic_landscape_of_the_0.jpg",
      badge: "2nd Place - Lablab.ai",
      category: "AI/ML",
      featured: true,
    },
    {
      name: "Period Care",
      description: "Women's health platform offering personalized support across menstrual phases with AI features.",
      technologies: ["React.js", "AI", "Replit", "Cursor"],
      github: "https://github.com/devtayyabsajjad/PeriodCare",
      demo: "https://lablab.ai/event/replit-and-cursor-hackathon/b-taji-force/period-care",
      image: "https://cdn.leonardo.ai/users/7e9e2c74-137e-4d06-ad43-401a2a0c7509/generations/84aad215-37ab-4251-8721-0ca67fee7efe/AlbedoBase_XL_Period_Care_Empowering_Womens_Health_Delicately_2.jpg",
      badge: "1st Place - Lablab.ai",
      category: "Full-Stack",
      featured: true,
    },
    {
      name: "Dr. Well",
      description: "AI-powered virtual health assistant for patient monitoring and personalized recommendations.",
      technologies: ["Python", "Streamlit", "OpenAI GPT-4"],
      github: "https://github.com/devtayyabsajjad/dr_well",
      demo: "https://drwell.streamlit.app/",
      image: "https://cdn.leonardo.ai/users/7e9e2c74-137e-4d06-ad43-401a2a0c7509/generations/81b8f0e2-a218-4d2b-8b25-a5a9caab3a6a/AlbedoBase_XL_DrWell_an_innovative_AIpowered_health_dashboard_0.jpg",
      badge: "1st Place - Pak Angels",
      category: "AI/ML",
      featured: true,
    },
    {
      name: "EduNexus 2.0",
      description: "AI-powered educational platform using IBM Watson Assistant for personalized learning.",
      technologies: ["IBM Watson", "Hugging Face", "Streamlit"],
      github: "https://github.com/devtayyabsajjad/EDUNEXUS-2.0",
      demo: "https://edunexus-2.streamlit.app/",
      image: "https://cdn.leonardo.ai/users/b4c44e11-8cc9-4c47-b084-cded305deb9e/generations/ee97b67e-ab31-4329-8bc2-6e23bf3d86ef/AlbedoBase_XL_A_futuristic_digital_painting_of_an_AIpowered_vi_2.jpg",
      category: "AI/ML",
      featured: false,
    },
    {
      name: "BizNexus AI",
      description: "BizNexus transforms business strategy with powerful AI-driven data insights.",
      technologies: ["Python", "IBM Granite", "AI", "Streamlit"],
      github: "https://github.com/devtayyabsajjad/BizNexus-AI",
      demo: "https://lablab.ai/ai-hackathons/generative-ai-hackathon-with-ibm-granite/default/biznexus-ai",
      image: "https://cdn.leonardo.ai/users/b4c44e11-8cc9-4c47-b084-cded305deb9e/generations/1f12817b-2432-6620-9cac-4bb37d61ff40/lucid-origin_A_futuristic_dark-themed_digital_command_center_displaying_multiple_holographic_-0.jpg",
      category: "AI/ML",
      featured: false,
    },
    {
      name: "Sehat Connect",
      description: "An AI-powered virtual health assistant offering personalized medical and nutrition guidance with a user-friendly interface.",
      technologies: ["Python", "AI", "Streamlit", "NLP"],
      github: "https://github.com/devtayyabsajjad/Sehat-Connect",
      demo: "https://devpost.com/software/virtual-doctor-m6ajw0",
      image: "https://cdn.leonardo.ai/users/b4c44e11-8cc9-4c47-b084-cded305deb9e/generations/1f128199-9a7a-63f0-adab-2d05909469bb/lucid-origin_A_friendly_cartoon-style_humanoid_robot_doctor_with_glowing_cyan_eyes_and_a_warm-0.jpg",
      category: "AI/ML",
      featured: false,
    },
  ]

  return (
    <section id="projects" className="py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16 scroll-fade-up">
          <span className="inline-block px-4 py-1.5 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium mb-6">
            Featured Projects
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-white">Creative </span>
            <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Solutions</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A showcase of innovative solutions and cutting-edge technologies
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto scroll-fade-up scroll-stagger">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-[#111111] rounded-2xl overflow-hidden border border-gray-800/60 hover:border-gray-700 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-36 sm:h-44 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />

                {/* Category badge */}
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 bg-cyan-500/20 backdrop-blur-sm text-cyan-300 text-xs font-medium rounded-md border border-cyan-500/20">
                    {project.category}
                  </span>
                </div>

                {/* Winner badge */}
                {project.badge && (
                  <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 bg-amber-500/20 backdrop-blur-sm text-amber-300 text-xs font-medium rounded-md border border-amber-500/20">
                    <Sparkles className="w-3 h-3" />
                    {project.badge}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-white mb-2">{project.name}</h3>
                <p className="text-gray-500 text-sm mb-4 line-clamp-2">{project.description}</p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2.5 py-1 bg-[#1a1a1a] text-gray-400 rounded-md text-xs border border-gray-800/60"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action buttons */}
                <div className="flex gap-2">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 bg-cyan-500 text-black text-sm font-medium rounded-lg hover:bg-cyan-400 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Live Demo
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 border border-gray-700 text-gray-300 text-sm font-medium rounded-lg hover:border-gray-600 hover:text-white transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    Source
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="https://github.com/devtayyabsajjad"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-cyan-500/30 text-cyan-400 font-medium rounded-full hover:bg-cyan-500/10 transition-all duration-300 text-sm"
          >
            View All Projects
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Projects
