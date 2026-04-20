"use client"

import { Linkedin, Star, ExternalLink } from "lucide-react"

const Testimonials = () => {
  const linkedinRecommendations = [
    {
      name: "Saheed Tijani",
      title: "Software Engineer | Mathematician | Alumni @alx_africa",
      date: "November 24, 2024",
      text: "I've had the pleasure of working with Tayyab on several hackathon projects, and his passion for technology truly inspires me. He brings a deep understanding of AI, machine learning, and full-stack development, always pushing the boundaries of what's possible. His achievements in hackathons simply showcase his ability to innovate and deliver results under pressure. Tayyab is great at solving complex problems and can turn data into actionable insights. I highly recommend him for data science roles.",
    },
    {
      name: "Clémence Joureau",
      title: "Program Management | Agile | Data-Driven Decision Making | AI enthusiast | MBA",
      date: "February 26, 2025",
      text: "I had the pleasure of working with Tayyab during several high-pressure hackathons focused on AI and machine learning. His ability to swiftly break down complex challenges and develop innovative solutions was impressive. Not only does he possess deep technical expertise in designing and optimizing AI/ML models, but his leadership skills truly set him apart. Tayyab naturally stepped up to guide our team under tight deadlines, fostering a collaborative and inclusive environment.",
    },
  ]

  const topmateReviews = [
    {
      rating: 5,
      text: "I've had the privilege of being mentored by Tayyab, and I can confidently say that their guidance has had a profound impact on my journey in AI. Their deep expertise, clarity of thought, and unwavering support helped me navigate complex challenges while always encouraging me to think critically and push my limits. What truly sets Tayyab apart is not just their technical brilliance, but also their genuine dedication to mentoring and sharing knowledge.",
      name: "Clemence Joureau",
      date: "13th May, 2025",
    },
    {
      rating: 5,
      text: "The session was really great and helpful. Everything was explained in a very deep and clear way, covering even the small details. The guidance was on point and practical, which made it easy to understand and relate. Overall, it was a very valuable and insightful session, and I learned a lot from it.",
      name: "Kainat",
      date: "14th Sep, 2025",
    },
    {
      rating: 5,
      text: "This session really made a big difference for me. The mentor was kind, explained things clearly, and really cared about helping me. I now feel more confident and understand things much better.",
      name: "Muhammad Ahmad",
      date: "1st May, 2025",
    },
    {
      rating: 5,
      text: "Mr Tayyab was very helpful and friendly as well. He told exactly what I wanted to know and gave personalised guidance after patiently hearing all my background. 100% best career advisor.",
      name: "Muhammad Bilal",
      date: "22nd Sep, 2025",
    },
    {
      rating: 5,
      text: "Had a great session! It was really helpful and cleared my doubts. Thanks for the guidance!",
      name: "Intizar Mehdi",
      date: "26th Mar, 2025",
    },
    {
      rating: 5,
      text: "Thank you so much for this great session. Your advice on improving my resume and making it more role specific was really helpful. I appreciate your time and support and will definitely use your suggestions.",
      name: "Anonymous",
      date: "6th Mar, 2025",
    },
  ]

  const Stars = ({ count }: { count: number }) => (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${i < count ? "text-amber-400 fill-amber-400" : "text-gray-700"}`}
        />
      ))}
    </div>
  )

  return (
    <section id="testimonials" className="py-16 sm:py-20 md:py-24 bg-[#0a0a0a] relative overflow-hidden">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[radial-gradient(#ffffff06_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16 scroll-fade-up">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Testimonials
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            What colleagues and mentees say about working with me
          </p>
        </div>

        {/* LinkedIn Recommendations */}
        <div className="max-w-5xl mx-auto mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Linkedin className="w-5 h-5 text-blue-400" />
            <h3 className="text-lg font-bold text-white">LinkedIn Recommendations</h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 scroll-stagger">
            {linkedinRecommendations.map((rec, index) => (
              <div
                key={index}
                className="bg-[#111111] rounded-2xl p-6 border border-cyan-500/15 hover:border-cyan-500/30 transition-all duration-300"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <h4 className="font-bold text-white">{rec.name}</h4>
                    <p className="text-gray-500 text-xs mt-0.5 line-clamp-1">{rec.title}</p>
                  </div>
                  <span className="flex-shrink-0 inline-flex items-center gap-1 px-2.5 py-1 bg-blue-500/10 text-blue-400 text-xs font-medium rounded border border-blue-500/20">
                    <Linkedin className="w-3 h-3" />
                    LinkedIn
                  </span>
                </div>
                <p className="text-cyan-400 text-xs mb-4">{rec.date}</p>

                {/* Quote */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  &quot;{rec.text}&quot;
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Topmate Reviews */}
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded bg-purple-500/20 flex items-center justify-center">
                <span className="text-purple-400 text-xs font-bold">T</span>
              </div>
              <h3 className="text-lg font-bold text-white">Topmate Reviews</h3>
            </div>
            <a
              href="https://topmate.io/tayyabsajjad"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-cyan-400 text-sm hover:text-cyan-300 transition-colors"
            >
              View all reviews
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 scroll-stagger">
            {topmateReviews.map((review, index) => (
              <div
                key={index}
                className="bg-[#111111] rounded-2xl p-6 border border-gray-800/60 hover:border-gray-700 transition-all duration-300 flex flex-col"
              >
                {/* Stars */}
                <Stars count={review.rating} />

                {/* Review text */}
                <p className="text-gray-400 text-sm leading-relaxed mt-4 flex-1">
                  &quot;{review.text}&quot;
                </p>

                {/* Author */}
                <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-800/60">
                  <div>
                    <p className="font-semibold text-white text-sm">{review.name}</p>
                    <p className="text-gray-600 text-xs">{review.date}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-purple-500/10 text-purple-400 text-xs font-medium rounded border border-purple-500/20">
                    Topmate
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
