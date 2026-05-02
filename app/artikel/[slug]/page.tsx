"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Calendar, User, Clock, Share2, Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { notFound } from "next/navigation"
import { use } from "react"
import { ArticleLikeButton } from "@/components/article-like-button"
import { ArticleThumbsUpButton } from "@/components/article-thumbs-up-button"
import { ArticleComments } from "@/components/article-comments"

const articles: Record<string, {
  title: string
  date: string
  author: string
  category: string
  image: string
  readTime: string
  content: React.ReactNode
}> = {
  "dari-pedalaman-pirime-mengejar-mimpi-di-dunia-it": {
    title: "Dari Pedalaman Pirime, Mengejar Mimpi di Dunia IT",
    date: "2 Mei 2026",
    author: "Roys Wanimbo",
    category: "Inspirasi",
    image: "/images/article5.jpg",
    readTime: "5 menit",
    content: (
      <div className="space-y-6">
        <p>
          Dulu, ketika saya masih duduk di bangku Sekolah Dasar, cita-rata saya sangat sederhana: ingin menjadi seorang pilot. Saya sering membayangkan terbang tinggi menembus awan, melihat dunia dari atas langit. Namun seiring berjalannya waktu, Tuhan membawa saya ke jalan yang berbeda. Saat memasuki SMP dan pertama kali melihat komputer serta laptop, hati saya langsung terpikat. Sejak hari itu saya tahu, inilah dunia yang ingin saya pelajari dan tekuni: dunia teknologi informasi.
        </p>
        
        <p>
          Saya masih sangat ingat ketika kelas 2 di SMP Negeri 1 Pirime, saat pelajaran TIK diajarkan oleh Gemius Wanimbo, A.Md.Kom. Dari beliau, saya pertama kali mengenal internet, komputer, dan luasnya dunia digital. Pak guru bercerita bahwa anak-anak yang berlibur ke Wamena bisa pergi ke warnet, membuka Google, lalu mengetik alamat website untuk melihat dunia luar. Cerita itu mungkin sederhana bagi sebagian orang, tetapi bagi saya saat itu, cerita tersebut seperti membuka jendela menuju masa depan.
        </p>
        
        <p>
          Karena kenyataannya, saat itu saya belum memiliki HP, apalagi laptop. Saya hanya bisa mendengar, membayangkan, dan menyimpan rasa penasaran yang begitu besar tentang dunia di balik layar komputer. Dari sanalah mimpi kecil itu mulai tumbuh diam-diam di dalam hati saya.
        </p>
        
        <p>
          Rasa penasaran itu terus saya bawa hingga lulus SMP dan melanjutkan sekolah di SMA YPPGI Wamena. Saat pendaftaran, nama saya tercantum di kelas IPA. Namun karena kurang informasi dan terlalu mudah percaya pada perkataan orang lain, saya memutuskan pindah ke IPS karena mengira jurusan komputer ada di sana. Keputusan itu sempat saya sesali. Tetapi dari sana saya belajar satu hal penting: dalam perjalanan menuju mimpi, kesalahan dan rintangan adalah bagian dari proses. Tidak ada jalan sukses yang benar-benar mulus.
        </p>
        
        <p>
          Perjuangan sesungguhnya dimulai setelah lulus SMA. Keluarga menyarankan saya untuk kuliah di Wamena. Namun hati saya sudah bulat. Saya berkata pada diri sendiri, {'"'}Saya harus kuliah di jurusan Ilmu Komputer.{'"'}
        </p>
        
        <p>
          Dengan tekad itu, saya memberanikan diri berangkat ke Jayapura—untuk pertama kalinya jauh dari keluarga dan tanpa mengenal siapa pun. Rasanya seperti melangkah sendirian ke dunia baru. Banyak orang berkata bahwa kuliah IT di kampus swasta membutuhkan biaya besar. Tetapi jawaban saya hanya satu: {'"'}Soal biaya bisa dipikirkan belakangan, yang penting saya berada di jurusan yang saya impikan.{'"'}
        </p>
        
        <p>
          Saya tidak akan pernah lupa momen pertama kali mengikuti tes kampus. Tangan saya kaku saat menyentuh keyboard, karena sebelumnya saya belum pernah benar-benar menggunakan komputer. Namun hari ini, ketika saya sudah berada di semester 5, saya sangat bersyukur. Apa yang dulu hanya menjadi cerita dari Gemius Wanimbo, A.Md.Kom, kini perlahan berubah menjadi kenyataan. Saya sudah mampu membuat website, menulis kode program, dan mengelola link URL sendiri.
        </p>
        
        <div className="bg-primary/10 border border-primary/30 rounded-xl p-6 my-8">
          <h3 className="text-lg font-bold text-primary mb-4">Terima kasih saya sampaikan dengan tulus kepada:</h3>
          <ul className="space-y-3 text-muted-foreground">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">1.</span>
              <span><strong className="text-foreground">Gemius Wanimbo, A.Md.Kom</strong>, atas inspirasi, ilmu, dan cerita yang menyalakan mimpi saya.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">2.</span>
              <span><strong className="text-foreground">SMP Negeri 1 Pirime</strong>, sekolah di pedalaman dengan dedikasi luar biasa.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold">3.</span>
              <span><strong className="text-foreground">Keluarga dan teman-teman</strong>, yang tidak pernah berhenti mendukung perjuangan saya.</span>
            </li>
          </ul>
        </div>
        
        <p>
          Kini saya percaya, barisan kode bukan sekadar deretan huruf di layar. Kode adalah ide, harapan, dan doa yang diwujudkan menjadi nyata. Dari tempat yang jauh di pedalaman, mimpi besar tetap bisa terwujud—asal kita berani melangkah, terus bertahan, dan tidak pernah menyerah.
        </p>
        
        <blockquote className="border-l-4 border-primary pl-6 py-4 my-8 italic text-xl text-foreground bg-card rounded-r-xl">
          {'"'}Karena tempat lahir kita tidak menentukan seberapa tinggi kita bisa terbang. Yang menentukan adalah keberanian untuk bermimpi dan berjuang.{'"'}
        </blockquote>
      </div>
    ),
  },
  "perjalanan-anak-gunung-menuju-programmer": {
    title: "Perjalanan Anak Gunung Menuju Programmer",
    date: "12 Mei 2025",
    author: "Roys Wanimbo",
    category: "Motivasi",
    image: "/images/article1.jpg",
    readTime: "4 menit",
    content: (
      <div className="space-y-6">
        <p>
          Perjalanan saya dari pegunungan Papua menuju dunia programming adalah cerita tentang tekad dan kegigihan. Artikel ini akan segera hadir dengan kisah lengkapnya.
        </p>
      </div>
    ),
  },
  "belajar-html-css-dan-javascript-di-sacode": {
    title: "Belajar HTML, CSS, dan JavaScript di SaCode",
    date: "25 April 2025",
    author: "Roys Wanimbo",
    category: "Web Development",
    image: "/images/article2.jpg",
    readTime: "6 menit",
    content: (
      <div className="space-y-6">
        <p>
          Pengalaman saya belajar web development di komunitas SaCode. Artikel ini akan segera hadir dengan tutorial dan tips lengkapnya.
        </p>
      </div>
    ),
  },
  "mengapa-sacode-menjadi-tempat-belajar-terbaik-saya": {
    title: "Mengapa SaCode Menjadi Tempat Belajar Terbaik Saya",
    date: "10 Maret 2025",
    author: "Roys Wanimbo",
    category: "Komunitas",
    image: "/images/article3.jpg",
    readTime: "3 menit",
    content: (
      <div className="space-y-6">
        <p>
          Cerita tentang komunitas SaCode dan bagaimana komunitas ini membantu perkembangan saya. Artikel ini akan segera hadir.
        </p>
      </div>
    ),
  },
}

