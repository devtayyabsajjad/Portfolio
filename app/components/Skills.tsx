"use client"

import { Code, Database, Brain, Cloud, Server, Wrench, Users, Sparkles } from "lucide-react"

const Skills = () => {
  const skillCategories = [
    {
      name: "Programming Languages",
      icon: Code,
      skills: ["C", "C++", "Python", "JavaScript"],
    },
    {
      name: "Backend Development",
      icon: Server,
      skills: ["Python", "FastAPI", "Flask", "Streamlit"],
    },
    {
      name: "AI & Generative AI",
      icon: Sparkles,
      skills: ["Generative AI", "LLMs", "LangGraph", "Agentic AI"],
    },
    {
      name: "Machine Learning",
      icon: Brain,
      skills: ["TensorFlow", "Keras", "OpenCV", "scikit-learn", "PyTorch"],
    },
    {
      name: "Large Language Models",
      icon: Sparkles,
      skills: ["LLaMA", "Claude", "GPT-4", "OpenAI API", "Hugging Face"],
    },
    {
      name: "Databases",
      icon: Database,
      skills: ["MySQL", "Supabase", "MongoDB"],
    },
    {
      name: "DevOps & Cloud",
      icon: Cloud,
      skills: ["Git", "GitHub", "Docker", "Microsoft Azure"],
    },
    {
      name: "Tools & Frameworks",
      icon: Wrench,
      skills: ["VS Code", "Cursor", "Jupyter", "Gradio"],
    },
    {
      name: "Soft Skills",
      icon: Users,
      skills: ["Leadership", "Mentorship", "Problem-Solving", "Communication"],
    },
  ]

  return (
    <section id="skills" className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 scroll-fade-up">
          <span className="inline-block px-4 py-1.5 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium mb-6">
            Technical Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-white">Technologies I </span>
            <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Work With</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            A comprehensive toolkit for building intelligent, scalable solutions
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-6xl mx-auto scroll-fade-up scroll-stagger">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="group bg-[#111111] rounded-2xl p-6 border border-gray-800/60 hover:border-gray-700 transition-all duration-300"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                  <category.icon className="w-5 h-5 text-cyan-400" />
                </div>
                <h3 className="font-semibold text-white">{category.name}</h3>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 bg-[#1a1a1a] text-gray-400 rounded-lg text-sm border border-gray-800/60 hover:text-white hover:border-gray-700 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
