import { designPortfolioPlaceholder } from '../../data/portfolio'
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
						software work. The external portfolio link will be added when you
						confirm its URL.
					</p>
				</div>
				<div className="design-side">
					<div className="design-link-placeholder">
						<span className="micro-label">External portfolio URL</span>
						<code>{designPortfolioPlaceholder}</code>
					</div>
				</div>
			</div>
		</section>
	)
}

export default DesignSection
