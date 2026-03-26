'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const projects = [
  {
    title: 'RAG Chatbot System',
    emoji: '🤖',
    description:
      'Built an AI chatbot web app for PDF upload and Q&A using retrieval-augmented generation (RAG). Includes document chunking, embeddings, ChromaDB vector store, Claude/GPT integration, evaluation metrics, and Dockerized deployment.',
    tags: ['RAG', 'LangChain', 'ChromaDB', 'Claude API', 'Docker'],
    tagColor: 'bg-blue-50 text-blue-700 border-blue-100',
  },
  {
    title: 'COVID Tweet Analysis',
    emoji: '📊',
    description:
      'Built a large-scale NLP pipeline using GCP and PySpark to analyze ~100 million tweets, extracting sentiment and social signals to study correlations with COVID-19 cases and deaths.',
    tags: ['PySpark', 'GCP', 'NLP', 'Big Data', 'Sentiment Analysis'],
    tagColor: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  },
  {
    title: 'Steel Defect Detection',
    emoji: '🔬',
    description:
      'Classified steel manufacturing defects using CNN/RNN architectures and transfer learning models. Iterated with parameter tuning to improve classification performance across defect categories.',
    tags: ['Computer Vision', 'CNN', 'Transfer Learning', 'TensorFlow'],
    tagColor: 'bg-violet-50 text-violet-700 border-violet-100',
  },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Projects</h2>
          <div className="w-12 h-1 bg-blue-600 mb-12 rounded-full" />

          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -5 }}
                className="bg-white border border-slate-100 rounded-xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="text-4xl mb-4">{project.emoji}</div>
                <h3 className="font-bold text-slate-900 text-lg mb-3">{project.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`text-xs font-medium px-2.5 py-1 rounded-full border ${project.tagColor}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
