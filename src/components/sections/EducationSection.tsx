import { GraduationCap } from 'lucide-react'
import SectionTitle from '../ui/SectionTitle'

function EducationSection() {
	return (
		<section
			className="section-shell education-section"
			id="education"
			aria-labelledby="education-title"
		>
			<div className="page-container">
				<SectionTitle
					index="02"
					label="Education"
					title="Where it starts"
					titleId="education-title"
					note="A foundation in computer science, with room to keep asking better questions."
				/>
				<ol className="education-timeline" aria-label="Education timeline">
					<li className="education-panel" data-reveal="up">
						<div className="education-mark" aria-hidden="true">
							<GraduationCap size={29} strokeWidth={1.25} />
						</div>
						<div>
							<h3 className="education-degree">Bachelor of Technology</h3>
							<p className="education-school">
								Computer Science and Engineering
							</p>
							<p className="education-place">
								Bennett University, Greater Noida
							</p>
						</div>
						<div className="education-date">Expected 2029</div>
					</li>
				</ol>
			</div>
		</section>
	)
}

export default EducationSection
