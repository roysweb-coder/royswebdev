import Image from "next/image"
import { Code, Award, ExternalLink, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ExperienceCards() {
  return (
    <section id="experience" className="relative py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Card 1 - Learning Experience */}
          <div className="glow-border rounded-2xl bg-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary text-sm">
              <Award className="w-4 h-4" />
              LEBIH DARI 2 TAHUN PENGALAMAN
            </div>
            
            <h3 className="text-xl font-bold text-foreground">
              Saya Belajar Coding
              <br />
              di Komunitas SaCode Papua
            </h3>
            
            <p className="text-muted-foreground text-sm leading-relaxed">
              Sejak tahun 2023, saya aktif belajar dan mengembangkan
              keterampilan di bidang web development, khususnya dalam
              HTML, CSS, dan JavaScript. Komunitas SaCode menjadi
              tempat terbaik untuk bertumbuh bersama teman-teman
              programmer muda Papua.
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">S</span>
                </div>
                <div>
                  <p className="font-bold text-foreground">SaCode</p>
                  <p className="text-xs text-muted-foreground">Papua</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-foreground">2025 – Sekarang</p>
                <p className="text-primary text-sm font-medium">Saya Masih Aktif</p>
                <p className="text-xs text-muted-foreground">Mendalami Bahasa Pemrograman</p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              {/* Code Icon */}
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center">
                <Code className="w-8 h-8 text-primary" />
              </div>
            </div>

            <Button variant="outline" className="w-full rounded-xl border-border hover:bg-secondary gap-2">
              <Globe className="w-4 h-4" />
              www.sacode.web.id
              <ExternalLink className="w-4 h-4 ml-auto" />
            </Button>
          </div>

          {/* Card 2 - Certificate */}
          <div className="glow-border rounded-2xl bg-card p-6 space-y-4">
            <div className="flex items-center gap-2 text-primary text-sm">
              <Award className="w-4 h-4" />
              LEBIH DARI 2 TAHUN PENGALAMAN
            </div>
            
            <h3 className="text-xl font-bold text-foreground">
              Saya berhasil mendapatkan
              <br />
              Sertifikat Dari SaCode
            </h3>
            
            <p className="text-muted-foreground text-sm leading-relaxed">
              Selama mengikuti komunitas SaCode, saya banyak mendapatkan
              ilmu baru yang sangat bermanfaat untuk masa depan saya,
              termasuk dasar-dasar pemrograman JavaScript. Saya juga
              berhasil memperoleh Sertifikat belajar, yang semakin
              memotivasi saya untuk terus mendalami dunia coding.
            </p>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
                  <span className="text-primary font-bold">S</span>
                </div>
                <div>
                  <p className="font-bold text-foreground">SaCode</p>
                  <p className="text-xs text-muted-foreground">Papua</p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-foreground">2025 – Sekarang</p>
                <p className="text-primary text-sm font-medium">Saya Masih Aktif</p>
                <p className="text-xs text-muted-foreground">Mendalami Bahasa Pemrograman</p>
              </div>
            </div>

{/* Certificate Preview */}
            <div className="relative rounded-xl overflow-hidden border border-border">
              <Image
                src="/images/certificate.png"
                alt="Sertifikat Roys Wanimbo dari SaCode"
                width={400}
                height={280}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-medium text-foreground">SERTIFIKAT</p>
                <p className="text-xs text-muted-foreground">Roys Wanimbo</p>
              </div>
            </div>

            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl gap-2">
              Sertifikat.com
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
