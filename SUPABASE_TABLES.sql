-- =====================================================
-- DATABASE TABLES FOR ARTICLE LIKES AND COMMENTS
-- Run this SQL in your Supabase SQL Editor
-- =====================================================

-- Create likes table
CREATE TABLE IF NOT EXISTS public.article_likes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_slug TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(article_slug, visitor_id)
);

-- Create comments table  
CREATE TABLE IF NOT EXISTS public.article_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  article_slug TEXT NOT NULL,
  visitor_name TEXT NOT NULL,
  visitor_email TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.article_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.article_comments ENABLE ROW LEVEL SECURITY;

-- Create policies for likes (anyone can like/unlike)
CREATE POLICY "Anyone can view likes" ON public.article_likes FOR SELECT USING (true);
CREATE POLICY "Anyone can insert likes" ON public.article_likes FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can delete their likes" ON public.article_likes FOR DELETE USING (true);

-- Create policies for comments (anyone can view and post)
CREATE POLICY "Anyone can view comments" ON public.article_comments FOR SELECT USING (true);
CREATE POLICY "Anyone can insert comments" ON public.article_comments FOR INSERT WITH CHECK (true);

-- Create indexes for faster queries
CREATE INDEX IF NOT EXISTS idx_likes_article ON public.article_likes(article_slug);
CREATE INDEX IF NOT EXISTS idx_comments_article ON public.article_comments(article_slug);
CREATE INDEX IF NOT EXISTS idx_comments_created ON public.article_comments(created_at DESC);
