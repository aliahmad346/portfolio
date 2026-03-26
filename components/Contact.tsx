'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Mail, Linkedin, Github, MapPin } from 'lucide-react'

const contactLinks = [
  {
    Icon: Mail,
    label: 'aliahmad02426@gmail.com',
    href: 'mailto:aliahmad02426@gmail.com',
  },
  {
    Icon: Linkedin,
    label: 'linkedin.com/in/aliahmad02426',
    href: 'https://linkedin.com/in/aliahmad02426',
  },
  {
    Icon: Github,
    label: 'github.com/aliahmad346',
    href: 'https://github.com/aliahmad346',
  },
  {
    Icon: MapPin,
    label: 'Los Angeles, CA',
    href: null,
  },
]

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Let&apos;s Connect</h2>
          <div className="w-12 h-1 bg-blue-600 mb-6 rounded-full mx-auto" />
          <p className="text-slate-600 text-lg leading-relaxed mb-10">
            Whether you have an intriguing problem, a collaboration in mind, or just want to share
            a good joke — I&apos;m all ears.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 mb-12 text-left">
            {contactLinks.map(({ Icon, label, href }) => {
              const inner = (
                <div className="flex items-center gap-3 bg-white rounded-xl px-5 py-4 border border-slate-100 shadow-sm hover:border-blue-200 hover:shadow-md transition-all group">
                  <Icon className="text-blue-600 flex-shrink-0" size={20} />
                  <span className="text-slate-700 text-sm font-medium group-hover:text-blue-600 transition-colors truncate">
                    {label}
                  </span>
                </div>
              )

              return href ? (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer">
                  {inner}
                </a>
              ) : (
                <div key={label}>{inner}</div>
              )
            })}
          </div>

          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Muhammad Ali Ahmad · Built with Next.js & Vercel
          </p>
        </motion.div>
      </div>
    </section>
  )
}
