import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { projects, type Project } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'

function ProjectArtwork({ project }: { project: Project }) {
	return (
		<div
			aria-label={`Abstract system diagram for ${project.name}. It is not a product screenshot.`}
			className="project-artwork"
			data-accent={project.accent}
			role="img"
		>
			<div className="project-artwork-label">
				Resume based visual
				<span>Not a product screenshot</span>
			</div>
			<div className="project-visual-core" aria-hidden="true">
				{project.visualNodes.map((node, index) => (
					<div className="visual-node" key={node}>
						{node}
						{index < project.visualNodes.length - 1 ? (
							<span className="visual-connector" />
						) : null}
					</div>
				))}
			</div>
		</div>
	)
}

function ProjectsSection() {
	const [activeIndex, setActiveIndex] = useState(0)
	const activeProject = projects[activeIndex]

	const goToProject = (direction: -1 | 1) => {
		setActiveIndex((index) =>
			Math.max(0, Math.min(projects.length - 1, index + direction)),
		)
	}

	return (
		<section
			className="section-shell projects-section"
			id="projects"
			aria-labelledby="projects-title"
		>
			<div className="page-container">
				<SectionTitle
					index="04"
					label="Selected projects"
					title="Ideas made tangible"
					titleId="projects-title"
					note="Five distinct systems, each shaped around a different problem and technical point of view."
				/>
				<div className="project-toolbar">
					<span className="project-index" aria-live="polite">
						PROJECT {activeProject.number} /{' '}
						{String(projects.length).padStart(2, '0')}
					</span>
					<nav className="project-controls" aria-label="Project navigation">
						<button
							aria-label="Previous project"
							className="icon-button"
							disabled={activeIndex === 0}
							onClick={() => goToProject(-1)}
							type="button"
						>
							<ArrowLeft size={17} aria-hidden="true" />
						</button>
						<button
							aria-label="Next project"
							className="icon-button"
							disabled={activeIndex === projects.length - 1}
							onClick={() => goToProject(1)}
							type="button"
						>
							<ArrowRight size={17} aria-hidden="true" />
						</button>
					</nav>
				</div>

				<div className="project-stage">
					<AnimatePresence mode="wait" initial={false}>
						<motion.article
							animate={{ opacity: 1, x: 0, rotateY: 0 }}
							aria-labelledby={`project-name-${activeProject.number}`}
							className="project-panel"
							data-accent={activeProject.accent}
							exit={{ opacity: 0, x: -24, rotateY: -1.5 }}
							initial={{ opacity: 0, x: 24, rotateY: 1.5 }}
							key={activeProject.name}
							transition={{ duration: 0.36, ease: [0.2, 0.7, 0.25, 1] }}
						>
							<ProjectArtwork project={activeProject} />
							<div className="project-copy">
								<span className="project-category">
									{activeProject.category}
								</span>
								<h3
									className="project-name"
									id={`project-name-${activeProject.number}`}
								>
									{activeProject.name}
								</h3>
								<p className="project-title">{activeProject.title}</p>
								<p className="project-period">{activeProject.period}</p>
								<ul
									className="project-stack"
									aria-label="Technologies and methods"
								>
									{activeProject.technologies.map((technology) => (
										<li className="tech-chip" key={technology}>
											{technology}
										</li>
									))}
								</ul>
								<details className="project-details">
									<summary>Read the technical story</summary>
									<p className="project-description">
										{activeProject.description}
									</p>
								</details>
								<p className="project-no-link">
									Presented as a case study. Individual repository and demo
									links are intentionally omitted.
								</p>
							</div>
						</motion.article>
					</AnimatePresence>
				</div>

				<fieldset className="project-pagination">
					<legend className="sr-only">Choose a project</legend>
					{projects.map((project, index) => (
						<button
							aria-label={`Show ${project.name}`}
							aria-pressed={activeIndex === index}
							className="project-dot"
							key={project.name}
							onClick={() => setActiveIndex(index)}
							type="button"
						>
							{project.number}
						</button>
					))}
				</fieldset>
			</div>
		</section>
	)
}

export default ProjectsSection
