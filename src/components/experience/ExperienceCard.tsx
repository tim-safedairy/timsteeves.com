import { motion } from 'framer-motion'
import { Briefcase, MapPin, Calendar } from 'lucide-react'
import { Experience } from '@/types'

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:shadow-lg hover:shadow-primary-500/5 transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">{exp.title}</h3>
          <p className="text-primary-600 dark:text-primary-400 font-medium">{exp.company}</p>
        </div>
        <Briefcase className="w-5 h-5 text-neutral-400" />
      </div>
      
      <div className="flex flex-wrap gap-4 text-sm text-neutral-500 dark:text-neutral-500 mb-4">
        <span className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          {exp.period}
        </span>
        {exp.location && (
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {exp.location}
          </span>
        )}
      </div>
      
      <p className="text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">{exp.description}</p>
      
      <ul className="space-y-2 mb-4">
        {exp.achievements.map((a, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-neutral-600 dark:text-neutral-400">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-500 mt-2 flex-shrink-0" />
            {a}
          </li>
        ))}
      </ul>
      
      <div className="flex flex-wrap gap-2">
        {exp.technologies.map(t => (
          <span key={t} className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-xs rounded-md">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default ExperienceCard
