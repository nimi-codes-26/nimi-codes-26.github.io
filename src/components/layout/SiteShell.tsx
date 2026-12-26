import { useEffect, useState, type ReactNode } from 'react'
import {
	AnimatePresence,
	motion,
	MotionConfig,
	useScroll,
	useSpring,
} from 'framer-motion'
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from 'lucide-react'
import { navigationLinks, resumePath } from '../../data/portfolio'
import CosmicCanvas from './CosmicCanvas'
import CustomCursor from './CustomCursor'

type SiteShellProps = {
	children: ReactNode
	footer?: ReactNode
}

type Theme = 'dark' | 'light'

function getInitialTheme(): Theme {
	const storedTheme = window.localStorage.getItem('portfolio-theme')
	return storedTheme === 'light' ? 'light' : 'dark'
}

function SiteShell({ children, footer }: SiteShellProps) {
	const [theme, setTheme] = useState<Theme>(getInitialTheme)
	const [activeSection, setActiveSection] = useState('home')
	const [menuOpen, setMenuOpen] = useState(false)
	const { scrollYProgress } = useScroll()
	const progressScale = useSpring(scrollYProgress, {
		stiffness: 120,
		damping: 28,
		restDelta: 0.001,
	})

	useEffect(() => {
		document.documentElement.dataset.theme = theme
		document
			.querySelector('meta[name="theme-color"]')
			?.setAttribute('content', theme === 'dark' ? '#08090d' : '#f3f1ec')
		window.localStorage.setItem('portfolio-theme', theme)
	}, [theme])

	useEffect(() => {
		const sections = navigationLinks
			.map(({ href }) => document.querySelector<HTMLElement>(href))
			.filter((section): section is HTMLElement => section !== null)
		if (!sections.length) return

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort(
						(first, second) =>
							second.intersectionRatio - first.intersectionRatio,
					)[0]
				if (visible) setActiveSection(visible.target.id)
			},
			{ rootMargin: '-34% 0px -52% 0px', threshold: [0, 0.1, 0.3, 0.6] },
		)

		sections.forEach((section) => {
			observer.observe(section)
		})
		return () => observer.disconnect()
	}, [])

	useEffect(() => {
		let active = true
		let cleanup = () => {}

		const initializeScrollEffects = async () => {
			const { gsap, ScrollTrigger } = await import('../../lib/gsap')
			if (!active) return

			const media = gsap.matchMedia()
			media.add('(prefers-reduced-motion: no-preference)', () => {
				const magnetCleanups: Array<() => void> = []
				const context = gsap.context(() => {
					gsap.utils
						.toArray<HTMLElement>('[data-reveal]')
						.forEach((element) => {
							const direction = element.dataset.reveal
							const offset =
								direction === 'left' ? -32 : direction === 'right' ? 32 : 0
							gsap.fromTo(
								element,
								{ opacity: 0, y: direction === 'up' ? 28 : 0, x: offset },
								{
									opacity: 1,
									y: 0,
									x: 0,
									duration: 0.78,
									ease: 'power2.out',
									scrollTrigger: {
										trigger: element,
										start: 'top 88%',
										once: true,
									},
								},
							)
						})
					gsap.to('.portrait-frame', {
						y: 24,
						ease: 'none',
						scrollTrigger: {
							trigger: '#home',
							start: 'top top',
							end: 'bottom top',
							scrub: 0.8,
						},
					})
					gsap.fromTo(
						'.timeline-progress',
						{ scaleY: 0 },
						{
							scaleY: 1,
							ease: 'none',
							scrollTrigger: {
								trigger: '.timeline-wrap',
								start: 'top 70%',
								end: 'bottom 72%',
								scrub: 0.6,
							},
						},
					)
					gsap.utils
						.toArray<HTMLElement>('[data-magnetic]')
						.forEach((element) => {
							const onPointerMove = (event: PointerEvent) => {
								const bounds = element.getBoundingClientRect()
								const x = event.clientX - bounds.left - bounds.width / 2
								const y = event.clientY - bounds.top - bounds.height / 2
								gsap.to(element, {
									x: x * 0.12,
									y: y * 0.16,
									duration: 0.35,
									ease: 'power3.out',
								})
							}
							const onPointerLeave = () => {
								gsap.to(element, {
									x: 0,
									y: 0,
									duration: 0.45,
									ease: 'elastic.out(1, 0.45)',
								})
							}
							element.addEventListener('pointermove', onPointerMove)
							element.addEventListener('pointerleave', onPointerLeave)
							magnetCleanups.push(() => {
								element.removeEventListener('pointermove', onPointerMove)
								element.removeEventListener('pointerleave', onPointerLeave)
							})
						})
				})
				return () => {
					for (const removeListeners of magnetCleanups) removeListeners()
					context.revert()
				}
			})
			ScrollTrigger.refresh()
			cleanup = () => media.revert()
		}

		void initializeScrollEffects().catch((error: unknown) => {
			console.error('Unable to initialize scroll animations.', error)
		})

		return () => {
			active = false
			cleanup()
		}
	}, [])

	useEffect(() => {
		if (!menuOpen) return
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') setMenuOpen(false)
		}
		window.addEventListener('keydown', onKeyDown)
		return () => window.removeEventListener('keydown', onKeyDown)
	}, [menuOpen])

	const renderNavigation = (mobile = false) => (
		<>
			{navigationLinks.map(({ label, href }) => (
				<a
					aria-current={
						activeSection === href.slice(1) ? 'location' : undefined
					}
					className="nav-link"
					href={href}
					key={href}
					onClick={() => mobile && setMenuOpen(false)}
				>
					{label}
				</a>
			))}
		</>
	)

	return (
		<MotionConfig reducedMotion="user">
			<div className="site-shell">
				<div className="screen-boundary" aria-hidden="true" />
				<CosmicCanvas />
				<CustomCursor />
				<motion.div
					className="scroll-progress"
					style={{ scaleX: progressScale }}
					aria-hidden="true"
				/>
				<a className="skip-link" href="#main-content">
					Skip to content
				</a>

				<header className="site-header">
					<div className="header-inner">
						<a
							className="nav-brand"
							href="#home"
							aria-label="Nimisha Sonare, home"
						>
							<span className="brand-mark" aria-hidden="true">
								N
							</span>
							<span className="brand-name">NIMISHA SONARE</span>
						</a>

						<nav
							className="nav-links desktop-navigation"
							aria-label="Main navigation"
						>
							{renderNavigation()}
						</nav>

						<div className="header-actions">
							<button
								aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
								aria-pressed={theme === 'light'}
								className="theme-toggle"
								onClick={() =>
									setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
								}
								type="button"
							>
								{theme === 'dark' ? (
									<Sun size={17} strokeWidth={1.6} />
								) : (
									<Moon size={17} strokeWidth={1.6} />
								)}
							</button>
							<a
								className="button button-primary header-resume"
								href={resumePath}
								download="Nimisha-Sonare-Resume.pdf"
							>
								Resume <Download size={14} aria-hidden="true" />
							</a>
							<button
								aria-controls={menuOpen ? 'mobile-navigation' : undefined}
								aria-expanded={menuOpen}
								aria-label={
									menuOpen ? 'Close navigation menu' : 'Open navigation menu'
								}
								className="menu-toggle"
								onClick={() => setMenuOpen((open) => !open)}
								type="button"
							>
								{menuOpen ? <X size={18} /> : <Menu size={18} />}
							</button>
						</div>
					</div>
					<AnimatePresence>
						{menuOpen ? (
							<motion.nav
								animate={{ opacity: 1, y: 0 }}
								className="mobile-navigation"
								exit={{ opacity: 0, y: -8 }}
								id="mobile-navigation"
								initial={{ opacity: 0, y: -8 }}
								aria-label="Mobile navigation"
							>
								{renderNavigation(true)}
								<a
									className="nav-link"
									href={resumePath}
									download="Nimisha-Sonare-Resume.pdf"
									onClick={() => setMenuOpen(false)}
								>
									Download resume <ArrowUpRight size={14} aria-hidden="true" />
								</a>
							</motion.nav>
						) : null}
					</AnimatePresence>
				</header>

				<main className="main-content" id="main-content">
					{children}
				</main>
				{footer}
			</div>
		</MotionConfig>
	)
}

export default SiteShell
