import ExperienceCard from '@/components/experience/ExperienceCard'
import { experiences } from '@/lib/data'

function Experience() {
  return (
    <section className="section bg-white dark:bg-neutral-950 pt-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Professional Experience</h1>
          <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            A comprehensive overview of my career journey across startups, technology companies, and enterprise organizations.
          </p>
        </div>
        
        <div className="space-y-6 max-w-4xl mx-auto">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.company + exp.title} exp={exp} index={i} />
          ))}
        </div>
        
        {/* Education */}
        <div className="mt-16 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-center">Education</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { school: 'Thompson Rivers University', degree: 'Physics, Computer Science', years: '2000 - 2003' },
              { school: 'University of the Fraser Valley', degree: 'Math, Computer Science', years: '1999 - 2000' },
            ].map((edu, i) => (
              <div key={i} className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100">{edu.school}</h3>
                <p className="text-primary-600 dark:text-primary-400 font-medium">{edu.degree}</p>
                <p className="text-sm text-neutral-500 mt-2">{edu.years}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
