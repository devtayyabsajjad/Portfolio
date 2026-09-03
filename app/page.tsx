import Header from "./components/Header"
import Hero from "./components/Hero"
import TimesSquareFeature from "./components/TimesSquareFeature"
import HackathonWinners from "./components/HackathonWinners"
import About from "./components/About"
import VolunteerExperience from "./components/VolunteerExperience"
import Education from "./components/Education"
import CodingCompetitions from "./components/CodingCompetitions"
import Experience from "./components/Experience"
import ResearchPublications from "./components/ResearchPublications"
import Skills from "./components/Skills"
import Projects from "./components/Projects"
import AchievementsCertifications from "./components/AchievementsCertifications"
import MentorshipSection from "./components/MentorshipSection"
import Testimonials from "./components/Testimonials"
import Contact from "./components/Contact"
import Footer from "./components/Footer"
import ScrollAnimations from "./components/ScrollAnimations"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <ScrollAnimations />
      <Header />
      <Hero />
      <TimesSquareFeature />
      <HackathonWinners />
      <CodingCompetitions />
      <About />
      <Experience />
      <VolunteerExperience />
      <Education />
      <ResearchPublications />
      <Skills />
      <Projects />
      <AchievementsCertifications />
      <Testimonials />
      <MentorshipSection />
      <Contact />
      <Footer />
    </main>
  )
}
