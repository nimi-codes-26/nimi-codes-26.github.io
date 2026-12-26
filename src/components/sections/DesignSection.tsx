import { ArrowUpRight } from 'lucide-react'
import { designPortfolioUrl } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'

function DesignSection() {
	return (
		<section
			className="section-shell page-container design-section"
			id="design"
			aria-labelledby="design-section-title"
		>
			<SectionTitle
				index="07"
				label="Beyond the screen"
				title="Designed with intention"
				titleId="design-section-title"
				note="A creative practice alongside software development."
			/>
			<div className="design-panel" data-reveal="up">
				<div className="design-copy">
					<span className="micro-label">
						Visual identity / UI/UX / Creative direction
					</span>
					<h3 className="design-title">
						A different lens on <em>digital craft.</em>
					</h3>
					<p className="design-description">
						Design direction, visual identity, and UI/UX sit alongside my
						software work. Explore the work in my design portfolio.
					</p>
				</div>
				<div className="design-side">
					<a
						className="design-portfolio-link"
						href={designPortfolioUrl}
						rel="noreferrer"
						target="_blank"
					>
						<span>
							<span className="micro-label">Design portfolio</span>
							<strong>Explore the work</strong>
						</span>
						<ArrowUpRight aria-hidden="true" size={18} />
					</a>
				</div>
			</div>
		</section>
	)
}

export default DesignSection
