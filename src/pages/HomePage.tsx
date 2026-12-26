import SiteShell from '../components/layout/SiteShell'
import AboutSection from '../components/sections/AboutSection'
import AchievementsSection from '../components/sections/AchievementsSection'
import ContactSection from '../components/sections/ContactSection'
import DesignSection from '../components/sections/DesignSection'
import EducationSection from '../components/sections/EducationSection'
import ExperienceSection from '../components/sections/ExperienceSection'
import HeroSection from '../components/sections/HeroSection'
import ProjectsSection from '../components/sections/ProjectsSection'
import SkillsSection from '../components/sections/SkillsSection'
import SkillsTicker from '../components/sections/SkillsTicker'
import SiteFooter from '../components/layout/SiteFooter'

function HomePage() {
  return (
    <SiteShell footer={<SiteFooter />}>
      <HeroSection />
      <SkillsTicker />
      <AboutSection />
      <EducationSection />
      <ExperienceSection />
      <ProjectsSection />
      <SkillsTicker />
      <SkillsSection />
      <AchievementsSection />
      <DesignSection />
      <ContactSection />
    </SiteShell>
  )
}

export default HomePage
