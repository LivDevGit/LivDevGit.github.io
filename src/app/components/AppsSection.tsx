'use client'

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { ImageWithFallback } from './figma/ImageWithFallback'
import nura1 from '../../imports/0x0ss.png'
import nura2 from '../../imports/0x0ss__4_.png'
import nura3 from '../../imports/0x0ss__5_.png'
import nura4 from '../../imports/0x0ss__6_.png'
import verve1 from '../../imports/verve1.png'
import verve2 from '../../imports/verve2.png'
import verve3 from '../../imports/verve3.png'
import verve4 from '../../imports/verve4.png'
import retro1 from '../../imports/retro1.png'
import retro2 from '../../imports/retro2.png'
import retro3 from '../../imports/retro3.png'
import retro4 from '../../imports/retro4.png'
import echoes1 from '../../imports/echoes1.png'
import echoes2 from '../../imports/echoes2.png'
import echoes3 from '../../imports/echoes3.png'
import echoes4 from '../../imports/echoes4.png'

const AppleIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
)

type PhoneImg = { src: string; alt: string }

// 4 phones, aspect ratio 9:19.5, height 400px → width ≈ 185px each
// Total phone strip: 4×185 + 3×8 (gaps) + 2×16 (padding) = 796px
const PHONE_H = 400
const PHONE_W = Math.round(PHONE_H * (9 / 19.5)) // ≈185

function PhoneRow({ phones, bg }: { phones: [PhoneImg, PhoneImg, PhoneImg, PhoneImg]; bg: string }) {
  return (
    <div
      className="flex items-end gap-2 p-4 rounded-2xl shrink-0"
      style={{ background: bg, height: PHONE_H + 32 }}
    >
      {phones.map((p, i) => (
        <div
          key={i}
          className="rounded-[1.5rem] overflow-hidden shadow-xl border border-black/10 shrink-0"
          style={{ width: PHONE_W, height: PHONE_H }}
        >
          <ImageWithFallback
            src={p.src}
            alt={p.alt}
            className="w-full h-full object-cover object-top"
          />
        </div>
      ))}
    </div>
  )
}

type AccentColor = 'emerald' | 'violet' | 'amber' | 'pink'

const accentMap: Record<AccentColor, { tag: string; title: string; border: string; glow: string; btn: string }> = {
  emerald: {
    tag:   'bg-emerald-500/15 text-emerald-400 border-emerald-500/25',
    title: 'group-hover:text-emerald-400',
    border:'hover:border-emerald-500/50',
    glow:  'hover:shadow-[0_20px_60px_rgba(52,211,153,0.1)]',
    btn:   'bg-emerald-500 hover:bg-emerald-400 text-white',
  },
  violet: {
    tag:   'bg-violet-500/15 text-violet-400 border-violet-500/25',
    title: 'group-hover:text-violet-400',
    border:'hover:border-violet-500/50',
    glow:  'hover:shadow-[0_20px_60px_rgba(139,92,246,0.1)]',
    btn:   'bg-violet-500 hover:bg-violet-400 text-white',
  },
  amber: {
    tag:   'bg-amber-500/15 text-amber-400 border-amber-500/25',
    title: 'group-hover:text-amber-400',
    border:'hover:border-amber-500/50',
    glow:  'hover:shadow-[0_20px_60px_rgba(245,158,11,0.1)]',
    btn:   'bg-amber-500 hover:bg-amber-400 text-white',
  },
  pink: {
    tag:   'bg-pink-500/15 text-pink-400 border-pink-500/25',
    title: 'group-hover:text-pink-400',
    border:'hover:border-pink-500/50',
    glow:  'hover:shadow-[0_20px_60px_rgba(236,72,153,0.1)]',
    btn:   'bg-pink-500 hover:bg-pink-400 text-white',
  },
}

interface AppCardProps {
  title: string
  description: string
  tags: string[]
  appStoreUrl: string
  phones: [PhoneImg, PhoneImg, PhoneImg, PhoneImg]
  phoneBg: string
  accent: AccentColor
  index: number
}

