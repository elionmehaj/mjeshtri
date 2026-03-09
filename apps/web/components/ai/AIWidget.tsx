'use client'

import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X, Send, Bot, User, RefreshCw, Minimize2, Maximize2 } from 'lucide-react'

interface Message {
    id: string
    role: 'user' | 'assistant'
    content: string
    time: Date
}

const WELCOME = `👋 Hi! I'm **Adisa**, your Mjeshtri assistant.

I can help you:
- 🔍 Find the right craftsman for your job
- 📅 Guide you through booking
- 💬 Answer questions about our platform
- 🔧 Help craftsmen set up their profiles

What do you need today?`

const QUICK_ACTIONS = [
    { label: '🔍 Find a plumber', prompt: 'I need a plumber in Tirana' },
    { label: '⚡ Electrical help', prompt: 'I need an electrician for wiring' },
    { label: '📋 How to book', prompt: 'How does booking work on Mjeshtri?' },
    { label: '🔧 Become a craftsman', prompt: 'How do I list my services as a craftsman?' },
]

function formatContent(text: string) {
    // Simple markdown-like formatting
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br/>')
}

export function AIWidget() {
    const [open, setOpen] = useState(false)
    const [expanded, setExpanded] = useState(false)
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [messages, setMessages] = useState<Message[]>([
        { id: '0', role: 'assistant', content: WELCOME, time: new Date() }
    ])
    const bottomRef = useRef<HTMLDivElement>(null)
    const inputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, open])

    useEffect(() => {
        if (open) setTimeout(() => inputRef.current?.focus(), 150)
    }, [open])

    async function sendMessage(content: string) {
        if (!content.trim() || loading) return

        const userMsg: Message = {
            id: Date.now().toString(),
            role: 'user',
            content: content.trim(),
            time: new Date(),
        }

        setMessages(prev => [...prev, userMsg])
        setInput('')
        setLoading(true)

        try {
            // Call our AI API route
            const response = await fetch('/api/ai/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [...messages, userMsg].map(m => ({
                        role: m.role,
                        content: m.content,
                    })),
                }),
            })

            if (!response.ok) throw new Error('AI response failed')
            const data = await response.json()

            const assistantMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: data.message || 'I could not process that request. Please try again.',
                time: new Date(),
            }
            setMessages(prev => [...prev, assistantMsg])
        } catch {
            const errMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'assistant',
                content: 'I\'m having trouble connecting right now. Please try again in a moment or contact our support team. 😊',
                time: new Date(),
            }
            setMessages(prev => [...prev, errMsg])
        } finally {
            setLoading(false)
        }
    }

    function resetChat() {
        setMessages([{ id: '0', role: 'assistant', content: WELCOME, time: new Date() }])
    }

    const chatWidth = expanded ? 'w-[420px]' : 'w-[360px]'
    const chatHeight = expanded ? 'h-[620px]' : 'h-[500px]'

    return (
        <>
            {/* ── Chat Window ── */}
            {open && (
                <div
                    className={`fixed bottom-24 right-5 z-50 ${chatWidth} ${chatHeight} flex flex-col card shadow-2xl animate-scale-in overflow-hidden`}
                    style={{ maxHeight: 'calc(100vh - 120px)', maxWidth: 'calc(100vw - 20px)' }}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between bg-gradient-hero px-4 py-3.5 shrink-0">
                        <div className="flex items-center gap-2.5">
                            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                                <Bot className="w-4 h-4 text-white" />
                            </div>
                            <div>
                                <p className="text-white font-semibold text-sm">Adisa — AI Assistant</p>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                                    <p className="text-blue-200 text-xs">Online · Replies instantly</p>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-1">
                            <button onClick={resetChat} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white">
                                <RefreshCw className="w-4 h-4" />
                            </button>
                            <button onClick={() => setExpanded(v => !v)} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white">
                                {expanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                            </button>
                            <button onClick={() => setOpen(false)} className="p-1.5 rounded-lg hover:bg-white/10 transition-colors text-white/70 hover:text-white">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
                        {messages.map(msg => (
                            <div key={msg.id} className={`flex gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                                {/* Avatar */}
                                <div
                                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${msg.role === 'assistant' ? 'bg-primary-100' : 'bg-accent-100'
                                        }`}
                                >
                                    {msg.role === 'assistant'
                                        ? <Bot className="w-3.5 h-3.5 text-primary-600" />
                                        : <User className="w-3.5 h-3.5 text-accent-600" />
                                    }
                                </div>
                                {/* Bubble */}
                                <div
                                    className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.role === 'assistant'
                                        ? 'bg-white text-gray-800 shadow-sm border border-gray-100 rounded-tl-sm'
                                        : 'bg-primary-600 text-white rounded-tr-sm'
                                        }`}
                                    dangerouslySetInnerHTML={{ __html: formatContent(msg.content) }}
                                />
                            </div>
                        ))}

                        {/* Typing indicator */}
                        {loading && (
                            <div className="flex gap-2.5 items-center">
                                <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                                    <Bot className="w-3.5 h-3.5 text-primary-600" />
                                </div>
                                <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-tl-sm px-4 py-3 flex gap-1">
                                    {[0, 1, 2].map(i => (
                                        <span
                                            key={i}
                                            className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"
                                            style={{ animationDelay: `${i * 150}ms` }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}
                        <div ref={bottomRef} />
                    </div>

                    {/* Quick actions (only shown with first message) */}
                    {messages.length === 1 && !loading && (
                        <div className="px-3 py-2 bg-gray-50 border-t border-gray-100 flex flex-wrap gap-1.5">
                            {QUICK_ACTIONS.map(a => (
                                <button
                                    key={a.label}
                                    onClick={() => sendMessage(a.prompt)}
                                    className="text-xs bg-white border border-gray-200 text-gray-700 hover:border-primary-300 hover:text-primary-600 hover:bg-primary-50 rounded-full px-3 py-1.5 transition-all"
                                >
                                    {a.label}
                                </button>
                            ))}
                        </div>
                    )}

                    {/* Input */}
                    <div className="px-3 py-3 bg-white border-t border-gray-100 flex gap-2">
                        <input
                            ref={inputRef}
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            onKeyDown={e => { if (e.key === 'Enter') sendMessage(input) }}
                            placeholder="Ask Adisa anything..."
                            disabled={loading}
                            className="flex-1 input text-sm py-2 rounded-xl"
                        />
                        <button
                            onClick={() => sendMessage(input)}
                            disabled={!input.trim() || loading}
                            className="btn-primary p-2.5 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* ── Floating Button ── */}
            <button
                onClick={() => setOpen(v => !v)}
                className="fixed bottom-5 right-5 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-glow shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center"
                aria-label="Open AI chat assistant"
            >
                {open
                    ? <X className="w-6 h-6" />
                    : <MessageCircle className="w-6 h-6" />
                }
                {!open && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent-500 rounded-full border-2 border-white" />
                )}
            </button>
        </>
    )
}
