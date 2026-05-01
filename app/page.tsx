import { Navbar } from "@/components/portfolio/Navbar"
import { Hero } from "@/components/portfolio/Hero"
import { ExperienceCards } from "@/components/portfolio/ExperienceCards"
import { ProjectGallery } from "@/components/portfolio/ProjectGallery"
import { Timeline } from "@/components/portfolio/Timeline"
import { Articles } from "@/components/portfolio/Articles"
import { Footer } from "@/components/portfolio/Footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ExperienceCards />
      <ProjectGallery />
      <Timeline />
      <Articles />
      <Footer />
    </main>
  )
}
