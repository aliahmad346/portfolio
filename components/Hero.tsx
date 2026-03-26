'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

const roles = [
  'Data Scientist',
  'ML Engineer',
  'NLP & GenAI Practitioner',
  'Problem Solver',
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && displayed === currentRole) {
      timeout = setTimeout(() => setIsDeleting(true), 1800)
    } else if (isDeleting && displayed === '') {
      setIsDeleting(false)
      setRoleIndex((i) => (i + 1) % roles.length)
    } else {
      timeout = setTimeout(
        () => {
          setDisplayed(
            isDeleting
              ? currentRole.slice(0, displayed.length - 1)
              : currentRole.slice(0, displayed.length + 1)
          )
        },
        isDeleting ? 50 : 80
      )
    }

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, roleIndex])

  return (
    <section className="min-h-screen flex items-center pt-20 pb-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-blue-600 font-medium mb-3 text-lg">Hi, I&apos;m</p>
            <h1 className="text-5xl font-bold text-slate-900 mb-4 leading-tight">
              Muhammad Ali Ahmad
            </h1>
            <div className="h-10 mb-6">
              <span className="text-2xl text-slate-500 font-medium">
                {displayed}
                <span className="animate-pulse text-blue-500">|</span>
              </span>
            </div>
            <p className="text-slate-600 leading-relaxed text-lg mb-8 max-w-lg">
              An experienced Data Scientist with six years across tech, healthcare, communications,
              and research — I build ML systems that actually ship and love the ideas that make them worth building.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a
                href="#experience"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                View My Work
              </a>
              <a
                href="/resume"
                className="bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-700 transition-colors"
              >
                View Resume
              </a>
              <a
                href="#contact"
                className="border border-slate-300 text-slate-700 px-6 py-3 rounded-lg font-medium hover:border-blue-500 hover:text-blue-600 transition-colors"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>

          {/* Photo */}
          <motion.div
            className="flex justify-center md:justify-end"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <div className="relative w-80 h-80 rounded-2xl overflow-hidden shadow-xl">
                <Image
                  src="/ali.JPG"
                  alt="Ali Ahmad"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              {/* Decorative offset block */}
              <div className="absolute -z-10 -bottom-4 -right-4 w-80 h-80 rounded-2xl bg-blue-100" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
