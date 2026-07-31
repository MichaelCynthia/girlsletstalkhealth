import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Sparkles, Heart } from 'lucide-react'
import type { ChatMessage } from '../types'

const CRYSTAL_RESPONSES: Record<string, string> = {
  period: 'Your menstrual cycle is a natural monthly process. A typical cycle lasts 21-35 days. If you have concerns about irregular periods, severe pain, or heavy bleeding, it is always a good idea to speak with a healthcare provider.',
  anxiety: 'Feeling anxious is a common experience, especially when navigating health concerns. Try deep breathing: inhale for 4 counts, hold for 4, exhale for 6. Remember, you are not alone in this.',
  pcos: 'PCOS affects about 1 in 10 women. Symptoms can include irregular periods, excess hair growth, and weight changes. A healthcare provider can help with diagnosis and management options.',
  contraception: 'There are many contraceptive options available — from pills and patches to IUDs and implants. The best choice depends on your body, lifestyle, and health needs. A healthcare provider can help you decide.',
  nutrition: 'A balanced diet rich in fruits, vegetables, whole grains, and lean protein supports your body at every stage of life. Iron-rich foods (spinach, beans, lean meat) are especially important during menstruation.',
  general: 'Thank you for trusting me with your question. I am here to provide evidence-based health information. Please remember that I am an AI assistant and not a substitute for professional medical advice. If you have urgent concerns, please contact a healthcare provider.',
}

function getCrystalResponse(input: string): string {
  const lower = input.toLowerCase()
  if (lower.includes('period') || lower.includes('cycle') || lower.includes('menstrual') || lower.includes('cramp')) return CRYSTAL_RESPONSES.period
  if (lower.includes('anxiety') || lower.includes('stress') || lower.includes('depressed') || lower.includes('mental')) return CRYSTAL_RESPONSES.anxiety
  if (lower.includes('pcos') || lower.includes('cyst') || lower.includes('ovary') || lower.includes('hormone')) return CRYSTAL_RESPONSES.pcos
  if (lower.includes('contraception') || lower.includes('birth control') || lower.includes('pregnancy') || lower.includes('condom')) return CRYSTAL_RESPONSES.contraception
  if (lower.includes('nutrition') || lower.includes('diet') || lower.includes('food') || lower.includes('vitamin') || lower.includes('eat')) return CRYSTAL_RESPONSES.nutrition
  return CRYSTAL_RESPONSES.general
}

export default function CrystalChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'crystal',
      text: 'Hi there! I am Crystal, your AI health companion. Ask me anything about your health — I am here to help, no judgment.',
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  const handleSend = () => {
    if (!input.trim() || isTyping) return

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: input.trim(),
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const crystalMsg: ChatMessage = {
        id: `crystal-${Date.now()}`,
        role: 'crystal',
        text: getCrystalResponse(userMsg.text),
        timestamp: new Date(),
      }
      setMessages(prev => [...prev, crystalMsg])
      setIsTyping(false)
    }, 1200)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-500 text-white shadow-lg shadow-rose-200/50 hover:shadow-xl hover:shadow-rose-200/70"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <Sparkles className="h-6 w-6" />
      </motion.button>

      {/* Chat Widget Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-6 right-6 z-50 flex h-[520px] w-[380px] flex-col overflow-hidden rounded-2xl border border-rose-100 bg-white shadow-2xl shadow-rose-200/20 sm:bottom-8 sm:right-8 sm:h-[560px] sm:w-[400px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-to-r from-rose-400 to-rose-500 px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Crystal AI</h3>
                  <p className="text-xs text-white/80">Your health companion</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {messages.map(msg => (
                <div
                  key={msg.id}
                  className={`mb-3 flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-rose-500 text-white'
                        : 'bg-rose-50 text-rose-900'
                    }`}
                  >
                    {msg.role === 'crystal' && (
                      <div className="mb-1 flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5 text-rose-400" />
                        <span className="text-xs font-medium text-rose-400">Crystal</span>
                      </div>
                    )}
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="mb-3 flex justify-start">
                  <div className="rounded-2xl bg-rose-50 px-4 py-3">
                    <div className="flex gap-1.5">
                      <div className="h-2 w-2 animate-bounce rounded-full bg-rose-300" style={{ animationDelay: '0ms' }} />
                      <div className="h-2 w-2 animate-bounce rounded-full bg-rose-400" style={{ animationDelay: '150ms' }} />
                      <div className="h-2 w-2 animate-bounce rounded-full bg-rose-500" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Footer */}
            <div className="border-t border-rose-100 px-4 py-3">
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..."
                  className="flex-1 rounded-xl border border-rose-200 bg-rose-50/50 px-4 py-2.5 text-sm placeholder:text-rose-300 focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-400"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400 to-rose-500 text-white shadow-sm transition-all hover:shadow-md disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 text-center text-[10px] text-rose-300">
                <Heart className="mr-0.5 inline-block h-2.5 w-2.5" />
                Crystal is AI-powered and not a substitute for medical advice
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}