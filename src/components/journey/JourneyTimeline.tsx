import { motion } from 'framer-motion'
import { journey } from '@/lib/data'

function JourneyTimeline() {
  return (
    <section className="section bg-neutral-50 dark:bg-neutral-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">My Professional Journey</h2>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            From foundation through evolution to transformational impact
          </p>
        </motion.div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary-300 dark:bg-primary-700" />
          
          {journey.map((phase, i) => (
            <motion.div
              key={phase.period}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className={`relative flex flex-col md:flex-row gap-8 mb-16 last:mb-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary-600 dark:bg-primary-400 border-4 border-white dark:border-neutral-900 z-10" />
              
              {/* Content */}
              <div className="ml-12 md:ml-0 md:w-1/2 md:px-12">
                <div className={`p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 shadow-sm ${i % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium rounded-full mb-3">
                    {phase.period}
                  </span>
                  <h3 className="text-xl font-bold mb-3 text-neutral-900 dark:text-neutral-100">{phase.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">{phase.description}</p>
                  {phase.principles && (
                    <div className={`flex flex-wrap gap-2 ${i % 2 === 0 ? '' : 'md:justify-end'}`}>
                      {phase.principles.map(p => (
                        <span key={p} className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 text-xs rounded-full">
                          {p}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
              
              {/* Spacer for the other side */}
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default JourneyTimeline
