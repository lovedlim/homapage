import type { ReactNode } from 'react'
import { Flame, PenLine, Menu, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { ChatFloating } from '../chat/ChatFloating'

interface PageShellProps {
  children: ReactNode
}

const navLinks = [
  { to: '/', label: '홈' },
]

export function PageShell({ children }: PageShellProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen" style={{ background: 'var(--color-background)' }}>
      {/* Header */}
      <header className="sticky top-0 z-50 glass">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="group flex items-center gap-2.5"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent shadow-lg"
              style={{ boxShadow: '0 4px 20px rgba(220, 38, 38, 0.35)' }}>
              <Flame className="h-5 w-5 text-white" />
            </span>
            <div className="flex flex-col items-start">
              <span className="text-sm font-semibold tracking-wide text-white" style={{ fontFamily: 'var(--font-heading)' }}>
                서울소방 GPT
              </span>
              <span className="text-[10px] font-light" style={{ color: 'var(--color-text-muted)' }}>
                미래 소방 지식 아카이브
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const active =
                link.to === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(link.to)
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="rounded-lg px-3.5 py-1.5 text-[13px] font-medium transition-colors"
                  style={{
                    color: active ? '#fff' : 'var(--color-text-secondary)',
                    background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                  }}
                >
                  {link.label}
                </Link>
              )
            })}
            <button
              type="button"
              onClick={() => navigate('/write')}
              className="ml-3 flex items-center gap-1.5 rounded-xl px-4 py-2 text-[13px] font-semibold text-white transition-all"
              style={{
                background: 'var(--color-accent)',
                boxShadow: '0 2px 16px rgba(220, 38, 38, 0.3)',
              }}
            >
              <PenLine className="h-3.5 w-3.5" />
              글쓰기
            </button>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 md:hidden"
            style={{ color: 'var(--color-text-secondary)' }}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t px-5 py-4 md:hidden" style={{ borderColor: 'var(--color-border)' }}>
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm"
                  style={{ color: 'var(--color-text-secondary)' }}
                >
                  {link.label}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => { navigate('/write'); setMobileOpen(false) }}
                className="mt-1 flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold text-white"
                style={{ background: 'var(--color-accent)' }}
              >
                <PenLine className="h-4 w-4" />
                글쓰기
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-5 py-8 md:px-8 md:py-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t" style={{ borderColor: 'var(--color-border)' }}>
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 py-6 text-center md:flex-row md:justify-between md:px-8 md:text-left">
          <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            © {new Date().getFullYear()} 서울소방 GPT – 미래 소방 지식 아카이브
          </span>
          <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
            실 운영 시 서울소방 공식 지침과 함께 검증된 정보만 제공합니다.
          </span>
        </div>
      </footer>

      <ChatFloating />
    </div>
  )
}
