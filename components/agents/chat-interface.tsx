'use client'

import { useState, useRef, useEffect } from 'react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Bot, User, Send, Loader2, Copy, Check } from 'lucide-react'
import type { Agent, Message } from '@/types'
import { MODEL_INFO } from '@/types'
import type { AIModel } from '@/types'
import { formatRelativeTime } from '@/lib/utils'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  created_at: string
}

interface ChatInterfaceProps {
  agent: Agent
  conversationId: string
  initialMessages: ChatMessage[]
}

export function ChatInterface({ agent, conversationId, initialMessages }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [streamingContent, setStreamingContent] = useState('')
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, streamingContent])

  async function handleSend() {
    const content = input.trim()
    if (!content || loading) return

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content,
      created_at: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setLoading(true)
    setStreamingContent('')

    try {
      const res = await fetch(`/api/agents/${agent.id}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversationId,
          messages: [...messages, userMessage].map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      if (!res.ok) {
        const err = await res.json()
        toast.error(err.error || 'Erreur lors de la réponse IA')
        setLoading(false)
        return
      }

      const reader = res.body?.getReader()
      const decoder = new TextDecoder()
      let fullContent = ''

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          const chunk = decoder.decode(value)
          const lines = chunk.split('\n')
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const data = line.slice(6)
              if (data === '[DONE]') continue
              try {
                const parsed = JSON.parse(data)
                const text = parsed.choices?.[0]?.delta?.content || parsed.delta?.text || ''
                if (text) {
                  fullContent += text
                  setStreamingContent(fullContent)
                }
              } catch {}
            }
          }
        }
      }

      const assistantMessage: ChatMessage = {
        id: Date.now().toString() + '_ai',
        role: 'assistant',
        content: fullContent,
        created_at: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, assistantMessage])
      setStreamingContent('')
    } catch (err) {
      toast.error('Erreur de connexion. Vérifie ta clé API.')
    } finally {
      setLoading(false)
      textareaRef.current?.focus()
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const model = MODEL_INFO[agent.model as AIModel]

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)]">
      {/* Chat header */}
      <div className="glass rounded-t-xl border-b border-white/5 px-4 py-3 flex items-center gap-3">
        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center">
          <Bot className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="font-medium text-sm text-foreground">{agent.name}</p>
          <p className="text-xs text-muted-foreground">{model?.label || agent.model}</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400">Prêt</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 glass">
        {messages.length === 0 && !loading && (
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center flex-shrink-0">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div className="max-w-[85%] glass rounded-xl p-4 text-sm text-foreground animate-fade-in">
              <div className="prose-chat">
                {agent.greeting_message || `Bonjour ! Je suis ${agent.name}. Comment puis-je vous aider aujourd'hui ?`}
              </div>
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {loading && streamingContent && (
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center flex-shrink-0">
              <Bot className="h-4 w-4 text-white" />
            </div>
            <div className="flex-1 glass rounded-xl p-4 text-sm text-foreground">
              <div className="prose-chat" dangerouslySetInnerHTML={{ __html: formatContent(streamingContent) }} />
              <span className="inline-block h-4 w-0.5 bg-violet-400 animate-pulse ml-0.5" />
            </div>
          </div>
        )}

        {loading && !streamingContent && (
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center flex-shrink-0">
              <Loader2 className="h-4 w-4 text-white animate-spin" />
            </div>
            <div className="glass rounded-xl p-4 flex items-center gap-2 text-sm text-muted-foreground">
              <span className="flex gap-1">
                <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="h-2 w-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '300ms' }} />
              </span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="glass rounded-b-xl border-t border-white/5 p-4">
        <div className="flex gap-3">
          <Textarea
            ref={textareaRef}
            placeholder="Envoie un message... (Entrée pour envoyer, Shift+Entrée pour saut de ligne)"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 min-h-[44px] max-h-[200px] resize-none"
            disabled={loading}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || loading}
            size="icon"
            className="h-11 w-11 flex-shrink-0"
          >
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2 text-center">
          Entrée pour envoyer · Shift+Entrée pour saut de ligne
        </p>
      </div>
    </div>
  )
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatContent(content: string): string {
  const escaped = escapeHtml(content)
  return escaped
    // Code blocks (``` ... ```)
    .replace(/```[\w]*\n?([\s\S]*?)```/g, '<pre class="code-block"><code>$1</code></pre>')
    // Bold
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    // Italic
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    // Inline code
    .replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>')
    // Headers
    .replace(/^### (.*$)/gm, '<h3 class="chat-h3">$1</h3>')
    .replace(/^## (.*$)/gm, '<h2 class="chat-h2">$1</h2>')
    .replace(/^# (.*$)/gm, '<h1 class="chat-h1">$1</h1>')
    // Unordered list items
    .replace(/^\s*[-*] (.+)/gm, '<li class="chat-li">$1</li>')
    // Wrap consecutive <li> in <ul>
    .replace(/(<li[^>]*>.*<\/li>\n?)+/g, (match) => `<ul class="chat-ul">${match}</ul>`)
    // Numbered list
    .replace(/^\d+\. (.+)/gm, '<li class="chat-li">$1</li>')
    // Line breaks (but not after block elements)
    .replace(/\n(?!<\/?(pre|ul|li|h[123]))/g, '<br/>')
}

function ChatMessage({ message }: { message: ChatMessage }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    await navigator.clipboard.writeText(message.content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  if (message.role === 'user') {
    return (
      <div className="flex gap-3 justify-end">
        <div className="max-w-[80%] glass-strong rounded-xl px-4 py-3 text-sm text-foreground">
          {message.content}
        </div>
        <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
          <User className="h-4 w-4 text-white" />
        </div>
      </div>
    )
  }

  return (
    <div className="flex gap-3 group">
      <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-pink-500 flex items-center justify-center flex-shrink-0">
        <Bot className="h-4 w-4 text-white" />
      </div>
      <div className="flex-1 max-w-[85%]">
        <div className="glass rounded-xl p-4 text-sm text-foreground relative">
          <div className="prose-chat" dangerouslySetInnerHTML={{ __html: formatContent(message.content) }} />
          <button
            onClick={copy}
            className="absolute top-2 right-2 h-6 w-6 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded text-muted-foreground hover:text-foreground hover:bg-white/10 transition-all"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          </button>
        </div>
        <p className="text-xs text-muted-foreground mt-1 pl-1">{formatRelativeTime(message.created_at)}</p>
      </div>
    </div>
  )
}
