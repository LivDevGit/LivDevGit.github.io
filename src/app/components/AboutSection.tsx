'use client'

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { Smartphone, BrainCircuit, Users, Code2 } from 'lucide-react'
import cvPhoto from '../../imports/pozacv.JPG'

export function AboutSection() {
  const traits = [
    {
      icon: Smartphone,
      title: 'Shipping Real Apps',
      description: '4 apps live on the App Store — publishing, monetizing, and iterating on real user data.',
    },
    {
      icon: BrainCircuit,
      title: 'AI-First Thinking',
      description: 'From computer vision (YOLOv8) to LLM-powered UX — I ship AI features, not demos.',
    },
    {
      icon: Users,
      title: 'Teaching & Sharing',
      description: 'CS teacher with 1+ year in the classroom. I translate complex tech into results.',
    },
    {
      icon: Code2,
      title: 'Full-Stack Mobile',
      description: 'React Native, TypeScript, Firebase, RevenueCat — from idea to App Store, end-to-end.',
    },
  ]

  const tags = ['Indie Developer', 'iOS Apps', 'AI & ML', 'CS Teacher']

  return (
    <section id="about" className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">About Me</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto rounded-full" />
        </motion.div>

        {/* Row 1 — Photo + bio */}
        <div className="grid lg:grid-cols-5 gap-12 items-center mb-20">
          {/* Photo — left */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-2 flex justify-center"
          >
            <div className="relative group">
              {/* Glow rings */}
              <div className="absolute -inset-4 bg-gradient-to-br from-emerald-500/30 via-teal-500/20 to-violet-500/30 rounded-3xl blur-2xl opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
              <div className="absolute -inset-1 bg-gradient-to-br from-emerald-400 to-violet-500 rounded-3xl opacity-70" />

              {/* Photo */}
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl w-72 h-72 md:w-80 md:h-80">
                <img
                  src={cvPhoto}
                  alt="Liviu Iorga"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6, type: 'spring' }}
                viewport={{ once: true }}
                className="absolute -bottom-4 -right-4 bg-emerald-500 text-black px-4 py-2 rounded-2xl shadow-xl border-2 border-black font-bold text-sm flex items-center gap-2"
              >
                <span className="w-2 h-2 bg-black rounded-full animate-pulse" />
                Open to work
              </motion.div>

              {/* Floating stat */}
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, type: 'spring' }}
                viewport={{ once: true }}
                className="absolute -top-4 -left-4 bg-black/90 backdrop-blur border border-emerald-500/40 text-white px-4 py-2 rounded-2xl shadow-xl"
              >
                <div className="text-emerald-400 text-2xl font-bold leading-none">4</div>
                <div className="text-[10px] uppercase tracking-wider text-gray-400">Apps live</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Bio — right */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-3 space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-white leading-snug">
              Engineer, teacher, and shipper —{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                the whole package
              </span>
            </h3>

            <p className="text-gray-300 leading-relaxed text-lg">
              I'm a software engineer with a background in{' '}
              <span className="text-white font-semibold">automation and control systems</span>,
              currently pursuing a master's in{' '}
              <span className="text-white font-semibold">Machine Learning, Robotics & Control</span>.
              I don't just study AI — I ship it. Four apps live on the App Store, each solving a
              real problem for real users.
            </p>

            <p className="text-gray-300 leading-relaxed text-lg">
              By day I teach computer science; by night I build with{' '}
              <span className="text-emerald-400 font-semibold">React Native</span>,{' '}
              <span className="text-emerald-400 font-semibold">TypeScript</span>,{' '}
              <span className="text-emerald-400 font-semibold">Firebase</span>, and{' '}
              <span className="text-emerald-400 font-semibold">RevenueCat</span>. I combine
              engineering rigor with a designer's eye and a teacher's clarity — a rare mix that
              turns product ideas into products people actually use.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-emerald-500/15 text-emerald-400 rounded-full text-sm border border-emerald-500/25 font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Row 2 — 4 trait cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {traits.map((trait, index) => (
            <motion.div
              key={trait.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="p-6 bg-black/50 border-white/10 hover:border-emerald-500/50 transition-all duration-300 group h-full">
                <div className="text-emerald-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <trait.icon className="w-8 h-8" />
                </div>
                <h4 className="text-white text-base font-semibold mb-2">{trait.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{trait.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
