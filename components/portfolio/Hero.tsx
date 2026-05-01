"use client"

import Image from "next/image"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"

const techStack = [
  { name: "HTML", icon: "5", color: "bg-orange-500" },
  { name: "CSS", icon: "3", color: "bg-blue-500" },
  { name: "JS", icon: "JS", color: "bg-yellow-500" },
  { name: "TAILWIND", icon: "≋", color: "bg-cyan-500" },
]

function TypingText({ text, className }: { text: string; className?: string }) {
  const [displayText, setDisplayText] = useState("")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    if (isTyping && currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayText((prev) => prev + text[currentIndex])
        setCurrentIndex((prev) => prev + 1)
      }, 100)
      return () => clearTimeout(timeout)
    } else if (currentIndex >= text.length) {
      const timeout = setTimeout(() => {
        setIsTyping(false)
        setDisplayText("")
        setCurrentIndex(0)
        setTimeout(() => setIsTyping(true), 500)
      }, 3000)
      return () => clearTimeout(timeout)
    }
  }, [currentIndex, isTyping, text])

  return (
    <span className={className}>
      {displayText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/5" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 order-2 lg:order-1">
            <div>
              <p className="text-primary text-sm font-medium mb-4">Personal Portfolio Images</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Hi, I&apos;m
                <br />
                <TypingText text="Roys Wanimbo" className="gradient-text" />
              </h1>
              <p className="text-xl sm:text-2xl text-foreground mt-4 font-medium">
                Belajar Coding Besama SaCode.
                <br />
                Belajar Bersa OTO. Edukasi Coding.
              </p>
            </div>
            
            <p className="text-muted-foreground leading-relaxed">
              Halo, saya Roys! Saya mahasiswa Informatika di
              Uningrat Papua, fokus belajar web programming.
              Saat ini saya aktif di komunitas SaCode yang
              metode belajarnya sangat mudah dipahami.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-6 py-6 gap-2">
                temukan bersama saya
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" className="rounded-full px-6 py-6 border-border hover:bg-secondary">
                <Play className="w-4 h-4" />
              </Button>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/20 border border-primary/30">
                <div className="w-8 h-8 rounded-lg bg-primary/30 flex items-center justify-center">
                  <span className="text-xs">🎓</span>
                </div>
                <div>
                  <p className="text-xs text-primary">LEBIH DARI</p>
                  <p className="font-bold text-sm">2 TAHUN</p>
                  <p className="text-xs text-muted-foreground">PENGALAMAN</p>
                </div>
              </div>
              
              {techStack.map((tech) => (
                <div
                  key={tech.name}
                  className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center hover:scale-110 transition-transform cursor-pointer"
                  title={tech.name}
                >
                  <span className={`${tech.color} text-white text-xs font-bold px-2 py-1 rounded`}>
                    {tech.icon}
                  </span>
                </div>
              ))}
            </div>
          </div>

{/* Right Content - Circular Profile Image - Clean Display */}
          <div className="relative order-1 lg:order-2 flex justify-center">
            <div className="relative">
              {/* Gradient border ring */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full p-1 bg-gradient-to-tr from-primary via-cyan-400 to-primary">
                {/* Inner container */}
                <div className="w-full h-full rounded-full bg-background p-1">
                  {/* Image container with glow */}
                  <div className="relative w-full h-full rounded-full overflow-hidden ring-4 ring-primary/20 shadow-2xl shadow-primary/30">
<Image
                      src="/images/profile.png"
                      alt="Roys Wanimbo - Web Developer & Programmer dari Papua"
                      fill
                      className="object-cover hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
                      priority
                    />
                    
                    {/* Overlay gradient */}
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-primary/10 to-transparent" />
                  </div>
                </div>
              </div>

{/* Floating badge - Hidden for cleaner profile display */}
               <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-secondary/95 backdrop-blur-md rounded-full px-4 py-2 flex items-center gap-2 shadow-xl border border-primary/20 animate-float">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden shadow-inner">
                  <svg width="36" height="36" viewBox="0 0 40 40" fill="none" className="opacity-90">
                    <g transform="translate(8, 12)">
                      <path d="M13.3 15.2L2.34 1V12.6" stroke="white" strokeWidth="1.86" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M11.825 1.5V13.1" stroke="white" strokeWidth="1.86" strokeLinecap="round"/>
                    </g>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Web Dev</p>
                  <p className="text-xs text-muted-foreground">Roys Wanimbo</p>
                </div>
              </div> 

{/* Status indicator - Hidden for cleaner profile display */}
               <div className="absolute top-4 right-4 flex items-center gap-2 bg-secondary/90 backdrop-blur-sm rounded-full px-3 py-1.5 shadow-lg animate-float-delayed">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                <span className="text-xs font-medium text-foreground">Available</span>
              </div> 
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
