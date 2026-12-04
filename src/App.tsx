import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Terminal,
} from 'lucide-react';
import {
  ADVANCEMENTS,
  PLAYER_INFO,
  PROJECTS,
  SKILL_GROUPS,
  type ProjectItem,
} from './data/profileData';
import {
  AdvancementPixelIcon,
  PixelCreeperBadge,
  PixelDiamond,
} from './components/MinecraftIcons';
import { PistonChamber } from './components/PistonChamber';

type DomainFilter = 'All' | ProjectItem['domain'];

const FILTERS: DomainFilter[] = [
  'All',
  'AI & ML',
  'Quantum Computing',
  '3D Graphics',
  'Full-Stack & Vision',
];

export function App() {
  const [filter, setFilter] = useState<DomainFilter>('All');
  const [copied, setCopied] = useState(false);
  const [ghStats, setGhStats] = useState({
    repos: 18,
    followers: 4,
    stars: 1,
    since: '2025',
  });

  useEffect(() => {
    fetch('https://api.github.com/users/hARSh2018-arch')
      .then((res) => (res.ok ? res.json() : null))
      .then((user) => {
        if (!user) return;
        setGhStats((prev) => ({
          ...prev,
          repos: user.public_repos ?? prev.repos,
          followers: user.followers ?? prev.followers,
          since: user.created_at ? String(user.created_at).slice(0, 4) : prev.since,
        }));
      })
      .catch(() => {});

    fetch('https://api.github.com/users/hARSh2018-arch/repos?per_page=100')
      .then((res) => (res.ok ? res.json() : null))
      .then((repos) => {
        if (!Array.isArray(repos)) return;
        const stars = repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);
        setGhStats((prev) => ({ ...prev, stars }));
      })
      .catch(() => {});
  }, []);

  const visibleProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((p) => p.domain === filter);

  const copyEmail = () => {
    navigator.clipboard?.writeText(PLAYER_INFO.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <>
      <header className="hud-nav">
        <div className="hud-nav-inner">
          <a href="#top" className="brand-pill">
            <PixelCreeperBadge />
            <span>hARSh2018-arch</span>
          </a>
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#profile">01 Profile</a>
            <a href="#builds">02 Builds</a>
            <a href="#skills">03 Skills</a>
            <a href="#advancements">04 Honors</a>
            <a href="#uplink">05 Connect</a>
          </nav>
        </div>
      </header>

      <main id="top" className="page-wrap">
        {/* Hero Banner */}
        <section className="hero-card" aria-label="Hero">
          <div className="hero-grid-bg" />
          <div className="hero-left">
            <div className="status-chip">
              <PixelCreeperBadge />
              PLAYER // <strong>{PLAYER_INFO.handle}</strong> · ONLINE
            </div>

            <h1 className="hero-title">HARSH SINGH TOMAR</h1>

            <div className="hero-domains">
              AI &amp; Machine Learning<span>·</span>Quantum Computing<span>·</span>
              3D Spatial Graphics<span>·</span>Quant &amp; Cybersecurity
            </div>

            <div className="hero-badges">
              <span className="meta-pill" style={{ color: '#38BDF8', borderColor: '#1E3A5F' }}>
                SRM IST · B.Tech CSE &apos;29
              </span>
              <span className="meta-pill" style={{ color: '#A5B4FC', borderColor: '#312E81' }}>
                CGPA {PLAYER_INFO.cgpa}
              </span>
              <span className="meta-pill" style={{ color: '#4ADE80', borderColor: '#14532D' }}>
                LVL 29 · BUILDER
              </span>
            </div>

            <div className="xp-wrap">
              <div className="xp-label">
                <span>XP PROGRESS · ACADEMIC &amp; SYSTEMS</span>
                <span>96.7%</span>
              </div>
              <div className="xp-bar">
                <div className="xp-fill" />
              </div>
            </div>

            <div className="hero-actions">
              <a href="#builds" className="btn-primary">
                <Terminal size={16} /> Explore Builds
              </a>
              <a
                href={PLAYER_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href={PLAYER_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="orbital-hud">
              <div className="orbital-ring outer" />
              <div className="orbital-ring inner" />
              <div className="diamond-float">
                <PixelDiamond size={64} />
              </div>
            </div>
            <div className="scroll-hint">
              Scroll down — piston doors open automatically per chamber
            </div>
          </div>
        </section>

        {/* 01 // Player Profile */}
        <PistonChamber
          id="profile"
          title="01 // PLAYER PROFILE"
          subtitle="Core identity, academic standing, and live GitHub telemetry."
          primaryColor="#00F0FF"
          secondaryColor="#22C55E"
        >
          <div className="profile-grid">
            <div className="hud-panel">
              <div className="yaml-list">
                <div className="yaml-row">
                  <span className="yaml-key">guild:</span>
                  <span className="yaml-val">{PLAYER_INFO.guild}</span>
                </div>
                <div className="yaml-row">
                  <span className="yaml-key">program:</span>
                  <span className="yaml-val">{PLAYER_INFO.program} · CGPA {PLAYER_INFO.cgpa} (Top 1%)</span>
                </div>
                <div className="yaml-row">
                  <span className="yaml-key">school:</span>
                  <span className="yaml-val">{PLAYER_INFO.school}</span>
                </div>
                <div className="yaml-row">
                  <span className="yaml-key">location:</span>
                  <span className="yaml-val">{PLAYER_INFO.location}</span>
                </div>
                <div className="yaml-row">
                  <span className="yaml-key">core_domains:</span>
                  <span className="yaml-val">{PLAYER_INFO.domains.join(' · ')}</span>
                </div>
              </div>
            </div>

            <div className="hud-panel">
              <div className="stats-cards">
                <div className="stat-box">
                  <div className="stat-label">PUBLIC REPOS</div>
                  <div className="stat-value" style={{ color: '#F8FAFC' }}>
                    {ghStats.repos}
                  </div>
                </div>
                <div className="stat-box">
                  <div className="stat-label">STARS EARNED</div>
                  <div className="stat-value" style={{ color: '#00F0FF' }}>
                    {ghStats.stars}
                  </div>
                </div>
                <div className="stat-box">
                  <div className="stat-label">FOLLOWERS</div>
                  <div className="stat-value" style={{ color: '#A5B4FC' }}>
                    {ghStats.followers}
                  </div>
                </div>
                <div className="stat-box">
                  <div className="stat-label">ACTIVE SINCE</div>
                  <div className="stat-value" style={{ color: '#4ADE80' }}>
                    {ghStats.since}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </PistonChamber>

        {/* 02 // Flagship Builds */}
        <PistonChamber
          id="builds"
          title="02 // FLAGSHIP BUILDS"
          subtitle="Filter by domain or scroll through engineering builds across AI/ML, Quantum Computing, 3D Graphics, and Full-Stack."
          primaryColor="#38BDF8"
          secondaryColor="#00F0FF"
        >
          <div className="filter-row" role="tablist" aria-label="Filter projects by domain">
            {FILTERS.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-btn ${filter === item ? 'active' : ''}`}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <article
                key={project.id}
                className="project-card"
                style={{ borderLeft: `4px solid ${project.accent}` }}
              >
                <div>
                  <div className="project-top">
                    <h3 className="project-title">{project.title}</h3>
                    <span className="project-badge" style={{ color: project.accent }}>
                      {project.badge}
                    </span>
                  </div>
                  <p className="project-desc" style={{ marginTop: 10 }}>
                    {project.description}
                  </p>
                  <ul className="project-points" style={{ marginTop: 10 }}>
                    {project.highlights.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="tag-row" style={{ marginBottom: 12 }}>
                    {project.stack.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="card-actions">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mini-btn"
                      >
                        <Github size={14} /> View Repo
                      </a>
                    )}
                    {project.blueprintUrl && (
                      <a
                        href={project.blueprintUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mini-btn"
                      >
                        <Github size={14} /> SIH Blueprint
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mini-btn live"
                      >
                        <ExternalLink size={14} /> Live Demo
                      </a>
                    )}
                    <span
                      className="tech-tag"
                      style={{ marginLeft: 'auto', color: project.accent }}
                    >
                      ● {project.status}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </PistonChamber>

        {/* 03 // Inventory & Skill Tree */}
        <PistonChamber
          id="skills"
          title="03 // INVENTORY & SKILL TREE"
          subtitle="Core engineering disciplines and enchanted technical inventory."
          primaryColor="#818CF8"
          secondaryColor="#00F0FF"
        >
          <div className="skills-grid">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="skill-card">
                <div className="skill-head">
                  <h3 style={{ color: group.color }}>{group.category}</h3>
                  <span className="enchant-pill">{group.enchant}</span>
                </div>
                <div className="slot-grid">
                  {group.items.map((item) => (
                    <div key={item.name} className="inventory-slot">
                      <strong>{item.name}</strong>
                      <span>{item.role}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </PistonChamber>

        {/* 04 // Advancements */}
        <PistonChamber
          id="advancements"
          title="04 // ADVANCEMENTS"
          subtitle="Verified academic honors, competitions, and milestones."
          primaryColor="#FACC15"
          secondaryColor="#22C55E"
        >
          <div className="adv-grid">
            {ADVANCEMENTS.map((adv) => (
              <div
                key={adv.id}
                className="adv-card"
                style={{ borderColor: `${adv.color}55` }}
              >
                <div className="adv-icon" style={{ borderColor: adv.color }}>
                  <AdvancementPixelIcon icon={adv.icon} />
                </div>
                <div>
                  <div className="adv-tag" style={{ color: adv.color }}>
                    {adv.tag}
                  </div>
                  <h3 className="adv-title">{adv.title}</h3>
                  <p className="adv-detail">{adv.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </PistonChamber>

        {/* 05 // Uplink & Connect */}
        <PistonChamber
          id="uplink"
          title="05 // UPLINK & CONNECT"
          subtitle="Open to research internships, hackathons, and systems collaborations."
          primaryColor="#22C55E"
          secondaryColor="#00F0FF"
        >
          <div className="hud-panel">
            <div className="uplink-row">
              <a
                href={PLAYER_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <Linkedin size={16} /> LinkedIn
              </a>
              <a href={`mailto:${PLAYER_INFO.email}`} className="btn-ghost">
                <Mail size={16} /> {PLAYER_INFO.email}
              </a>
              <button type="button" onClick={copyEmail} className="btn-ghost">
                {copied ? <Check size={16} color="#4ADE80" /> : <Copy size={16} />}
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
              <a
                href={PLAYER_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <Github size={16} /> GitHub
              </a>
              <a
                href={PLAYER_INFO.leetcode}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <ExternalLink size={16} /> LeetCode
              </a>
              <a
                href={PLAYER_INFO.hackerrank}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost"
              >
                <ExternalLink size={16} /> HackerRank
              </a>
            </div>
          </div>
        </PistonChamber>

        <footer className="site-footer">
          AI &amp; ML · QUANTUM COMPUTING · 3D GRAPHICS · QUANT &amp; SECURITY — HARSH SINGH TOMAR
        </footer>
      </main>
    </>
  );
}

export default App;
