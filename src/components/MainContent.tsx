import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart, Menu, X, Sparkles, ChevronRight, ChevronDown, ChevronUp,
  ArrowUp, Mail, Send, MapPin,
  HeartHandshake, HeartPulse, Flower2, Ribbon, Leaf,
  ShieldCheck, BadgeCheck, BotMessageSquare, BookHeart,
  MessageCircle, ExternalLink, Search, Check,
  Stethoscope, CalendarCheck, Ambulance,
} from 'lucide-react'
import {
  BRAND_NAME, TAGLINE, HERO_SUBTITLE, NAV_LINKS, FEATURES, TOPICS,
  FAQS, FUTURE_FEATURES, TOPICS_VISIBILITY, FOOTER_LINKS, WAITLIST_EMAIL,VOICEFLOW_CHAT_URL,
} from '../data'
import type { HealthTopic, FutureFeature } from '../types'

/* ─── Reusable Sub-Components ─── */

function SectionHeading({ label, title, subtitle }: { label?: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
      {label && (
        <span className="mb-3 inline-block rounded-full bg-rose-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600">
          {label}
        </span>
      )}
      <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl">{title}</h2>
      {subtitle && <p className="mt-4 text-lg text-slate-500">{subtitle}</p>}
    </div>
  )
}

function GradientButton({ children, href, className = '', type }: { children: React.ReactNode; href?: string; className?: string; type?: 'button' | 'submit' | 'reset' }) {
  const Tag = href ? 'a' : 'button'
  return (
    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
      <Tag
        href={href}
        type={type}
        className={`inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-rose-400 to-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-rose-200/50 transition-all hover:shadow-lg hover:shadow-rose-200/70 ${className}`}
      >
        {children}
      </Tag>
    </motion.div>
  )
}

/* ─── Navbar ─── */

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => setScrolled(window.scrollY > 20), { passive: true })
  }

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-white/90 shadow-sm backdrop-blur-lg' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400 to-rose-500 text-white">
            <Heart className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold text-slate-800">
            {BRAND_NAME}
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-rose-500"
            >
              {link.label}
            </a>
          ))}
          <GradientButton href={VOICEFLOW_CHAT_URL}>
  💜 Chat with Crystal
</GradientButton>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-600 md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden border-t border-rose-100 bg-white md:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-rose-50 hover:text-rose-500"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <GradientButton
  href={VOICEFLOW_CHAT_URL}
  className="w-full justify-center"
>
  💜 Chat with Crystal
</GradientButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

/* ─── Hero Section ─── */

