import { motion } from 'framer-motion'
import { ExternalLink, Tag } from 'lucide-react'
import { Project } from '@/types'

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:shadow-lg hover:shadow-primary-500/5 transition-all"
    >
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
          {project.title}
        </h3>
        <ExternalLink className="w-5 h-5 text-neutral-400 group-hover:text-primary-600 transition-colors" />
      </div>
      
      <p className="text-neutral-600 dark:text-neutral-400 mb-4 leading-relaxed">{project.description}</p>
      
      <div className="flex flex-wrap gap-2">
        {project.technologies.map(t => (
          <span key={t} className="inline-flex items-center gap-1 px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-300 text-xs rounded-md">
            <Tag className="w-3 h-3" />
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default ProjectCard
