import { type FormEvent, useState, useRef, useEffect } from 'react'
import { X, Send, Flame } from 'lucide-react'

type Role = 'user' | 'assistant'

interface ChatMessage {
  id: string
  role: Role
  content: string
}

interface ChatPanelProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ChatPanel({ open, onOpenChange }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!input.trim() || loading) return

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: input.trim() }
    const next = [...messages, userMsg]
    setMessages(next)
    setInput('')
    setLoading(true)

    try {
      const res = await fetch('/api/gemini-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next.map(m => ({ role: m.role, content: m.content })) }),
      })
      if (!res.ok) throw new Error()
      const data = (await res.json()) as { reply: string }
      setMessages(prev => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: data.reply }])
    } catch {
      setMessages(prev => [...prev, {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: '죄송합니다. 현재 서울소방 GPT 연결에 문제가 발생했습니다. 잠시 후 다시 시도해주세요.',
      }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end transition-all"
      style={{
        pointerEvents: open ? 'auto' : 'none',
        background: open ? 'rgba(0,0,0,0.4)' : 'transparent',
      }}
      onClick={(e) => { if (e.target === e.currentTarget) onOpenChange(false) }}
    >
      <div
        className="flex h-full w-full max-w-md flex-col transition-transform duration-300"
        style={{
          transform: open ? 'translateX(0)' : 'translateX(100%)',
          background: 'var(--color-background)',
          borderLeft: '1px solid var(--color-border)',
        }}
      >
        {/* Header */}
        <header className="flex items-center justify-between px-5 py-4"
          style={{ borderBottom: '1px solid var(--color-border)' }}>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg"
              style={{ background: 'rgba(220,38,38,0.15)' }}>
              <Flame className="h-4 w-4" style={{ color: '#f87171' }} />
            </span>
            <div>
              <p className="text-sm font-semibold" style={{ fontFamily: 'var(--font-heading)' }}>서울소방 GPT</p>
              <p className="text-[11px]" style={{ color: 'var(--color-text-muted)' }}>서울소방 전문 AI 비서</p>
            </div>
          </div>
          <button type="button" onClick={() => onOpenChange(false)}
            className="rounded-lg p-1.5" style={{ color: 'var(--color-text-muted)' }}>
            <X className="h-5 w-5" />
          </button>
        </header>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {messages.length === 0 && (
            <div className="rounded-xl p-4 text-xs leading-relaxed"
              style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
              <p className="mb-2 font-semibold" style={{ color: 'var(--color-text-primary)' }}>
                🔥 서울소방 GPT 사용 가이드
              </p>
              <ul className="space-y-1" style={{ color: 'var(--color-text-muted)' }}>
                <li>• 현장 대응 절차, 장비 운용, 예방 점검 등 무엇이든 물어보세요.</li>
                <li>• 실제 출동·안전 의사결정 전에는 반드시 공식 지침과 상급자 확인이 필요합니다.</li>
                <li>• 개인정보·민감 정보는 입력하지 마세요.</li>
              </ul>
            </div>
          )}

          {messages.map((m) => (
            <div key={m.id} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className="max-w-[80%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed"
                style={m.role === 'user'
                  ? { background: 'var(--color-accent)', color: '#fff' }
                  : { background: 'var(--color-card)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }
                }
              >
                {m.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-2xl px-3.5 py-2.5 text-xs"
                style={{ background: 'var(--color-card)', border: '1px solid var(--color-border)', color: 'var(--color-text-muted)' }}>
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full" style={{ background: 'var(--color-text-muted)' }} />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full" style={{ background: 'var(--color-text-muted)', animationDelay: '0.15s' }} />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full" style={{ background: 'var(--color-text-muted)', animationDelay: '0.3s' }} />
                </span>
                생각 중...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="px-5 py-4" style={{ borderTop: '1px solid var(--color-border)' }}>
          <div className="flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="예) 고층 아파트 화재 시 초기 대응 절차를 알려줘"
              className="flex-1 rounded-xl px-3.5 py-2.5 text-[13px] outline-none"
              style={{
                background: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                color: 'var(--color-text-primary)',
              }}
            />
            <button type="submit" disabled={loading}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-white disabled:opacity-50"
              style={{ background: 'var(--color-accent)' }}>
              <Send className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
