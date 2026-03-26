'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const hobbies = [
  { emoji: '🎵', label: 'Music' },
  { emoji: '⚽', label: 'Soccer' },
  { emoji: '📖', label: 'History' },
  { emoji: '🎬', label: 'Movies' },
  { emoji: '🥾', label: 'Hiking' },
  { emoji: '😄', label: 'Bad Jokes' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-2">About Me</h2>
          <div className="w-12 h-1 bg-blue-600 mb-12 rounded-full" />

          <div className="grid md:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-slate-600 leading-relaxed text-lg mb-5">
                Hi — I&apos;m Ali, and I genuinely hope to get to know you better. I&apos;m a Data Scientist
                who&apos;s had the chance to work across a wide range of domains over six years — including
                tech, healthcare, communications, and research.
              </p>
              <p className="text-slate-600 leading-relaxed text-lg mb-5">
                I&apos;m a fairly typical ambivert, but I come alive around intriguing ideas, interesting
                problems, and good people. Whether it&apos;s building an ML pipeline that ships to production
                or a RAG system that actually retrieves the right answer — I care about work that makes a
                real difference.
              </p>
              <p className="text-slate-600 leading-relaxed text-lg">
                Outside of work, I&apos;m usually chasing a ball, a new album, a trail, or a history book.
                And yes — I am absolutely always on the lookout for the next joke lame enough to make my
                friends groan.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-800 mb-6">When I&apos;m not coding...</h3>
              <div className="grid grid-cols-3 gap-4">
                {hobbies.map((hobby, i) => (
                  <motion.div
                    key={hobby.label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className="bg-white rounded-xl p-4 text-center shadow-sm border border-slate-100 cursor-default"
                  >
                    <div className="text-3xl mb-2">{hobby.emoji}</div>
                    <div className="text-sm font-medium text-slate-700">{hobby.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 bg-blue-50 rounded-xl p-5 border border-blue-100">
                <p className="text-slate-700 text-sm leading-relaxed italic">
                  &ldquo;I am a fairly typical ambivert, but I do love engaging with intriguing ideas,
                  concepts and people.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
