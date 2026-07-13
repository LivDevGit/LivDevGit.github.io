'use client'

import { motion } from 'motion/react'
import { Github, Linkedin, Mail } from 'lucide-react'

export function HeroSection() {
  const scrollToApps = () => {
    const element = document.getElementById('apps')
    if (element) element.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToHire = () => {
    const element = document.getElementById('hire')
    if (element) element.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-black via-gray-950 to-black flex items-center justify-center relative overflow-hidden">
      {/* Star field */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(60)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: Math.random() > 0.8 ? 2 : 1,
              height: Math.random() > 0.8 ? 2 : 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, Math.random() * 0.6 + 0.1, 0] }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </div>

      {/* Subtle green glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="flex justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono uppercase tracking-widest">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              Available for hire
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-emerald-400 text-xl md:text-2xl tracking-[0.2em] uppercase font-mono"
          >
            Hello, I'm
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-8xl lg:text-9xl font-bold text-white tracking-tight"
          >
            Liviu Iorga
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-2xl md:text-4xl text-gray-300 font-light"
          >
            {"I'm an "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400 font-semibold">
              Indie iOS Developer
            </span>
            {' & '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-400 font-semibold">
              ML Engineer
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="text-gray-300 text-xl max-w-2xl mx-auto leading-relaxed"
          >
            I build smart mobile apps powered by AI — from calorie trackers to retro cameras.
            Automation engineer by diploma, machine learning master's student, and CS teacher by day.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4"
          >
            <button
              onClick={scrollToHire}
              className="bg-emerald-500 hover:bg-emerald-400 text-black px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:scale-105 hover:shadow-[0_0_24px_rgba(52,211,153,0.5)]"
            >
              Hire Me
            </button>
            <button
              onClick={scrollToApps}
              className="bg-white/5 hover:bg-white/10 border border-white/15 hover:border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
            >
              See My Apps
            </button>

            <div className="flex items-center space-x-4">
              {[
                { icon: Github, href: 'https://github.com/LivDevGit', label: 'GitHub' },
                { icon: Linkedin, href: 'https://www.linkedin.com/in/liviu-andrei-iorga-panaite-36214b2b6', label: 'LinkedIn' },
                { icon: Mail, href: 'mailto:contact.liviuiorga@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.2 + index * 0.1 }}
                  aria-label={label}
                  className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-emerald-500/30 hover:text-emerald-400 transition-all duration-300 hover:scale-110 border border-white/10 hover:border-emerald-500/40"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Trust strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.6, duration: 0.7 }}
            className="pt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-gray-500 text-xs uppercase tracking-widest font-mono"
          >
            <span className="flex items-center gap-2"><span className="text-emerald-400">◆</span> 4 apps on the App Store</span>
            <span className="hidden sm:inline text-white/10">|</span>
            <span className="flex items-center gap-2"><span className="text-teal-400">◆</span> MSc in ML, Robotics & Control</span>
            <span className="hidden sm:inline text-white/10">|</span>
            <span className="flex items-center gap-2"><span className="text-violet-400">◆</span> React Native · TypeScript · AI</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
