import Image from "next/image"
import { FolderOpen, ExternalLink } from "lucide-react"

const projects = [
  {
    title: "PYCH TOP.ID",
    url: "https://royswanimbo.github.io/pych-top-id/",
    image: "/images/project1.jpg",
  },
  {
    title: "Saydi Kasus Personal web",
    url: "https://royswanimbo.github.io/royswanimbo-personal-website.id/",
    image: "/images/project2.jpg",
  },
  {
    title: "SMP NEGERI 1 PIRIME",
    url: "https://smpn1pirime.io/",
    image: "/images/project3.jpg",
  },
  {
    title: "ChatBot Roys",
    url: "https://ChatBot.oi/",
    image: "/images/project4.jpg",
  },
  {
    title: "PDKB",
    url: "https://pdkb.id",
    image: "/images/project1.jpg",
  },
  {
    title: "Kedai Kopi Nogi Caffe",
    url: "https://royswanimbo.github.io/website_caffenogi.oi/",
    image: "/images/project5.jpg",
  },
  {
    title: "Pemetahan Wilayah Lokasi Wanimbo Wakerkwa",
    url: "https://tugas-studikasus.web.app/",
    image: "/images/project6.jpg",
    wide: true,
  },
]

export function ProjectGallery() {
  return (
    <section id="projects" className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-primary text-sm mb-2">
            <FolderOpen className="w-4 h-4" />
            Inilah hasil karya saya selama ini.
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Galeri Proyek
          </h2>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group glow-border rounded-2xl bg-card overflow-hidden hover:scale-[1.02] transition-all duration-300 ${
                project.wide ? "sm:col-span-2" : ""
              }`}
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
              </div>
              
              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-foreground text-sm mb-1 line-clamp-2">
                  {project.title}
                </h3>
                <div className="flex items-center gap-1 text-primary text-xs group-hover:underline">
                  <span className="truncate">{project.url}</span>
                  <ExternalLink className="w-3 h-3 flex-shrink-0" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
