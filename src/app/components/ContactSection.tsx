'use client'

import { motion } from 'motion/react'
import { Card } from './ui/card'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { Textarea } from './ui/textarea'
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react'

const TikTokIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z"/>
  </svg>
)

export function ContactSection() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'contact.liviuiorga@gmail.com',
      href: 'mailto:contact.liviuiorga@gmail.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '0775 103 379',
      href: 'tel:+40775103379',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Iași, Romania',
      href: '#',
    },
  ]

  const socialLinks = [
    { icon: Github, href: 'https://github.com/LivDevGit', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/liviu-andrei-iorga-panaite-36214b2b6', label: 'LinkedIn' },
    { icon: TikTokIcon, href: '#', label: 'TikTok' },
    { icon: Mail, href: 'mailto:contact.liviuiorga@gmail.com', label: 'Email' },
  ]

  return (
    <section id="contact" className="py-24 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto rounded-full mb-6" />
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Open to freelance projects, consulting, and conversations about AI apps.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Card className="p-8 bg-gray-900/60 border-white/10">
              <h3 className="text-2xl font-semibold text-white mb-6">Send me a message</h3>
              <form className="space-y-5">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-gray-300 text-sm mb-2 block font-medium">First Name</label>
                    <Input
                      placeholder="Your first name"
                      className="bg-black/50 border-white/20 text-white placeholder:text-gray-600 focus:border-emerald-500 focus-visible:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label className="text-gray-300 text-sm mb-2 block font-medium">Last Name</label>
                    <Input
                      placeholder="Your last name"
                      className="bg-black/50 border-white/20 text-white placeholder:text-gray-600 focus:border-emerald-500 focus-visible:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-gray-300 text-sm mb-2 block font-medium">Email</label>
                  <Input
                    type="email"
                    placeholder="your.email@example.com"
                    className="bg-black/50 border-white/20 text-white placeholder:text-gray-600 focus:border-emerald-500 focus-visible:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label className="text-gray-300 text-sm mb-2 block font-medium">Subject</label>
                  <Input
                    placeholder="App idea or project discussion"
                    className="bg-black/50 border-white/20 text-white placeholder:text-gray-600 focus:border-emerald-500 focus-visible:ring-emerald-500/20"
                  />
                </div>

                <div>
                  <label className="text-gray-300 text-sm mb-2 block font-medium">Message</label>
                  <Textarea
                    placeholder="Tell me about your project or idea..."
                    rows={5}
                    className="bg-black/50 border-white/20 text-white placeholder:text-gray-600 focus:border-emerald-500 focus-visible:ring-emerald-500/20 resize-none"
                  />
                </div>

                <Button className="w-full bg-emerald-500 hover:bg-emerald-400 text-white py-3 font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(52,211,153,0.3)]">
                  Send Message
                </Button>
              </form>
            </Card>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-white mb-4">Let's connect</h3>
              <p className="text-gray-400 leading-relaxed">
                I'm available for freelance mobile development and AI integrations. Whether you
                have an app idea or just want to talk about indie dev, I'm listening.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-4 p-4 bg-gray-900/60 rounded-xl border border-white/10 hover:border-emerald-500/40 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-emerald-500/15 rounded-xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/25 transition-all duration-300 shrink-0">
                    <info.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-gray-500 text-xs uppercase tracking-wider font-medium">{info.label}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="pt-4">
              <h4 className="text-white text-base font-semibold mb-4">Follow me</h4>
              <div className="flex space-x-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1, duration: 0.3 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                    className="w-12 h-12 bg-white/8 rounded-xl flex items-center justify-center text-gray-300 hover:bg-emerald-500 hover:text-white transition-all duration-300 border border-white/10 hover:border-emerald-500"
                  >
                    <social.icon />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          viewport={{ once: true }}
          className="border-t border-white/10 mt-16 pt-8 text-center"
        >
          <p className="text-gray-500 text-sm">
            © 2025 Liviu Iorga. Designed & built with ❤️ using React Native & Expo.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
