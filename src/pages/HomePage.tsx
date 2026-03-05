import { useEffect, useState } from 'react'
import {
  Flame, LayoutGrid, ArrowRight, Shield, Wrench, AlertTriangle,
  GraduationCap, Bell, MessageSquare, FlaskConical, Sparkles,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import type { KnowledgePost, CategoryCode } from '../types/knowledge'
import { fetchPostsByCategory } from '../lib/supabaseClient'

const categories: {
  code: CategoryCode | 'ALL'
  label: string
  description: string
  icon: React.ReactNode
  color: string
}[] = [
  { code: 'ALL', label: '전체', description: '서울소방 지식 전체 보기', icon: <LayoutGrid className="h-4 w-4" />, color: '#dc2626' },
  { code: 'FIELD', label: '현장활동', description: '출동·진압·구조·구급', icon: <Shield className="h-4 w-4" />, color: '#ef4444' },
  { code: 'EQUIPMENT', label: '장비관리', description: '장비 점검·운용·정비', icon: <Wrench className="h-4 w-4" />, color: '#3b82f6' },
  { code: 'PREVENTION', label: '예방정보', description: '시설 점검·자율 안전', icon: <AlertTriangle className="h-4 w-4" />, color: '#22c55e' },
  { code: 'LECTURE', label: '강의신청', description: '교육·훈련·강의', icon: <GraduationCap className="h-4 w-4" />, color: '#a855f7' },
  { code: 'NOTICE', label: '공지사항', description: '서울소방 주요 안내', icon: <Bell className="h-4 w-4" />, color: '#f59e0b' },
  { code: 'BOARD', label: '자유게시판', description: '현장 노하우·자유 토론', icon: <MessageSquare className="h-4 w-4" />, color: '#64748b' },
  { code: 'RESEARCH', label: '연구자료', description: '통계·분석·연구', icon: <FlaskConical className="h-4 w-4" />, color: '#ec4899' },
]

export function HomePage() {
  const [selected, setSelected] = useState<CategoryCode | 'ALL'>('ALL')
  const [posts, setPosts] = useState<KnowledgePost[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setLoading(true)
      const data = await fetchPostsByCategory(selected === 'ALL' ? undefined : selected)
      if (!cancelled) { setPosts(data); setLoading(false) }
    })()
    return () => { cancelled = true }
  }, [selected])

  return (
    <div className="space-y-10">
      {/* ── Hero ── */}
      <section className="relative overflow-hidden rounded-2xl" style={{
        border: '1px solid var(--color-border)',
        minHeight: 340,
      }}>
        {/* Background fire image */}
        <img
          src="/hero-fire.png"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          style={{ opacity: 0.45 }}
        />
        {/* Gradient overlay for text readability */}
        <div className="pointer-events-none absolute inset-0"
          style={{ background: 'linear-gradient(to right, rgba(5,5,5,0.92) 35%, rgba(5,5,5,0.55) 65%, rgba(5,5,5,0.3) 100%)' }} />

        <div className="relative z-10 px-6 py-10 md:px-10 md:py-14">
          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs"
            style={{ background: 'rgba(220,38,38,0.15)', border: '1px solid rgba(220,38,38,0.25)', color: '#f87171' }}>
            <Flame className="h-3 w-3" />
            AI 시대를 선도하는 서울소방
          </div>

          <h1 className="mt-5 text-3xl font-bold leading-tight tracking-tight md:text-5xl"
            style={{ fontFamily: 'var(--font-heading)', color: '#fff' }}>
            서울소방 GPT의
            <br />
            <span style={{ color: '#f87171' }}>AI 지식 아카이브</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed md:text-base"
            style={{ color: 'rgba(255,255,255,0.75)' }}>
            현장 활동 사례, 장비 운용 노하우, 예방 정책, 연구 자료를 한곳에서 탐색하고,
            서울소방 전문 AI 비서와 함께 안전 정책을 고민해 보세요.
          </p>

          <div className="mt-6">
            <Link
              to="/write"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
              style={{ background: 'var(--color-accent)', boxShadow: '0 4px 24px rgba(220,38,38,0.4)' }}
            >
              글쓰기
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Dashboard Cards (GPT PARK style) ── */}
      <section>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-muted)' }}>
          콘텐츠 대시보드
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4">
          {categories.filter(c => c.code !== 'ALL').map((cat) => (
            <button
              key={cat.code}
              type="button"
              onClick={() => setSelected(cat.code)}
              className="group flex flex-col gap-3 rounded-2xl p-4 text-left transition-all duration-200"
              style={{
                background: selected === cat.code ? 'rgba(255,255,255,0.06)' : 'var(--color-card)',
                border: selected === cat.code
                  ? `1px solid ${cat.color}40`
                  : '1px solid var(--color-border)',
                boxShadow: selected === cat.code ? `0 0 30px ${cat.color}10` : 'none',
              }}
            >
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg"
                  style={{ background: `${cat.color}18`, color: cat.color }}>
                  {cat.icon}
                </span>
              </div>
              <div>
                <p className="text-[13px] font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                  {cat.label}
                </p>
                <p className="mt-0.5 text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                  {cat.description}
                </p>
              </div>
              <span className="text-[11px] font-medium" style={{ color: cat.color }}>
                바로가기 →
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ── Category Filter Pills ── */}
      <section>
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-sm font-semibold"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-primary)' }}>
            <span className="inline-block h-4 w-1 rounded-full" style={{ background: 'var(--color-accent)' }} />
            {selected === 'ALL' ? '최신 지식 카드' : categories.find(c => c.code === selected)?.label}
            <span className="rounded-md px-1.5 py-0.5 text-[10px] font-bold"
              style={{ background: 'rgba(220,38,38,0.15)', color: '#f87171' }}>
              NEW
            </span>
          </h2>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.code}
              type="button"
              onClick={() => setSelected(cat.code)}
              className="rounded-full px-3.5 py-1.5 text-xs font-medium transition-all"
              style={{
                background: selected === cat.code ? 'var(--color-accent)' : 'var(--color-card)',
                color: selected === cat.code ? '#fff' : 'var(--color-text-secondary)',
                border: selected === cat.code ? '1px solid var(--color-accent)' : '1px solid var(--color-border)',
                boxShadow: selected === cat.code ? '0 2px 12px rgba(220,38,38,0.25)' : 'none',
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* ── Post Cards ── */}
      <section>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse rounded-2xl p-5"
                style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)' }}>
                <div className="mb-3 h-5 w-20 rounded" style={{ background: 'rgba(255,255,255,0.06)' }} />
                <div className="mb-2 h-5 w-3/4 rounded" style={{ background: 'rgba(255,255,255,0.08)' }} />
                <div className="mb-4 h-12 w-full rounded" style={{ background: 'rgba(255,255,255,0.04)' }} />
                <div className="h-3 w-1/3 rounded" style={{ background: 'rgba(255,255,255,0.06)' }} />
              </div>
            ))
          ) : posts.length === 0 ? (
            <div className="col-span-full rounded-2xl p-10 text-center"
              style={{ background: 'var(--color-card)', border: '1px dashed var(--color-border-hover)' }}>
              <Flame className="mx-auto mb-3 h-10 w-10" style={{ color: 'var(--color-text-muted)' }} />
              <p className="text-sm font-medium" style={{ color: 'var(--color-text-secondary)' }}>
                아직 등록된 지식 카드가 없습니다.
              </p>
              <Link to="/write" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold"
                style={{ color: 'var(--color-accent-light)' }}>
                첫 번째 서울소방 지식을 기록해 보세요
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          ) : (
            posts.map((post) => {
              const cat = categories.find(c => c.code === post.category)
              return (
                <Link key={post.id} to={`/post/${post.id}`}
                  className="group flex flex-col rounded-2xl p-5 transition-all duration-200 glass-hover"
                  style={{
                    background: 'var(--color-card)',
                    border: '1px solid var(--color-border)',
                  }}>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md px-2 py-0.5 text-[10px] font-semibold"
                      style={{ background: `${cat?.color ?? '#dc2626'}18`, color: cat?.color ?? '#dc2626' }}>
                      {cat?.label ?? post.category}
                    </span>
                    <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                      {new Date(post.created_at).toLocaleDateString('ko-KR')}
                    </span>
                  </div>

                  <h3 className="mt-3 line-clamp-2 text-[15px] font-semibold leading-snug"
                    style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-primary)' }}>
                    {post.title}
                  </h3>

                  <p className="mt-2 line-clamp-3 flex-1 text-[13px] leading-relaxed"
                    style={{ color: 'var(--color-text-secondary)' }}>
                    {post.summary}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t pt-3"
                    style={{ borderColor: 'var(--color-border)' }}>
                    <span className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>
                      {post.author_display_name || '익명 기여'}
                      {post.view_count != null ? ` · 조회 ${post.view_count}` : ''}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] font-medium transition-colors group-hover:underline"
                      style={{ color: 'var(--color-accent-light)' }}>
                      자세히 보기
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              )
            })
          )}
        </div>
      </section>

      {/* ── CTA Banner (GPT PARK style) ── */}
      <section className="rounded-2xl px-6 py-8 text-center md:px-10 md:py-10"
        style={{
          background: 'linear-gradient(135deg, var(--color-card) 0%, rgba(220,38,38,0.08) 100%)',
          border: '1px solid var(--color-border)',
        }}>
        <h2 className="text-lg font-bold md:text-xl"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-text-primary)' }}>
          서울소방 지식을 더 깊게 탐구하고 싶으신가요?
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm" style={{ color: 'var(--color-text-secondary)' }}>
          지금 바로 모든 카테고리를 탐색하고 필요한 현장 노하우를 찾아보세요.
        </p>
        <button
          type="button"
          onClick={() => setSelected('ALL')}
          className="mt-5 inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
          style={{ background: 'var(--color-accent)', boxShadow: '0 4px 24px rgba(220,38,38,0.3)' }}
        >
          전체 인사이트 보기
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>
    </div>
  )
}
