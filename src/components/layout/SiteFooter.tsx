import { ArrowUp, ArrowUpRight } from 'lucide-react'
import { socialLinks } from '../../data/portfolio'
import SkillsTicker from '../sections/SkillsTicker'

function SiteFooter() {
  return (
    <footer className="site-footer">
      <SkillsTicker footer />
      <div className="page-container footer-inner">
        <a className="footer-name" href="#home">Nimisha Sonare</a>
        <div className="footer-meta">
          <span>© {new Date().getFullYear()} Nimisha Sonare</span>
          {socialLinks
            .filter((link) => link.label !== 'Portfolio')
            .map((link) => (
              <a
                className="social-link"
                href={link.href}
                key={link.label}
                rel="noreferrer"
                target="_blank"
              >
                {link.label} <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          <a className="back-to-top" href="#home">
            Back to top <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
