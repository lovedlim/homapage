import { createClient } from '@supabase/supabase-js'
import type { KnowledgePost } from '../types/knowledge'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false } })
    : null

const isLocal = !supabase

// ─── localStorage fallback ───

const STORAGE_KEY = 'seoul-fire-gpt-posts'

function getLocalPosts(): KnowledgePost[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as KnowledgePost[]) : []
  } catch {
    return []
  }
}

function saveLocalPosts(posts: KnowledgePost[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
}

// ─── Image upload ───

export async function uploadImage(file: File): Promise<string> {
  if (isLocal) {
    return URL.createObjectURL(file)
  }

  const ext = file.name.split('.').pop() ?? 'jpg'
  const path = `posts/${crypto.randomUUID()}.${ext}`

  const { error } = await supabase!.storage
    .from('post-images')
    .upload(path, file, { contentType: file.type, upsert: false })

  if (error) {
    console.error('[Supabase] uploadImage error', error)
    throw error
  }

  const { data: urlData } = supabase!.storage
    .from('post-images')
    .getPublicUrl(path)

  return urlData.publicUrl
}

// ─── Posts API ───

export async function fetchPostsByCategory(category?: string): Promise<KnowledgePost[]> {
  if (isLocal) {
    const posts = getLocalPosts()
    const filtered = category && category !== 'ALL'
      ? posts.filter((p) => p.category === category)
      : posts
    return filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
  }

  let query = supabase!
    .from('knowledge_posts')
    .select('*')
    .order('created_at', { ascending: false })

  if (category && category !== 'ALL') {
    query = query.eq('category', category)
  }

  const { data, error } = await query
  if (error) {
    console.error('[Supabase] fetchPostsByCategory error', error)
    return []
  }
  return (data ?? []) as KnowledgePost[]
}

export async function fetchPostById(id: string): Promise<KnowledgePost | null> {
  if (isLocal) {
    return getLocalPosts().find((p) => p.id === id) ?? null
  }

  const { data, error } = await supabase!
    .from('knowledge_posts')
    .select('*')
    .eq('id', id)
    .single()

  if (error) {
    console.error('[Supabase] fetchPostById error', error)
    return null
  }
  return data as KnowledgePost
}

interface CreatePostPayload {
  title: string
  category: KnowledgePost['category']
  summary: string
  content_markdown: string
  thumbnail_url?: string | null
  image_urls?: string[] | null
  author_display_name?: string | null
}

export async function createPost(payload: CreatePostPayload): Promise<KnowledgePost> {
  if (isLocal) {
    const now = new Date().toISOString()
    const newPost: KnowledgePost = {
      id: crypto.randomUUID(),
      title: payload.title,
      category: payload.category,
      summary: payload.summary,
      content_markdown: payload.content_markdown,
      thumbnail_url: payload.thumbnail_url ?? null,
      image_urls: payload.image_urls ?? null,
      author_display_name: payload.author_display_name ?? null,
      view_count: 0,
      created_at: now,
      updated_at: now,
    }
    const posts = getLocalPosts()
    posts.unshift(newPost)
    saveLocalPosts(posts)
    return newPost
  }

  const { data, error } = await supabase!
    .from('knowledge_posts')
    .insert({ ...payload })
    .select('*')
    .single()

  if (error) {
    console.error('[Supabase] createPost error', error)
    throw error
  }
  return data as KnowledgePost
}
