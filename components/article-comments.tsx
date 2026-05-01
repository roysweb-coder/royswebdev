"use client"

import { useState, useEffect } from "react"
import { MessageCircle, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { supabase } from "@/lib/supabase-client"

interface Comment {
  id: string
  visitor_name: string
  visitor_email?: string
  content: string
  created_at: string
}

interface CommentsProps {
  articleSlug: string
}

export function ArticleComments({ articleSlug }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [content, setContent] = useState("")

  useEffect(() => {
    fetchComments()
  }, [articleSlug])

  async function fetchComments() {
    const { data, error } = await supabase
      .from("article_comments")
      .select("*")
      .eq("article_slug", articleSlug)
      .order("created_at", { ascending: false })

    if (!error && data) {
      setComments(data)
    }
    setLoading(false)
  }

  async function submitComment(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !content.trim()) return

    setSubmitting(true)

    const { error } = await supabase.from("article_comments").insert({
      article_slug: articleSlug,
      visitor_name: name.trim(),
      visitor_email: email.trim() || null,
      content: content.trim(),
    })

    if (!error) {
      setName("")
      setEmail("")
      setContent("")
      fetchComments()
    }

    setSubmitting(false)
  }

  function formatDate(dateString: string) {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 text-lg font-semibold">
        <MessageCircle className="w-5 h-5" />
        <span>Komentar ({comments.length})</span>
      </div>

      <form onSubmit={submitComment} className="space-y-4 bg-card p-4 rounded-xl border">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            placeholder="Nama Anda *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            type="email"
            placeholder="Email (opsional)"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <Textarea
          placeholder="Tulis komentar Anda... *"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={3}
        />
        <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
          <Send className="w-4 h-4 mr-2" />
          {submitting ? "Mengirim..." : "Kirim Komentar"}
        </Button>
      </form>

      <div className="space-y-4">
        {loading ? (
          <p className="text-muted-foreground">Memuat komentar...</p>
        ) : comments.length === 0 ? (
          <p className="text-muted-foreground">Belum ada komentar. Jadilah yang pertama!</p>
        ) : (
          comments.map((comment) => (
            <div
              key={comment.id}
              className="bg-card p-4 rounded-xl border space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-semibold">{comment.visitor_name}</span>
                <span className="text-sm text-muted-foreground">
                  {formatDate(comment.created_at)}
                </span>
              </div>
              <p className="text-muted-foreground">{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
