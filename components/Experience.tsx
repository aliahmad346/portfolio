'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const experiences = [
  {
    company: 'Ecolab',
    role: 'Data Scientist',
    period: 'June 2022 – Present',
    type: 'work',
    icon: '💼',
    highlights: [
      'Built and maintained a production ML pipeline in Databricks using IoT sensor data — Azure Storage ingestion, feature engineering, model training, and MLflow-based experiment tracking with CI/CD across dev/stage/prod.',
      'Designed RAG systems for healthcare documentation using LangChain, Sentence Transformers, and ChromaDB to enable semantic search and Q&A across large collections of technical manuals.',
      'Enhanced RAG pipelines by improving document chunking, embedding quality, and retrieval ranking — increasing semantic accuracy and LLM response quality.',
      'Integrated third-party data (Yelp, Health Department inspections) to quantify pest performance across customer portfolios and translate insights into sales strategy, unlocking $10M+ in potential revenue.',
      'Developed computer vision solutions including a dishware detection model for energy savings and GAN-based synthetic image generation to improve pest detection robustness.',
    ],
  },
  {
    company: 'Afiniti Software Solutions',
    role: 'Data Engineer',
    period: 'January 2019 – August 2021',
    type: 'work',
    icon: '💼',
    highlights: [
      'Implemented AI-driven strategies for Sky and Telefonica, generating $700K+ in annual returns; partnered with stakeholders to scope problems, engineer features, and deliver data solutions across cleaning, modeling, and analytics.',
      'Built a real-time performance reporting portal to operationalize model outputs and KPI reporting — improving visibility and enabling faster data-driven decisions for client teams.',
    ],
  },
  {
    company: 'University of Chicago',
    role: 'M.S. Applied Data Science',
    period: 'August 2021 – December 2022',
    type: 'education',
    icon: '🎓',
    highlights: ['GPA: 4.00 / 4.00'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Experience</h2>
          <div className="w-12 h-1 bg-blue-600 mb-12 rounded-full" />

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-200" />

            <div className="space-y-10">
              {experiences.map((exp, i) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="relative pl-14"
                >
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-0 top-1 w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 ${
                      exp.type === 'education'
                        ? 'bg-amber-50 border-amber-200'
                        : 'bg-blue-50 border-blue-200'
                    }`}
                  >
                    {exp.icon}
                  </div>

                  <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 hover:border-blue-100 hover:shadow-sm transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 gap-1">
                      <h3 className="font-bold text-slate-900 text-xl">{exp.company}</h3>
                      <span className="text-sm text-slate-500 font-medium whitespace-nowrap">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-blue-600 font-medium mb-4">{exp.role}</p>
                    <ul className="space-y-2.5">
                      {exp.highlights.map((point, j) => (
                        <li key={j} className="flex gap-2 text-slate-600">
                          <span className="text-blue-400 mt-1.5 flex-shrink-0 text-xs">▸</span>
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
