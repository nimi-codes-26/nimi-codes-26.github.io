import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Braces,
  Download,
  Palette,
} from 'lucide-react'
import { portraitPath, resumePath } from '../../data/portfolio'

const heroTechItems = [
  { label: 'Applied AI/ML', Icon: BrainCircuit },
  { label: 'FastAPI', Icon: Braces },
  { label: 'UI/UX Design', Icon: Palette },
] as const

const heroRoleWords = [
  'Computer',
  'Science',
  'and',
  'Engineering',
  'undergraduate',
]

const roleContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      delayChildren: 0.6,
      staggerChildren: 0.055,
    },
  },
}

const roleWordVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32 },
  },
}

function HeroSection() {
  return (
    <section className="hero-section page-container" id="home" aria-labelledby="hero-title">
      <div className="hero-layout">
        <div className="hero-copy">
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="eyebrow hero-eyebrow"
            initial={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <span className="eyebrow-dot" aria-hidden="true" />
            Computer Science and Engineering / Bennett University
          </motion.p>
          <motion.h1
            animate={{ opacity: 1, y: 0 }}
            className="hero-title"
            id="hero-title"
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.2, 0.7, 0.25, 1] }}
          >
            <span>PORTFOLIO</span>
            <strong>NIMISHA <em>SONARE</em></strong>
          </motion.h1>
          <motion.p
            className="hero-role"
            variants={roleContainerVariants}
            initial="hidden"
            animate="visible"
          >
            <span className="sr-only">
              Computer Science and Engineering undergraduate
            </span>
            <span aria-hidden="true">
              {heroRoleWords.map((word) => (
                <motion.span
                  className="hero-role-word"
                  key={word}
                  variants={roleWordVariants}
                >
                  {word}{' '}
                </motion.span>
              ))}
            </span>
          </motion.p>
          <motion.p
            animate={{ opacity: 1, y: 0 }}
            className="hero-description"
            initial={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.7, delay: 0.72 }}
          >
            Exploring software development, applied AI and machine learning,
            full stack products, and UI/UX design.
          </motion.p>
          <p className="hero-focus">
            <span className="sr-only">
              Exploring applied AI and machine learning, full stack products,
              and UI/UX design.
            </span>
            <span aria-hidden="true" className="hero-focus-label">
              Exploring
            </span>
            <span aria-hidden="true" className="hero-typewriter">
              <span className="hero-typewriter-phrase hero-typewriter-phrase--ai">
                Applied AI/ML
              </span>
              <span className="hero-typewriter-phrase hero-typewriter-phrase--product">
                Full stack products
              </span>
              <span className="hero-typewriter-phrase hero-typewriter-phrase--design">
                UI/UX design
              </span>
            </span>
          </p>
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="hero-actions"
            initial={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.7, delay: 0.84 }}
          >
            <a className="button button-primary" data-magnetic href="#projects">
              View my work <ArrowRight size={15} aria-hidden="true" />
            </a>
            <a className="button" data-magnetic href={resumePath} download="Nimisha-Sonare-Resume.pdf">
              Download resume <Download size={14} aria-hidden="true" />
            </a>
            <a className="button" href="#contact">
              Let&apos;s connect <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </motion.div>
          <div className="hero-footnote">
            <span>Greater Noida</span>
            <span>Expected graduation 2029</span>
            <span>Software / AI / Design</span>
          </div>
        </div>

        <motion.div
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          className="hero-art"
          initial={{ opacity: 0, scale: 0.94, rotate: 1.5 }}
          transition={{ duration: 1, delay: 0.38, ease: [0.2, 0.7, 0.25, 1] }}
        >
          <div className="portrait-orbit" aria-hidden="true" />
          <div aria-hidden="true" className="hero-tech-orbit">
            {heroTechItems.map(({ label, Icon }, index) => (
              <motion.span
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`hero-tech-chip hero-tech-chip--${index + 1}`}
                initial={{ opacity: 0, y: 8, scale: 0.94 }}
                key={label}
                transition={{
                  duration: 0.55,
                  delay: 0.7 + index * 0.14,
                  ease: [0.2, 0.7, 0.25, 1],
                }}
              >
                <Icon size={13} strokeWidth={1.6} aria-hidden="true" />
                {label}
              </motion.span>
            ))}
          </div>
          <span className="orbit-label" aria-hidden="true">A mind for systems and form</span>
          <figure className="portrait-frame">
            <img
              alt="Portrait of Nimisha Sonare"
              className="hero-portrait"
              decoding="async"
              fetchPriority="high"
              height="1465"
              src={portraitPath}
              width="1095"
            />
            <figcaption className="portrait-caption">
              <span>Based in</span>
              <span>Greater Noida, India</span>
            </figcaption>
          </figure>
        </motion.div>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to about section">
        Explore the portfolio <ArrowDown size={13} aria-hidden="true" />
      </a>
    </section>
  )
}

export default HeroSection
