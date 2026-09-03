"use client"

import Image from "next/image"
import { ExternalLink, FileText, GraduationCap } from "lucide-react"

const ResearchPublications = () => {
  const scholarUrl = "https://scholar.google.com/citations?user=KSeY2O8AAAAJ&hl=en"

  const publications = [
    {
      title:
        "Cross-Dataset Prediction of Hyperparameter Performance: A Leave-One-Dataset-Out Study on OpenML-CC18",
      venue: "SSRN Preprint",
      year: "2026",
      pages: "20 pages",
      role: "First Author",
      authors: ["Tayyab Sajjad", "Muhammad Ibrahim Qasmi", "Zulqarnain Ali", "Hassan Mehmood"],
      highlights: [
        "0.63 mean Spearman correlation predicting configuration accuracy on datasets the model has never seen",
        "66% lower error than a strong family-mean baseline (0.049 vs 0.142 MAE)",
        "Warm starts land up to 6.1x closer to the best configuration than random search, and the predictor transfers to datasets outside the benchmark",
      ],
      tags: ["Meta-Learning", "Hyperparameter Optimization", "AutoML", "OpenML-CC18", "Scikit-learn"],
      doi: "https://doi.org/10.2139/ssrn.7358802",
      image: "/images/paper-openml-cc18.png",
    },
  ]

  return (
    <section id="research" className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 scroll-fade-up">
          <span className="inline-block px-4 py-1.5 border border-cyan-500/30 text-cyan-400 rounded-full text-sm font-medium mb-6">
            Research &amp; Publications
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-white">Published </span>
            <span className="bg-gradient-to-r from-cyan-400 to-cyan-300 bg-clip-text text-transparent">Research</span>
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            Machine learning research at benchmark scale, built on open data and fully reproducible pipelines
          </p>
        </div>

        {/* Featured Publication */}
        {publications.map((pub, index) => (
          <div
            key={index}
            className="group max-w-5xl mx-auto bg-[#111111] rounded-2xl overflow-hidden border border-gray-800/60 hover:border-gray-700 transition-all duration-300 scroll-fade-up"
          >
            <div className="grid lg:grid-cols-5">
              {/* Paper Image */}
              <div className="relative h-44 sm:h-56 lg:h-auto lg:col-span-2 overflow-hidden bg-[#0d0d0d]">
                <Image
                  src={pub.image}
                  alt={pub.title}
                  fill
                  className="object-cover object-left-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 lg:hidden bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-transparent via-transparent via-75% to-[#111111]" />
              </div>

              {/* Paper Details */}
              <div className="lg:col-span-3 p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="px-2.5 py-1 bg-cyan-500/20 text-cyan-300 text-xs font-medium rounded-md border border-cyan-500/20">
                    {pub.venue} &bull; {pub.year}
                  </span>
                  <span className="flex items-center gap-1 px-2.5 py-1 bg-amber-500/20 text-amber-300 text-xs font-medium rounded-md border border-amber-500/20">
                    <FileText className="w-3 h-3" />
                    {pub.role}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-5 leading-snug">{pub.title}</h3>

                <ul className="space-y-2.5 mb-5">
                  {pub.highlights.map((highlight, highlightIndex) => (
                    <li key={highlightIndex} className="flex items-start gap-2.5 text-gray-400 text-sm leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {pub.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2.5 py-1 bg-[#1a1a1a] text-gray-400 rounded-md text-xs border border-gray-800/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={pub.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 text-black text-sm font-semibold rounded-lg hover:bg-cyan-400 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Read Paper
                  </a>
                  <a
                    href={scholarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-cyan-500/30 text-cyan-400 text-sm font-semibold rounded-lg hover:bg-cyan-500/10 transition-colors"
                  >
                    <GraduationCap className="w-4 h-4" />
                    Google Scholar
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

      </div>
    </section>
  )
}

export default ResearchPublications
