'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skillGroups = [
  {
    label: 'Languages',
    emoji: '💻',
    skills: ['Python', 'SQL', 'R', 'PySpark'],
  },
  {
    label: 'Machine Learning',
    emoji: '🧠',
    skills: ['Scikit-learn', 'TensorFlow', 'Keras', 'MLflow', 'Deep Learning', 'Feature Engineering', 'Model Evaluation'],
  },
  {
    label: 'NLP & GenAI',
    emoji: '🤖',
    skills: ['LLM Applications', 'RAG', 'LangChain', 'Sentence Transformers', 'Embeddings', 'Semantic Search', 'Prompt Engineering'],
  },
  {
    label: 'Vector & Retrieval',
    emoji: '🔍',
    skills: ['ChromaDB', 'Vector Search', 'Information Retrieval', 'Document Processing'],
  },
  {
    label: 'Platforms & Cloud',
    emoji: '☁️',
    skills: ['Databricks', 'Azure', 'GCP', 'AWS', 'Spark', 'Hadoop', 'Talend', 'Google Colab'],
  },
  {
    label: 'Engineering',
    emoji: '⚙️',
    skills: ['Docker', 'Git', 'CI/CD', 'MLOps', 'dev/stage/prod'],
  },
]

export default function Skills() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-slate-900 mb-2">Skills</h2>
          <div className="w-12 h-1 bg-blue-600 mb-12 rounded-full" />

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillGroups.map((group, i) => (
              <motion.div
                key={group.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-100 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{group.emoji}</span>
                  <h3 className="font-semibold text-slate-800">{group.label}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-blue-50 text-blue-700 text-xs font-medium px-3 py-1 rounded-full"
                    >
                      {skill}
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
