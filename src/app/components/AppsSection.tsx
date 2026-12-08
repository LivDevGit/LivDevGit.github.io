'use client'

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { ImageWithFallback } from './figma/ImageWithFallback'
import grade1 from '../../imports/grade1.jpg'
import grade2 from '../../imports/grade2.jpg'
import grade3 from '../../imports/grade3.jpg'
import grade4 from '../../imports/grade4.jpg'
import nura1 from '../../imports/nura1.jpg'
import nura2 from '../../imports/nura2.jpg'
import nura3 from '../../imports/nura3.jpg'
import nura4 from '../../imports/nura4.jpg'
import elyr1 from '../../imports/elyr1.png'
import elyr2 from '../../imports/elyr2.png'
import elyr3 from '../../imports/elyr3.png'
import elyr4 from '../../imports/elyr4.png'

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
    title: 'Elyr — Aesthetic Home Widgets',
    description:
      'Forty-five widgets in twelve styles and fourteen typefaces for iPhone, iPad and Mac. Interactive widgets, Live Activities, and private by design. 1,000+ downloads and 80+ Pro purchases in the first month.',
    tags: ['Swift', 'SwiftUI', 'WidgetKit', 'RevenueCat'],
    appStoreUrl: 'https://apps.apple.com/app/elyr-aesthetic-home-widgets/id6796691588',
    phones: [
      { src: elyr1, alt: 'Elyr clock widget on the Lock Screen' },
      { src: elyr2, alt: 'Elyr widgets on a Home Screen' },
      { src: elyr3, alt: 'Elyr widgets in a dark style' },
      { src: elyr4, alt: 'Elyr widgets in the Slate style' },
    ],
    phoneBg: '#efe2c9',
    accent: 'amber',
  },
  {
    title: 'Grade Studio — AI Color Grading',
    description:
      'Professional color grading for the photos you shoot and the ones you already have. An on-device AI editor grades each photo in 14 styles, matches the colors of any reference photo, and shoots 56 film and cinema grades live in the viewfinder.',
    tags: ['Swift', 'Metal', 'Core ML', 'Core Image'],
    appStoreUrl: 'https://apps.apple.com/app/grade-studio/id6771443625',
    phones: [
      { src: grade1, alt: 'Grade Studio: 50+ looks, one camera' },
      { src: grade2, alt: 'Grade Studio: every look, shot live' },
      { src: grade3, alt: 'Grade Studio camera with live film grades' },
      { src: grade4, alt: 'Grade Studio graded photo saved to the library' },
    ],
    phoneBg: '#dcebef',
    accent: 'violet',
  },
  {
    title: 'Nura — Smart Calorie Tracker',
    description:
      'Log any meal in under five seconds: speak it, type it, snap a photo or scan a barcode, and AI works out the calories and macros. Weekly AI insights from your own log, with no account and no cloud.',
    tags: ['Swift', 'SwiftUI', 'HealthKit', 'WidgetKit'],
    appStoreUrl: 'https://apps.apple.com/app/nura-smart-calorie-tracker/id6770693757',
    phones: [
      { src: nura1, alt: 'Nura Today screen with daily score' },
      { src: nura2, alt: 'Nura: speak, type, snap or scan a meal' },
      { src: nura3, alt: 'Nura voice logging' },
      { src: nura4, alt: 'Nura Progress screen with AI insights' },
    ],
    phoneBg: '#dcf3e4',
    accent: 'emerald',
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
            6+ apps shipped — each solving a real problem.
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
