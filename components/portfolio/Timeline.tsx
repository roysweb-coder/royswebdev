"use client"

import { useState } from "react"
import { GraduationCap, Code, Briefcase, Clock } from "lucide-react"

const tabs = [
  { id: "education", label: "Pendidikan", icon: GraduationCap },
  { id: "skills", label: "Keahlian Profesional", icon: Code },
  { id: "work", label: "Pengalaman Kerja", icon: Briefcase },
]

const timelineData = {
  education: [
    {
      year: "2021-2025",
      title: "Riwayat Pendidikan",
      subtitle: "Perjalanan Belajar Roys Wanimbo Kampus UNINGRAT Papua & Komunitas SaCode",
      description:
        "Saya adalah Roys Wanimbo, seorang anak gunung yang sedang menempuh ilmu di bangku kuliah jurusan Informatika. Fokus saya adalah menjadi seorang web programmer yang handal. Saat ini, saya juga aktif belajar bersama komunitas SaCode, tempat yang luar biasa untuk belajar dan bertumbuh.",
      icon: GraduationCap,
    },
    {
      year: "2023-2025",
      title: "Perjalanan Belajar Coding",
      subtitle: "Di Komunitas SaCode",
      description:
        "Selama menempuh ilmu coding, saya berhasil membuat proyek pertama saya untuk SMP Negeri 1 Pirime. Dengan dukungan komunitas SaCode, saya terus mengembangkan kemampuan dan berkontribusi menciptakan solusi teknologi yang bermanfaat bagi masyarakat.",
      icon: Code,
    },
    {
      year: "2024",
      title: "Pengembangan Website",
      subtitle: "Promosi Produk PYCH TOP.ID",
      description:
        "Saya membangun sebuah website di PYCH TOP.ID pada tahun 2024 dengan tujuan untuk mempromosikan berbagai produk lokal yang ada di PYCH TOP.ID. Proyek ini saya kerjakan sebagai bentuk kontribusi dalam mendukung perkembangan UMKM dan ekonomi digital di Papua.",
      icon: Briefcase,
    },
  ],
  skills: [
    {
      year: "2023",
      title: "HTML & CSS",
      subtitle: "Frontend Fundamentals",
      description: "Menguasai dasar-dasar HTML5 semantik dan CSS3 modern termasuk Flexbox dan Grid layout untuk membangun website yang responsif.",
      icon: Code,
    },
    {
      year: "2024",
      title: "JavaScript",
      subtitle: "Programming Language",
      description: "Mempelajari JavaScript ES6+ untuk membuat website yang interaktif dan dinamis dengan DOM manipulation dan event handling.",
      icon: Code,
    },
    {
      year: "2025",
      title: "Tailwind CSS",
      subtitle: "CSS Framework",
      description: "Menggunakan Tailwind CSS untuk mempercepat proses development dengan utility-first approach dan component patterns.",
      icon: Code,
    },
  ],
  work: [
    {
      year: "2024",
      title: "Web Developer Freelance",
      subtitle: "Proyek Website Sekolah",
      description: "Mengembangkan website untuk SMP Negeri 1 Pirime sebagai proyek pertama saya dalam dunia web development profesional.",
      icon: Briefcase,
    },
    {
      year: "2024",
      title: "PYCH TOP.ID Developer",
      subtitle: "E-commerce Platform",
      description: "Membangun platform e-commerce untuk produk lokal Papua, membantu UMKM dalam transformasi digital.",
      icon: Briefcase,
    },
    {
      year: "2025",
      title: "Komunitas SaCode",
      subtitle: "Active Contributor",
      description: "Berkontribusi aktif dalam komunitas SaCode sebagai learner dan mentor untuk programmer muda Papua.",
      icon: GraduationCap,
    },
  ],
}

export function Timeline() {
  const [activeTab, setActiveTab] = useState("education")

  return (
    <section id="timeline" className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-primary text-sm mb-2">
            <Clock className="w-4 h-4" />
            Lebih dari 3 Tahun Pengalaman
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Riwayat Hidup
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Timeline Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {timelineData[activeTab as keyof typeof timelineData].map((item, index) => (
            <div
              key={index}
              className="glow-border rounded-2xl bg-card p-6 space-y-4 hover:scale-[1.02] transition-transform"
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <span className="text-sm text-muted-foreground">{item.year}</span>
              </div>

              {/* Content */}
              <div>
                <h3 className="font-bold text-foreground text-lg">{item.title}</h3>
                <p className="text-primary text-sm">{item.subtitle}</p>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>

              {/* Timeline Indicator */}
              <div className="flex items-center gap-2 pt-2">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <div className="flex-1 h-0.5 bg-gradient-to-r from-primary to-transparent" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
