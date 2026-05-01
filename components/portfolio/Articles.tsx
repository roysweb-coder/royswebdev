import Image from "next/image"
import Link from "next/link"
import { FileText, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const articles = [
  {
    title: "Dari Pedalaman Pirime, Mengejar Mimpi di Dunia IT",
    slug: "dari-pedalaman-pirime-mengejar-mimpi-di-dunia-it",
    date: "2 Mei 2026",
    author: "Roys Wanimbo",
    category: "Inspirasi",
    image: "/images/article5.jpg",
    featured: true,
  },
  {
    title: "Perjalanan Anak Gunung Menuju Programmer",
    slug: "perjalanan-anak-gunung-menuju-programmer",
    date: "12 Mei 2025",
    author: "Roys Wanimbo",
    category: "Motivasi",
image: "/images/article1.jpeg",
  },
  {
    title: "Belajar HTML, CSS, dan JavaScript di SaCode",
    slug: "belajar-html-css-dan-javascript-di-sacode",
    date: "25 April 2025",
    author: "Roys Wanimbo",
    category: "Web Development",
    image: "/images/article2.jpg",
  },
  {
    title: "Mengapa SaCode Menjadi Tempat Belajar Terbaik Saya",
    slug: "mengapa-sacode-menjadi-tempat-belajar-terbaik-saya",
    date: "10 Maret 2025",
    author: "Roys Wanimbo",
    category: "Komunitas",
    image: "/images/article3.jpg",
  },
]

const categoryColors: Record<string, string> = {
  Inspirasi: "bg-yellow-500/20 text-yellow-400",
  Motivasi: "bg-orange-500/20 text-orange-400",
  "Web Development": "bg-blue-500/20 text-blue-400",
  Komunitas: "bg-green-500/20 text-green-400",
  Project: "bg-purple-500/20 text-purple-400",
}

export function Articles() {
  return (
    <section id="articles" className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 text-primary text-sm mb-2">
              <FileText className="w-4 h-4" />
              Saya sedang belajar menulis artikel
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
              Artikel Saya
            </h2>
          </div>
          <Button variant="outline" className="hidden sm:flex rounded-full border-border hover:bg-secondary gap-2">
            Lihat Semua Artikel
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>

        {/* Articles Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article, index) => (
            <Link href={`/artikel/${article.slug}`} key={index}>
              <article
                className="group glow-border rounded-2xl bg-card overflow-hidden hover:scale-[1.02] transition-all duration-300 cursor-pointer h-full"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-60" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[article.category]}`}>
                      {article.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-2">
                  <h3 className="font-bold text-foreground text-sm line-clamp-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.author}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Mobile Button */}
        <div className="mt-8 sm:hidden">
          <Button variant="outline" className="w-full rounded-full border-border hover:bg-secondary gap-2">
            Lihat Semua Artikel
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
