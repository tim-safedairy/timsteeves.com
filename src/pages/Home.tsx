import Hero from '@/components/hero/Hero'
import ExpertiseGrid from '@/components/expertise/ExpertiseGrid'
import JourneyTimeline from '@/components/journey/JourneyTimeline'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { experiences, projects } from '@/lib/data'

function Home() {
  return (
    <>
      <Hero />
      <ExpertiseGrid />
      
      {/* Experience Highlights */}
      <section className="section bg-white dark:bg-neutral-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Career Highlights</h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
              Two decades of driving technological transformation across startups and enterprises
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {[
              { value: '20+', label: 'Years Experience' },
              { value: '7', label: 'Global Engineering Teams' },
              { value: '13', label: 'Frameworks Deployed' },
              { value: '250%', label: 'Performance Gains' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900">
                <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-sm text-neutral-600 dark:text-neutral-400">{stat.label}</div>
              </div>
            ))}
          </div>
          
          {/* Latest Experience */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-center">Current Role</h3>
            <div className="max-w-3xl mx-auto p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-xl font-bold text-neutral-900 dark:text-neutral-100">{experiences[0].title}</h4>
                  <p className="text-primary-600 dark:text-primary-400">{experiences[0].company}</p>
                </div>
                <span className="text-sm text-neutral-500">{experiences[0].period}</span>
              </div>
              <p className="text-neutral-600 dark:text-neutral-400">{experiences[0].description}</p>
            </div>
          </div>
          
          {/* Featured Projects */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Featured Projects</h3>
              <Link to="/projects" className="inline-flex items-center gap-2 text-primary-600 dark:text-primary-400 hover:underline font-medium">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.slice(0, 2).map((project, i) => (
                <div key={i} className="p-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900">
                  <h4 className="text-lg font-bold mb-2 text-neutral-900 dark:text-neutral-100">{project.title}</h4>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map(t => (
                      <span key={t} className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-xs rounded-md">{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      <JourneyTimeline />
      
      {/* Contact CTA */}
      <section className="section bg-gradient-to-br from-primary-600 to-primary-800 dark:from-primary-800 dark:to-primary-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Transform Your Technology?</h2>
          <p className="text-primary-100 max-w-2xl mx-auto mb-8">
            Let's discuss how we can revolutionize your technology landscape with AI and Cloud-Native Solutions
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl hover:bg-primary-50 transition-colors">
            Start a Conversation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
