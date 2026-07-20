import { Link } from 'react-router-dom'
import { Github, Linkedin, Mail } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-bold gradient-text mb-4">Tim Steeves</h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-sm">
              Product Owner & Principal TPM with 20+ years of experience creating momentum in organizations through strategic technology.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">Navigation</h4>
            <div className="space-y-2">
              <Link to="/" className="block text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm">Home</Link>
              <Link to="/experience" className="block text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm">Experience</Link>
              <Link to="/projects" className="block text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm">Projects</Link>
              <Link to="/contact" className="block text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors text-sm">Contact</Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="https://github.com/timsteeves" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors" aria-label="GitHub">
                <Github className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
              </a>
              <a href="https://www.linkedin.com/in/timsteeves" target="_blank" rel="noopener noreferrer" className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
              </a>
              <a href="mailto:tsteeves@gmail.com" className="p-2 rounded-lg bg-neutral-100 dark:bg-neutral-800 hover:bg-primary-100 dark:hover:bg-primary-900/30 transition-colors" aria-label="Email">
                <Mail className="w-5 h-5 text-neutral-600 dark:text-neutral-400" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-neutral-200 dark:border-neutral-800 text-center text-sm text-neutral-500 dark:text-neutral-500">
          © {new Date().getFullYear()} Tim Steeves. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
