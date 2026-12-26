import SectionTitle from '../ui/SectionTitle'
import { experience } from '../../data/portfolio'

function ExperienceSection() {
	return (
		<section
			className="section-shell page-container"
			id="experience"
			aria-labelledby="experience-title"
		>
			<SectionTitle
				index="03"
				label="Experience"
				title="People, ideas, impact"
				titleId="experience-title"
				note="A growing path across technology, design, community, and leadership."
			/>
			<div className="timeline-wrap">
				<div className="timeline-progress" aria-hidden="true" />
				<ol className="timeline">
					{experience.map((item, index) => (
						<li
							className="timeline-item"
							data-reveal={index % 2 === 0 ? 'left' : 'right'}
							key={`${item.organization}-${item.role}`}
						>
							<span className="timeline-node" aria-hidden="true" />
							<article className="timeline-content">
								<span className="timeline-period">{item.period}</span>
								<h3 className="timeline-role">{item.role}</h3>
								<p className="timeline-org">{item.organization}</p>
								{'description' in item && item.description ? (
									<p className="timeline-description">{item.description}</p>
								) : null}
								{'distinction' in item && item.distinction ? (
									<span className="timeline-distinction">
										{item.distinction}
									</span>
								) : null}
							</article>
						</li>
					))}
				</ol>
			</div>
		</section>
	)
}

export default ExperienceSection