const categoryColors: Record<string, string> = {
  Inspirasi: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Motivasi: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  "Web Development": "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Komunitas: "bg-green-500/20 text-green-400 border-green-500/30",
  Project: "bg-purple-500/20 text-purple-400 border-purple-500/30",
}

// For static export with dynamic routes, allow dynamic params
// This will generate HTML files for each route at build time if possible
export const dynamicParams = true

// Note: With "use client", we rely on Next.js to pre-render known paths
// at build time using fallback behavior
export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const article = articles[slug]

  if (!article) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Back Navigation */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/#articles">
            <Button variant="ghost" className="gap-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <Share2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-[50vh] min-h-[400px]">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Article Content */}
      <div className="relative -mt-32 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          {/* Article Header */}
          <div className="space-y-6 mb-10">
            {/* Category Badge */}
            <span className={`inline-block px-4 py-1.5 rounded-full text-sm font-medium border ${categoryColors[article.category]}`}>
              {article.category}
            </span>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground leading-tight text-balance">
              {article.title}
            </h1>

{/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
<Image
                  src="https://personalweb-roy.web.app/assets/images/roys/Roys%20Wanimbo.png"
                  alt={article.author}
                  width={40}
                  height={40}
                  className="rounded-full object-cover"
                />
                <span className="font-medium text-foreground">{article.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{article.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{article.readTime} baca</span>
              </div>
            </div>
          </div>

          {/* Article Body */}
          <article className="prose prose-invert prose-lg max-w-none">
            <div className="text-muted-foreground leading-relaxed text-lg">
              {article.content}
            </div>
          </article>

{/* Like and Thumbs Up Section */}
          <div className="border-t border-border pt-10 mt-10">
            <div className="flex flex-wrap items-center gap-4">
              <ArticleLikeButton articleSlug={slug} />
              <ArticleThumbsUpButton articleSlug={slug} />
            </div>
          </div>

          {/* Comments Section */}
          <div className="border-t border-border pt-10 mt-10">
            <ArticleComments articleSlug={slug} />
          </div>

{/* Back to Articles */}
          <div className="border-t border-border pt-10 mt-10">
            <Link href="/#articles">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 gap-2">
                <ArrowLeft className="w-4 h-4" />
                Kembali ke Artikel Saya
              </Button>
            </Link>
          </div>

          {/* Contact Section */}
          <div className="border-t border-border pt-10 mt-10 pb-20">
            <div className="bg-card rounded-xl p-6 border space-y-4">
              <h3 className="text-lg font-semibold">Hubungi Saya</h3>
              <p className="text-muted-foreground">
                Jika ada pertanyaan atau ingin diskusi, silakan hubungi saya:
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://wa.me/6282198924636"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>WhatsApp: 0821-9892-4636</span>
                </a>
                <a
                  href="tel:082198924636"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>Telepon: 0821-9892-4636</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
