import { Award } from 'lucide-react'
import { achievements, credentials } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'

function AchievementsSection() {
	return (
		<section
			className="section-shell page-container"
			id="achievements"
			aria-labelledby="achievements-title"
		>
			<SectionTitle
				index="06"
				label="Recognition"
				title="Milestones and learning"
				titleId="achievements-title"
				note="Recognition and credentials named in the supplied resume."
			/>

			<div className="achievement-list" data-reveal="up">
				{achievements.map((item, index) => (
					<article className="achievement-row" key={item.name}>
						<span className="achievement-mark" aria-hidden="true">
							{index === 0 ? (
								<Award size={24} strokeWidth={1.4} />
							) : (
								<span>02</span>
							)}
						</span>
						<div>
							<h3 className="achievement-name">{item.name}</h3>
							<p className="achievement-detail">{item.detail}</p>
						</div>
						<span className="achievement-period">{item.period}</span>
					</article>
				))}
			</div>

			<div className="credentials-heading">
				<span className="micro-label">Certifications</span>
			</div>
			<ol className="credentials-list" data-reveal="up">
				{credentials.map((credential, index) => (
					<li className="credential-item" key={credential.name}>
						<span aria-hidden="true" className="credential-index">
							{String(index + 1).padStart(2, '0')}
						</span>
						<div className="credential-copy">
							<h3 className="credential-name">{credential.name}</h3>
							<span className="credential-org">
								{credential.organization}
							</span>
						</div>
						<span className="credential-period">{credential.period}</span>
					</li>
				))}
			</ol>
		</section>
	)
}

export default AchievementsSection
