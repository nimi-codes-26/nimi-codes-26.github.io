import { ArrowUpRight, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import {
	professionalEmail,
	resumePath,
	socialLinks,
} from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'

function ContactSection() {
	return (
		<section
			className="section-shell contact-section"
			id="contact"
			aria-labelledby="contact-section-title"
		>
			<div className="page-container">
				<SectionTitle
					index="08"
					label="Contact"
					title="A good next step"
					titleId="contact-section-title"
					note="For an idea, a project, or an opportunity to discuss."
				/>
				<div className="contact-grid">
					<div data-reveal="left">
						<h2 className="contact-title" id="contact-title">
							LET&apos;S <em>CONNECT.</em>
						</h2>
						<p className="contact-lede">
							Have an interesting idea, a project in mind or an opportunity to
							discuss? I&apos;d be glad to connect.
						</p>
						<a className="contact-email" href={`mailto:${professionalEmail}`}>
							<Mail aria-hidden="true" size={17} />
							{professionalEmail} <ArrowUpRight size={17} aria-hidden="true" />
						</a>
						<nav className="contact-socials" aria-label="Social links">
							{socialLinks
								.filter((link) => link.label !== 'Portfolio')
								.map((link) => {
									const Icon = link.label === 'GitHub' ? FaGithub : FaLinkedin

									return (
										<a
											className="social-link"
											href={link.href}
											key={link.label}
											rel={
												link.href.startsWith('http') ? 'noreferrer' : undefined
											}
											target={
												link.href.startsWith('http') ? '_blank' : undefined
											}
										>
											<Icon aria-hidden="true" size={15} />
											{link.label}
											<ArrowUpRight size={13} aria-hidden="true" />
										</a>
									)
								})}
							<a
								className="social-link"
								href={resumePath}
								download="Nimisha-Sonare-Resume.pdf"
							>
								Resume <ArrowUpRight size={13} aria-hidden="true" />
							</a>
						</nav>
					</div>

					<aside className="contact-email-panel" data-reveal="right">
						<span className="micro-label">Direct email</span>
						<h3 className="contact-email-panel-title">
							A good conversation starts with a note.
						</h3>
						<p className="contact-email-panel-copy">
							Use your email application to get in touch directly.
						</p>
						<a
							className="button button-primary"
							data-magnetic
							href={`mailto:${professionalEmail}`}
						>
							Email Nimisha <Mail size={15} aria-hidden="true" />
						</a>
					</aside>
				</div>
			</div>
		</section>
	)
}

export default ContactSection