function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-gradient-to-b from-rose-50 via-white to-white pt-24">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gradient-to-br from-rose-200/40 to-rose-300/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-gradient-to-tr from-purple-200/30 to-rose-200/20 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pb-16 pt-20 sm:px-6 sm:pt-28 lg:flex-row lg:px-8">
        {/* Left: Text */}
        <div className="z-10 flex-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="mb-4 inline-block rounded-full bg-rose-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600">
              Women&apos;s Health Platform
            </span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight text-slate-800 sm:text-5xl lg:text-6xl">
              {TAGLINE.split('.').map((part, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {part}
                  {i < 2 && '.'}
                </span>
              ))}
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-lg text-slate-500 lg:mx-0">
              {HERO_SUBTITLE}
            </p>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
              <GradientButton href="#topics">
                Explore Health Topics
                <ChevronRight className="h-4 w-4" />
              </GradientButton>
              <a
                href="#crystal"
                className="inline-flex items-center gap-2 rounded-full border border-rose-200 px-6 py-3 text-sm font-semibold text-rose-600 transition-all hover:border-rose-300 hover:bg-rose-50"
              >
                <Sparkles className="h-4 w-4" />
                Meet Crystal AI
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 flex-1 lg:mt-0"
        >
          <div className="relative mx-auto flex h-72 w-72 items-center justify-center sm:h-96 sm:w-96">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-rose-200 to-rose-100 opacity-60 blur-2xl" />
            <div className="relative flex h-56 w-56 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-500 shadow-2xl shadow-rose-200/50 sm:h-72 sm:w-72">
              <div className="text-center text-white">
                <Heart className="mx-auto h-12 w-12 sm:h-16 sm:w-16" />
                <p className="mt-3 text-sm font-semibold opacity-90">Safe Space</p>
                <p className="text-xs opacity-75">For Every Woman</p>
              </div>
            </div>
            {/* Floating badges */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-4 -top-4 rounded-xl bg-white px-3 py-2 shadow-lg"
            >
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                Private & Safe
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-4 -left-4 rounded-xl bg-white px-3 py-2 shadow-lg"
            >
              <div className="flex items-center gap-1.5 text-xs font-medium text-slate-700">
                <BadgeCheck className="h-3.5 w-3.5 text-rose-500" />
                Expert Reviewed
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Features Section ─── */

function FeatureCard({ feature, index }: { feature: typeof FEATURES[number]; index: number }) {
  const colorMap: Record<string, string> = {
    teal: 'from-teal-400 to-emerald-400',
    coral: 'from-rose-400 to-rose-500',
    navy: 'from-indigo-400 to-blue-500',
  }
  const bgMap: Record<string, string> = {
    teal: 'bg-teal-50',
    coral: 'bg-rose-50',
    navy: 'bg-indigo-50',
  }
  const iconMap: Record<string, React.ReactNode> = {
    BookHeart: <BookHeart className="h-5 w-5 text-white" />,
    BotMessageSquare: <BotMessageSquare className="h-5 w-5 text-white" />,
    ShieldCheck: <ShieldCheck className="h-5 w-5 text-white" />,
    HeartHandshake: <HeartHandshake className="h-5 w-5 text-white" />,
    BadgeCheck: <BadgeCheck className="h-5 w-5 text-white" />,
    HeartPulse: <HeartPulse className="h-5 w-5 text-white" />,
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:border-rose-100 hover:shadow-md hover:shadow-rose-100/30"
    >
      <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${bgMap[feature.color]} bg-gradient-to-br ${colorMap[feature.color]}`}>
        {iconMap[feature.icon]}
      </div>
      <h3 className="mb-2 text-lg font-semibold text-slate-800">{feature.title}</h3>
      <p className="text-sm leading-relaxed text-slate-500">{feature.desc}</p>
    </motion.div>
  )
}
function AboutSection() {
  return (
    <section id="about" className="px-4 py-20 bg-white">
      <div className="mx-auto max-w-5xl">

        <SectionHeading
          label="About Us"
          title="Welcome to GirlsLetsTalkHealth"
          subtitle="A safe, trusted and judgment-free space where girls and women can learn about their health."
        />

        <div className="space-y-8 text-slate-600 leading-8">

          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">
              Our Story
            </h3>

            <p>
              GirlsLetsTalkHealth was created to bridge the gap between girls,
              women and reliable health information. Too many women suffer in
              silence because they fear being judged or simply do not know where
              to find trusted guidance.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">
              Our Mission
            </h3>

            <p>
              To empower girls and women through accessible, evidence-based
              health education, compassionate AI support and connections to
              trusted healthcare services.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">
              Our Vision
            </h3>

            <p>
              A future where every girl and woman can confidently make informed
              health decisions regardless of her background or location.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">
              Our Values
            </h3>

            <ul className="list-disc ml-6 space-y-2">
              <li>Compassion</li>
              <li>Privacy</li>
              <li>Trust</li>
              <li>Accessibility</li>
              <li>Evidence-Based Information</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  )
}

/* ─── Topics Section ─── */

function TopicsSection() {
  const [expanded, setExpanded] = useState<string | null>(null)

  return (
    <section id="topics" className="bg-slate-50/50 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading label="Learn" title={TOPICS_VISIBILITY.title} subtitle={TOPICS_VISIBILITY.subtitle} />

        <div className="grid gap-6 md:grid-cols-2">
          {TOPICS.map(topic => (
            <TopicCard
              key={topic.id}
              topic={topic}
              isExpanded={expanded === topic.id}
              onToggle={() => setExpanded(expanded === topic.id ? null : topic.id)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TopicCard({ topic, isExpanded, onToggle }: { topic: HealthTopic; isExpanded: boolean; onToggle: () => void }) {
  const iconMap: Record<string, React.ReactNode> = {
  Flower2: <Flower2 className="h-5 w-5 text-rose-600" />,
  HeartPulse: <HeartPulse className="h-5 w-5 text-rose-600" />,
  Heart: <Heart className="h-5 w-5 text-rose-600" />,
  Brain: <Sparkles className="h-5 w-5 text-indigo-600" />,
  HeartHandshake: <HeartHandshake className="h-5 w-5 text-red-600" />,
  MapPin: <MapPin className="h-5 w-5 text-emerald-600" />,
}

  return (
    <motion.div
      layout
      className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all hover:shadow-md"
    >
      <button
        onClick={onToggle}
        className="flex w-full items-center gap-4 p-5 text-left"
      >
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${topic.color}`}>
          {iconMap[topic.icon] || <Heart className="h-5 w-5 text-rose-500" />}
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-slate-800">{topic.title}</h3>
          <p className="mt-1 text-sm text-slate-500">{topic.description}</p>
        </div>
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-500">
          {isExpanded ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-slate-100"
          >
            <div className="space-y-6 p-5">
              {topic.sections.map((section, i) => (
                <div key={i}>
                  <h4 className="mb-2 font-semibold text-slate-700">{section.heading}</h4>
                  <p className="mb-3 text-sm leading-relaxed text-slate-500">{section.content}</p>
                  {section.bullets && (
                    <ul className="space-y-1.5">
                      {section.bullets.map((b, j) => (
                        <li key={j} className="flex items-start gap-2 text-sm text-slate-600">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              <div className="rounded-xl bg-rose-50 p-4">
                <h4 className="mb-2 text-sm font-semibold text-rose-700">Key Takeaways</h4>
                <ul className="space-y-1">
                  {topic.keyTakeaways.map((k, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-rose-600">
                      <Heart className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                      {k}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─── Crystal AI Section ─── */

function CrystalSection() {
  return (
    <section id="crystal" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-12 lg:flex-row">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <span className="mb-3 inline-block rounded-full bg-rose-100 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-rose-600">
              AI Companion
            </span>
            <h2 className="text-3xl font-bold text-slate-800 sm:text-4xl">
              Meet <span className="text-rose-500">Crystal</span>
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-500">
Crystal is your trusted AI health companion built to support girls and
women with reliable, evidence-based health information in a safe,
private, and judgment-free environment.

Whether you have questions about your menstrual cycle, vaginal health,
breast health, mental wellbeing, relationships, or finding healthcare
services, Crystal is available 24/7 to guide you with compassion.

Crystal does not replace a licensed healthcare professional, but helps
you better understand your health and know when to seek medical care.
</p>
            <ul className="mt-6 space-y-3">
              {[
'Available 24/7 whenever you need support',
'Answers based on trusted medical information',
'Private and judgment-free conversations',
'Supports menstrual, vaginal, breast and mental health',
'Provides guidance on relationships and referrals',
'Knows when to recommend professional medical care',
].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-slate-600">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <GradientButton href={VOICEFLOW_CHAT_URL}>
    <Sparkles className="h-4 w-4" />
    Chat with Crystal
</GradientButton>
<p className="mt-4 text-xs text-slate-400">
Crystal provides educational health information only and is not a
substitute for professional medical advice, diagnosis or treatment.
</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex-1"
          >
            <div className="relative mx-auto h-80 w-80 sm:h-96 sm:w-96">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-rose-100 to-purple-100 opacity-50 blur-2xl" />
              <div className="relative flex h-full w-full items-center justify-center rounded-3xl border border-rose-100 bg-white p-6 shadow-xl">
                <div className="text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-rose-400 to-rose-500">
                    <Sparkles className="h-10 w-10 text-white" />
                  </div>
                  <p className="text-lg font-semibold text-slate-800">Crystal AI</p>
                  <p className="mt-1 text-sm text-slate-500">Your health companion</p>
                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
                    <div className="h-2 w-2 rounded-full bg-emerald-400" />
                    Online now
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ─── FAQ Section ─── */

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="bg-slate-50/50 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <SectionHeading label="FAQ" title="Frequently Asked Questions" />

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <motion.div
              key={i}
              layout
              className="overflow-hidden rounded-2xl border border-slate-100 bg-white"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="flex w-full items-center justify-between px-5 py-4 text-left"
              >
                <span className="pr-4 text-sm font-medium text-slate-700">{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                    className="overflow-hidden border-t border-slate-100"
                  >
                    <p className="px-5 py-4 text-sm leading-relaxed text-slate-500">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Future Features Section ─── */

const FUTURE_FEATURE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  'Symptom Checker': Sparkles,
  'Period Tracker': CalendarCheck,
  'Doctor Directory': Stethoscope,
  'Appointment Booking': CalendarCheck,
  'Emergency Assistance': Ambulance,
  'Community Forum': MessageCircle,
}

function FutureFeaturesSection() {
  return (
    <section id="coming-soon" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Coming Soon"
          title="Exciting Features on the Horizon"
          subtitle="We're building a comprehensive platform to support every aspect of your health journey."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FUTURE_FEATURES.map((feature, i) => {
            const Icon = FUTURE_FEATURE_ICONS[feature.title] || Sparkles
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: "easeInOut" }}
                className="group relative overflow-hidden rounded-2xl border border-rose-100 bg-white p-6 shadow-sm transition-all hover:border-rose-200 hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-rose-100 to-pink-50 text-rose-500 transition-colors group-hover:from-rose-200 group-hover:to-pink-100">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-slate-800">{feature.title}</h3>
                <p className="text-sm leading-relaxed text-slate-500">{feature.description}</p>
                <div className="mt-4 flex items-center gap-1 text-xs font-medium text-rose-400">
                  <span>Coming soon</span>
                  <Sparkles className="h-3 w-3" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─── Contact Section ─── */

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()

  const response = await fetch("https://formspree.io/f/mzdnqjkz", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(form),
  })

  if (response.ok) {
    setSubmitted(true)
    setForm({
      name: "",
      email: "",
      subject: "",
      message: "",
    })

    setTimeout(() => setSubmitted(false), 4000)
  } else {
    alert("Something went wrong. Please try again.")
  }
}
  return (
    <section id="contact" className="bg-slate-50/50 px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-12 lg:flex-row">
          <div className="flex-1">
            <SectionHeading label="Get in Touch" title="We are Here to Listen" />
            <p className="mb-8 text-slate-500">
              Have a question, suggestion, or just want to say hello? We would love to hear from you. Your voice matters.
            </p>
            <div className="space-y-4">
              {[
                { icon: Mail, text: WAITLIST_EMAIL },
                { icon: MapPin, text: 'Kogi,Nigeria' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-slate-600">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-500">
                    <item.icon className="h-4 w-4" />
                  </div>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 space-y-4">

            <div className="grid gap-4 sm:grid-cols-2">
              <input
  type="text"
  name="name"
  placeholder="Your Name"
  value={form.name}
  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
  required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm placeholder:text-slate-400 focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-400"
              />
              <input
  type="email"
  name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                required
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm placeholder:text-slate-400 focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-400"
              />
            </div>
            <input
  type="text"
  name="subject"
  placeholder="Subject"
  value={form.subject}
  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm placeholder:text-slate-400 focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-400"
            />
            <textarea
  name="message"
              placeholder="Your Message"
              rows={4}
              value={form.message}
              onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
              required
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3 text-sm placeholder:text-slate-400 focus:border-rose-400 focus:outline-none focus:ring-1 focus:ring-rose-400"
            />
            <GradientButton type="submit" className="w-full justify-center">
              {submitted ? (
                <>Message Sent! <Check className="h-4 w-4" /></>
              ) : (
                <>Send Message <Send className="h-4 w-4" /></>
              )}
            </GradientButton>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ─── */

function Footer() {
  return (
    <footer className="bg-slate-900 px-4 py-16 text-slate-300 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-400 to-rose-500 text-white">
                <Heart className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white">{BRAND_NAME}</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Empowering women with knowledge, compassion, and community. Your health journey starts here.
            </p>
          </div>

          {FOOTER_LINKS.map(group => (
            <div key={group.heading}>
              <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">{group.heading}</h4>
              <ul className="space-y-2.5">
                {group.links.map(link => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-rose-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} {BRAND_NAME}. All rights reserved.</p>
          <p className="mt-1">
            Made with <Heart className="inline-block h-3.5 w-3.5 text-rose-400" /> for women everywhere.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ─── Back to Top ─── */

function BackToTop() {
  const [visible, setVisible] = useState(false)
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => setVisible(window.scrollY > 500), { passive: true })
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href="#home"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-6 left-6 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-lg transition-all hover:bg-rose-50 hover:shadow-xl"
        >
          <ArrowUp className="h-5 w-5 text-rose-500" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}



/* ─── MainContent ─── */



/* ─── Features Section Grid ─── */

function FeaturesSection() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          label="Why GirlsLetsTalkHealth"
          title="Everything You Need to Thrive"
          subtitle="A comprehensive platform designed with you in mind — from trusted information to compassionate AI support."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <FeatureCard key={feature.title} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
function MainContent() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <TopicsSection />
      <CrystalSection />
      <FAQSection />
      <FutureFeaturesSection />
      <ContactSection />
      <Footer />
      <BackToTop />
    </>
  );
}

export default MainContent;