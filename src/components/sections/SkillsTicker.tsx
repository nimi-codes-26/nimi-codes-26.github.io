import { tickerSkills } from '../../data/portfolio'

function SkillsTicker({ footer = false }: { footer?: boolean }) {
  return (
    <div className={`ticker-shell${footer ? ' footer-marquee' : ''}`}>
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <ul
            aria-hidden={copy === 1 ? true : undefined}
            className="ticker-list"
            key={copy}
          >
            {tickerSkills.map((skill) => (
              <li className="ticker-item" key={`${copy}-${skill}`}>
                {skill}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}

export default SkillsTicker
