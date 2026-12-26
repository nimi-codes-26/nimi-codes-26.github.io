import { ArrowUpRight } from 'lucide-react'
import { portraitPath } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'

function AboutSection() {
	return (
		<section
			className="section-shell page-container"
			id="about"
			aria-labelledby="about-section-title"
		>
			<SectionTitle
				index="01"
				label="A little about me"
				title="Code meets curiosity"
				titleId="about-section-title"
				note="A thoughtful mix of engineering, applied intelligence, and visual craft."
			/>
			<div className="about-grid">
				<div className="about-copy" data-reveal="left">
					<p className="about-lede">
						I&apos;m <strong>Nimisha Sonare</strong>, a Computer Science and
						Engineering undergraduate at Bennett University.
					</p>
					<p className="about-body">
						My work moves across machine learning, full stack products, browser
						privacy, mobile applications, and design leadership. I enjoy
						understanding how a system works beneath the interface, then making
						the experience around it clear and considered.
					</p>
					<p className="about-body">
						From analysing student skill gaps to building an evidence aware
						invoice engine, each project gives me a different way to bring
						technical thinking and human needs together.
					</p>
					<a className="text-link" href="#experience">
						Explore my experience <ArrowUpRight size={15} aria-hidden="true" />
					</a>
				</div>
				<div className="about-aside" data-reveal="right">
					<img
						alt=""
						aria-hidden="true"
						className="about-aside-image"
						decoding="async"
						height="1465"
						loading="lazy"
						src={portraitPath}
						width="1095"
					/>
					<div className="about-aside-label">
						<span>Academic focus</span>
						<strong>Computer Science and Engineering</strong>
						<span>Bennett University · Greater Noida</span>
					</div>
				</div>
			</div>
			<section
				className="about-facts"
				aria-label="Portfolio highlights"
				data-reveal="up"
			>
				<div className="about-fact">
					<strong>Top 10</strong>
					<span>Google Student Ambassador, 2026</span>
				</div>
				<div className="about-fact">
					<strong>5+</strong>
					<span>Technical projects</span>
				</div>
				<div className="about-fact">
					<strong>Listed Below</strong>
					<span>Leadership and professional roles</span>
				</div>
			</section>
		</section>
	)
}

export default AboutSection
