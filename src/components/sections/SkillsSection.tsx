import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { skillGroups } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'

function SkillsSection() {
	const [activeGroup, setActiveGroup] = useState(0)
	const group = skillGroups[activeGroup]

	return (
		<section
			className="section-shell page-container skills-section"
			id="skills"
			aria-labelledby="skills-title"
		>
			<SectionTitle
				index="05"
				label="Technical toolkit"
				title="Curiosity, in practice"
				titleId="skills-title"
				note="A grounded toolkit across programming, product building, applied AI, and design."
			/>
			<div className="skills-layout">
				<p className="skills-intro" data-reveal="left">
					I bring together programming fundamentals, practical product tools,
					data libraries, and visual design. Select a discipline to explore the
					skills listed in my resume.
				</p>
				<div data-reveal="right">
					<fieldset className="skill-filters">
						<legend className="sr-only">Skill categories</legend>
						{skillGroups.map((item, index) => (
							<button
								aria-pressed={activeGroup === index}
								className="skill-filter"
								key={item.label}
								onClick={() => setActiveGroup(index)}
								type="button"
							>
								{item.label}
							</button>
						))}
					</fieldset>
					<div aria-live="polite" className="skill-cloud">
						<AnimatePresence mode="wait" initial={false}>
							<motion.div
								animate={{ opacity: 1, y: 0 }}
								className="skill-cloud"
								exit={{ opacity: 0, y: -8 }}
								initial={{ opacity: 0, y: 8 }}
								key={group.label}
								transition={{ duration: 0.2 }}
							>
								{group.skills.map((skill) => (
									<span className="skill-pill" key={skill}>
										{skill}
									</span>
								))}
							</motion.div>
						</AnimatePresence>
					</div>
				</div>
			</div>
		</section>
	)
}

export default SkillsSection
