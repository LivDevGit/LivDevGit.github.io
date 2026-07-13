'use client'

import { motion } from 'motion/react'
import { Card } from './ui/card'
import {
  Rocket,
  Cpu,
  Store,
  GraduationCap,
  Zap,
  Target,
  Layers,
  MessageSquare,
} from 'lucide-react'

const stats = [
  { value: '4', label: 'Apps live on the App Store', accent: 'emerald' },
  { value: '1+ yr', label: 'Teaching computer science', accent: 'teal' },
  { value: 'MSc', label: 'ML, Robotics & Control (in progress)', accent: 'violet' },
  { value: 'End-to-end', label: 'Design → Ship → Monetize', accent: 'amber' },
]

const value = [
  {
    icon: Rocket,
    title: 'I ship — fast.',
    body:
      'From blank Figma to App Store in weeks, not quarters. Four production apps prove it. You get a builder who closes tickets, not one who opens debates.',
  },
  {
    icon: Cpu,
    title: 'AI that solves problems.',
    body:
      'Computer vision, LLM UX, on-device inference — I integrate ML where it moves the metric, not where it looks impressive on a slide.',
  },
  {
    icon: Store,
    title: 'Real product experience.',
    body:
      'App Store submissions, RevenueCat subscriptions, Firebase infra, analytics, retention — I know what breaks in production because I own the pager.',
  },
  {
    icon: GraduationCap,
    title: 'Communicates like a teacher.',
    body:
      'A year in the classroom means I explain trade-offs to PMs, execs, and juniors clearly. No jargon walls, no black boxes, no ego.',
  },
  {
    icon: Layers,
    title: 'Full-stack mobile, one hire.',
    body:
      'React Native, TypeScript, Firebase, RevenueCat, native modules, CI/CD. One person covers the ground it usually takes two or three to hold.',
  },
  {
    icon: Target,
    title: 'Engineering discipline.',
    body:
      'Automation & control systems background — I think in systems, feedback loops, and edge cases. Clean architecture, tested code, sane logs.',
  },
]

const idealFor = [
  'Startups needing a founding mobile engineer',
  'Scale-ups adding AI features to existing apps',
  'Product teams launching an iOS MVP',
  'Companies exploring AI/ML integrations',
  'Freelance & consulting engagements',
]

export function WhyHireMeSection() {
  return (
    <section id="hire" className="py-24 bg-black relative overflow-hidden">
      {/* Grid pattern background */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #10b981 1px, transparent 1px), linear-gradient(to bottom, #10b981 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-widest mb-6">
            <Zap className="w-3.5 h-3.5" />
            For hiring managers
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why teams{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              hire me
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            One engineer, three edges: real shipping experience, deep AI/ML fundamentals, and
            the communication skills of a teacher.
          </p>
        </motion.div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16"
        >
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-5 text-center hover:border-emerald-500/40 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 mb-1">
                {s.value}
              </div>
              <div className="text-xs text-gray-400 leading-tight">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Value grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
          {value.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="group h-full p-6 bg-gradient-to-br from-white/[0.03] to-transparent border-white/10 hover:border-emerald-500/50 hover:shadow-[0_10px_40px_rgba(52,211,153,0.08)] transition-all duration-300">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-emerald-500/25 transition-all duration-300">
                  <v.icon className="w-5 h-5 text-emerald-400" />
                </div>
                <h3 className="text-white text-lg font-semibold mb-2">{v.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{v.body}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Ideal-for panel */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/10 via-black/60 to-violet-500/10 p-8 md:p-10 backdrop-blur"
        >
          <div className="grid md:grid-cols-3 gap-8 items-center">
            <div className="md:col-span-1">
              <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-mono uppercase tracking-widest mb-3">
                <Target className="w-3.5 h-3.5" />
                Best fit
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white leading-tight mb-3">
                Great match if you're a…
              </h3>
              <p className="text-gray-400 text-sm">
                Reach out — the first conversation is free and useful either way.
              </p>
            </div>

            <ul className="md:col-span-2 grid sm:grid-cols-2 gap-3">
              {idealFor.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 bg-black/40 border border-white/10 rounded-xl px-4 py-3 hover:border-emerald-500/40 transition-colors"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                  <span className="text-gray-200 text-sm leading-snug">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 pt-6 border-t border-white/10">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold px-6 py-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(52,211,153,0.4)]"
            >
              <MessageSquare className="w-4 h-4" />
              Start a conversation
            </a>
            <a
              href="#apps"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('apps')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 text-white font-semibold px-6 py-3 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              See the shipped work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