function AppCard({ title, description, tags, appStoreUrl, phones, phoneBg, accent, index }: AppCardProps) {
  const a = accentMap[accent]
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.12, duration: 0.7 }}
      viewport={{ once: true }}
    >
      <Card
        className={`group bg-black/50 border-white/10 overflow-hidden transition-all duration-500 hover:-translate-y-1 ${a.border} ${a.glow}`}
      >
        <div className="flex flex-col md:flex-row items-stretch">
          {/* Text — left */}
          <div className="md:w-64 shrink-0 p-7 flex flex-col justify-between gap-6">
            <div>
              <h3 className={`text-xl font-bold text-white mb-3 transition-colors duration-300 ${a.title}`}>
                {title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className={`px-3 py-1 rounded-full text-xs font-medium border ${a.tag}`}>
                  {tag}
                </span>
              ))}
            </div>
            <a
              href={appStoreUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 self-start text-sm font-bold px-5 py-2.5 rounded-xl transition-all duration-200 hover:scale-105 ${a.btn}`}
            >
              <AppleIcon />
              App Store
            </a>
          </div>

          {/* Phones — right, padded so rounded corners show on all sides */}
          <div className="flex-1 flex items-center justify-end p-4">
            <PhoneRow phones={phones} bg={phoneBg} />
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

const apps: Omit<AppCardProps, 'index'>[] = [
  {
    title: 'Nura — Smart Calorie Tracker',
    description:
      'An AI-powered nutrition tracker that lets you log meals by photo or voice, tracks macros, and gives personalized dietary insights. Built with React Native, Firebase, and a custom food database.',
    tags: ['React Native', 'AI', 'Firebase', 'RevenueCat'],
    appStoreUrl: 'https://apps.apple.com/in/app/nura-smart-calorie-tracker/id6770693757',
    phones: [
      { src: nura1, alt: 'Nura daily dashboard with score and calorie balance' },
      { src: nura2, alt: 'Nura smart AI insights' },
      { src: nura3, alt: 'Nura calorie stats' },
      { src: nura4, alt: 'Nura progress tracking' },
    ],
    phoneBg: '#e4ddd2',
    accent: 'emerald',
  },
  {
    title: 'Verve — Defy your Fridge',
    description:
      'Point your camera at any ingredients and Verve generates creative recipes using computer vision and AI. No more "what do I cook today?" Built with React Native and YOLOv8-based detection.',
    tags: ['Computer Vision', 'React Native', 'AI', 'Recipe Generation'],
    appStoreUrl: 'https://apps.apple.com/in/app/verve-defy-your-fridge/id6768292425',
    phones: [
      { src: verve1, alt: 'Verve home — scan ingredients' },
      { src: verve2, alt: 'Verve recipe results' },
      { src: verve3, alt: 'Verve recipe detail' },
      { src: verve4, alt: 'Verve chef ideas' },
    ],
    phoneBg: '#d8d3c0',
    accent: 'violet',
  },
  {
    title: 'RetroSnap — Time in a Frame',
    description:
      'A retro film camera app that applies authentic Fuji-style effects to your photos. Built for the aesthetic-obsessed iPhone photographer.',
    tags: ['React Native', 'Photography', 'Skia'],
    appStoreUrl: 'https://apps.apple.com/in/app/retrosnap-time-in-a-frame/id6771443625',
    phones: [
      { src: retro1, alt: 'RetroSnap camera — document the now' },
      { src: retro2, alt: 'RetroSnap develop the memory' },
      { src: retro3, alt: 'RetroSnap retro filter result' },
      { src: retro4, alt: 'RetroSnap save to gallery' },
    ],
    phoneBg: '#c9935c',
    accent: 'amber',
  },
  {
    title: 'Echoes — Listen to yourself',
    description:
      'A mood journal that helps you track your emotional patterns over time. Log emotions daily, visualize your mood history, and develop self-awareness.',
    tags: ['React Native', 'Mental Health', 'Firebase'],
    appStoreUrl: 'https://apps.apple.com/in/app/echoes-listen-to-yourself/id6773039017',
    phones: [
      { src: echoes1, alt: 'Echoes emotion picker — how are you feeling today' },
      { src: echoes2, alt: 'Echoes write your echo' },
      { src: echoes3, alt: 'Echoes mood history' },
      { src: echoes4, alt: 'Echoes insights' },
    ],
    phoneBg: '#b8a090',
    accent: 'pink',
  },
]

export function AppsSection() {
  return (
    <section id="apps" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">My Apps</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            4 apps live on the App Store — each solving a real problem.
          </p>
        </motion.div>

        <div className="flex flex-col gap-6">
          {apps.map((app, i) => (
            <AppCard key={app.title} {...app} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
