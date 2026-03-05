import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { ArrowLeft, Eye, User, Calendar, Flame } from 'lucide-react'
import { fetchPostById } from '../lib/supabaseClient'
import type { KnowledgePost } from '../types/knowledge'

const categoryLabels: Record<string, string> = {
  FIELD: '현장활동', EQUIPMENT: '장비관리', PREVENTION: '예방정보',
  LECTURE: '강의신청', NOTICE: '공지사항', BOARD: '자유게시판', RESEARCH: '연구자료',
}

export function PostDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [post, setPost] = useState<KnowledgePost | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    ;(async () => {
      setLoading(true)
      const data = await fetchPostById(id)
      if (!cancelled) { setPost(data); setLoading(false) }
    })()
    return () => { cancelled = true }
  }, [id])

  if (loading) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        {[200, 40, 300].map((h, i) => (
          <div key={i} className="animate-pulse rounded-2xl"
            style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', height: h }} />
        ))}
      </div>
    )
  }

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl rounded-2xl p-10 text-center"
        style={{ background: 'var(--color-card)', border: '1px dashed var(--color-border-hover)' }}>
        <Flame className="mx-auto mb-3 h-10 w-10" style={{ color: 'var(--color-text-muted)' }} />
        <p className="text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          해당 지식 카드를 찾을 수 없습니다.
        </p>
        <Link to="/" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold"
          style={{ color: 'var(--color-accent-light)' }}>
          <ArrowLeft className="h-3 w-3" />
          홈으로 돌아가기
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link to="/" className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
        style={{ color: 'var(--color-text-muted)' }}>
        <ArrowLeft className="h-3.5 w-3.5" />
        목록으로 돌아가기
      </Link>

      {/* Header */}
      <header className="space-y-3">
        <span className="inline-block rounded-md px-2.5 py-1 text-[11px] font-semibold"
          style={{ background: 'rgba(220,38,38,0.12)', color: '#f87171' }}>
          {categoryLabels[post.category] ?? post.category}
        </span>

        <h1 className="text-2xl font-bold leading-tight md:text-3xl"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-primary)' }}>
          {post.title}
        </h1>

        <div className="flex flex-wrap items-center gap-3 text-xs"
          style={{ color: 'var(--color-text-muted)' }}>
          <span className="flex items-center gap-1"><User className="h-3 w-3" />{post.author_display_name || '익명 기여'}</span>
          <span className="flex items-center gap-1"><Calendar className="h-3 w-3" />{new Date(post.created_at).toLocaleString('ko-KR')}</span>
          {post.view_count != null && (
            <span className="flex items-center gap-1"><Eye className="h-3 w-3" />조회 {post.view_count}</span>
          )}
        </div>
      </header>

      {/* Summary box with red border */}
      <div className="rounded-2xl p-5"
        style={{
          background: 'rgba(220,38,38,0.06)',
          border: '1px solid rgba(220,38,38,0.25)',
        }}>
        <h2 className="mb-2 text-xs font-bold uppercase tracking-wider"
          style={{ color: '#f87171', fontFamily: 'var(--font-heading)' }}>
          핵심 요약
        </h2>
        <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.85)' }}>
          {post.summary}
        </p>
      </div>

      {/* Attached images */}
      {post.image_urls && post.image_urls.length > 0 && (
        <div className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider"
            style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-heading)' }}>
            첨부 사진
          </h2>
          <div className="grid gap-3 grid-cols-1 sm:grid-cols-2">
            {post.image_urls.map((url, i) => (
              <a key={i} href={url} target="_blank" rel="noopener noreferrer"
                className="block overflow-hidden rounded-xl transition-transform hover:scale-[1.01]"
                style={{ border: '1px solid var(--color-border)' }}>
                <img src={url} alt={`첨부 사진 ${i + 1}`}
                  className="w-full object-cover" style={{ maxHeight: 400 }} />
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Markdown body */}
      <article className="rounded-2xl p-6 md:p-8"
        style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}>
        <div className="prose-custom">
          <ReactMarkdown>{post.content_markdown}</ReactMarkdown>
        </div>
      </article>
    </div>
  )
}
