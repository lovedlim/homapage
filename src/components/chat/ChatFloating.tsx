import { MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { ChatPanel } from './ChatPanel'

export function ChatFloating() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold text-white transition-transform hover:scale-105 md:bottom-7 md:right-7"
        style={{
          background: 'var(--color-accent)',
          boxShadow: '0 4px 30px rgba(220, 38, 38, 0.4)',
        }}
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">서울소방 GPT</span>
      </button>

      <ChatPanel open={open} onOpenChange={setOpen} />
    </>
  )
}
