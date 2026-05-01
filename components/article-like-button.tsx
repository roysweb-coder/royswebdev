"use client"

import { useState, useEffect } from "react"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { supabase } from "@/lib/supabase-client"

interface LikeButtonProps {
  articleSlug: string
}

function getVisitorId() {
  if (typeof window === "undefined") return ""
  let visitorId = localStorage.getItem("visitor_id")
  if (!visitorId) {
    visitorId = crypto.randomUUID()
    localStorage.setItem("visitor_id", visitorId)
  }
  return visitorId
}

export function ArticleLikeButton({ articleSlug }: LikeButtonProps) {
  const [likesCount, setLikesCount] = useState(0)
  const [isLiked, setIsLiked] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchLikes()
  }, [articleSlug])

  async function fetchLikes() {
    const visitorId = getVisitorId()

    const { count } = await supabase
      .from("article_likes")
      .select("*", { count: "exact", head: true })
      .eq("article_slug", articleSlug)

    setLikesCount(count || 0)

    const { data: userLike } = await supabase
      .from("article_likes")
      .select("*")
      .eq("article_slug", articleSlug)
      .eq("visitor_id", visitorId)
      .single()

    setIsLiked(!!userLike)
    setLoading(false)
  }

  async function toggleLike() {
    const visitorId = getVisitorId()

    if (isLiked) {
      await supabase
        .from("article_likes")
        .delete()
        .eq("article_slug", articleSlug)
        .eq("visitor_id", visitorId)

      setLikesCount((prev) => prev - 1)
      setIsLiked(false)
    } else {
      await supabase.from("article_likes").insert({
        article_slug: articleSlug,
        visitor_id: visitorId,
      })

      setLikesCount((prev) => prev + 1)
      setIsLiked(true)
    }
  }

  return (
    <Button
      variant="ghost"
      onClick={toggleLike}
      disabled={loading}
      className={`gap-2 ${isLiked ? "text-red-500" : "text-muted-foreground"}`}
    >
      <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
      <span>
        {likesCount} {likesCount === 1 ? "Like" : "Likes"}
      </span>
    </Button>
  )
}
