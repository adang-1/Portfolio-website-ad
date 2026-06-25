import React, { useState } from 'react';
import niceLogo from '../assets/nice-logo.png';
import verintLogo from '../assets/verint-logo.png';
import witnessLogo from '../assets/witness-logo.png';
import futureLogo from '../assets/futuresoft-logo.png';
import vcustomerLogo from '../assets/vcustomer-logo.png';
import NIITLogo from '../assets/NIIT-logo.png';

const ChevronIcon = ({ open }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{
      transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 0.3s ease',
      color: 'var(--accent)',
    }}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const Experience = () => {
  const [filter, setFilter] = useState('all');
  const [earlierOpen, setEarlierOpen] = useState(false);

  const recentExperiences = [
    {
      id: 1,
      role: "Director, Alliance APAC and GTM ASEAN",
      period: "Sep 2021 – May 2026",
      org: "Verint Systems (Software and Services) Pte. Ltd",
      location: "Singapore",
      category: "alliance",
      logo: verintLogo,
      bullets: [
        "Own $10M+ regional alliance revenue target across APAC, delivering YoY growth, expanding partner-led pipeline and accelerating enterprise deal velocity.",
        "Lead GTM Strategy for ASEAN, enabling AI-based automation and analytics across enterprise accounts.",
        "Accelerated transition towards subscription and cloud-based consumption models across regional markets.",
        "Manage and expand strategic regional and global accounts, strengthening executive relationships and long-term contract value.",
        "President’s Club Winner (FYE22) for exceeding regional sales targets across APAC & Southeast Asia by 20%"
      ],
      tags: ["Alliance Revenue", "GTM Strategy", "ASEAN", "Cloud Transformation", "AI & Automation"],
    },
    {
      id: 2,
      role: "Senior Manager, Business Development and Alliances – APAC",
      period: "May 2016 – Aug 2021",
      org: "Verint Systems (Software and Services) Pte. Ltd",
      location: "Singapore",
      category: "alliance",
      logo: verintLogo,
      bullets: [
        "Managed strategic regional accounts portfolio worth $2M+, executing land-and-expand strategy driving account growth.",
        "Enabled largest global alliance partner contributing 10% of APAC regional revenue.",
        "Closed enterprise deals averaging $0.5M to $2M across the BFSI vertical.",
        "Led regional Voice Biometrics practice across BFSI sector in APAC, including first global deployment at Top Tier 1 Bank in APAC resulting in 30% cost reduction, and immediate increase in CSAT.",
      ],
      tags: ["BFSI Enterprise", "Voice Biometrics", "Land & Expand", "Alliance Ecosystem", "Partner Revenue"],
    },
    {
      id: 3,
      role: "Client Business Manager, Strategic Accounts",
      period: "Jun 2014 – Nov 2015",
      org: "NICE Systems",
      location: "Singapore",
      category: "enterprise",
      logo: niceLogo,
      bullets: [
        "Managed key enterprise accounts worth $20M+ annual revenue across APAC region- namely DBS, CitiBank, JPMC, Deutsche Bank, Barclays and Bank of America.",
      ],
      tags: ["Strategic Accounts", "Enterprise Revenue", "APAC", "Client Management"],
    },
    {
      id: 4,
      role: "Technical Manager, Global Accounts",
      period: "Sep 2008 – Jun 2014",
      org: "NICE Systems",
      location: "Bangalore",
      category: "technical",
      logo: niceLogo,
      bullets: [
        "Promoted to Technical Manager; led enterprise software strategy and service delivery for large-scale strategic clients and key partners across APAC.",
        "Recognised as Best Performing Service Personnel (Q3 2012).",
      ],
      tags: ["Enterprise Software", "Technical Leadership", "Global Accounts", "Service Delivery"],
    },
    {
      id: 5,
      role: "Technical Team Leader",
      period: "May 2007 – Sep 2008",
      org: "NICE Systems",
      location: "Bangalore",
      category: "technical",
      logo: niceLogo,
      bullets: [
        "Led a high-performing team of Technical Consultants within the APAC Support Center delivering mission-critical troubleshooting to enterprise clients of NICE Systems and ensuring operational continuity across large-scale, multi-site enterprise ecosystems.",
      ],
      tags: ["Technical Leadership", "APAC Support", "Enterprise Clients", "Team Management"],
    },
  ];

  const earlierExperiences = [
    {
      id: 6,
      role: "Technical Team Leader",
      period: "Jun 2006 – May 2007",
      org: "Witness Software Systems Pvt. Ltd",
      location: "Bangalore",
      category: "technical",
      logo: witnessLogo,
      bullets: [
        "Appointed as first principal hire to architect Witness Systems' in-house APAC Support Centre ahead of the Verint acquisition.",
        "Led and scaled a team of Technical Specialists.",
      ],
      tags: ["APAC Support Centre", "Technical Leadership", "Pre-Acquisition Hire", "Witness Systems"],
    },
    {
      id: 7,
      role: "Technical Team Leader",
      period: "Jul 2004 – May 2006",
      org: "Nirvana Business Solutions India Pvt. Ltd",
      location: "Bangalore",
      category: "technical",
      logo: null,
      bullets: [
        "Provided technical support to clients of Witness Systems Inc. across the Asia-Pacific region.",
        "Led a team of Technical Specialists in support and troubleshooting, coordinating with client IT teams and Witness Engineering.",
        "Conducted software upgrades and managed defect reporting for the Witness product suite.",
      ],
      tags: ["Technical Support", "Nirvana Business Solutions", "APAC", "Team Leadership"],
    },
    {
      id: 8,
      role: "Technical Team Leader",
      period: "Aug 2002 – Jun 2004",
      org: "FutureSoft (India) Pvt. Ltd",
      location: "New Delhi",
      category: "technical",
      logo: futureLogo,
      bullets: [
        "Placed with Wipro-Spectramind as Team Leader, Dialer Management Group on DAVOX/CONCERTO.",
        "Managed scheduling across time zones, day-to-day dialer operations, agent performance analysis and call-list management.",
        "Supported NICE quality monitoring and recording solutions for quality analysis.",
      ],
      tags: ["Dialer Management", "Technical Support", "Quality Monitoring", "NICE Solutions"],
    },
    {
      id: 9,
      role: "Technical Specialist",
      period: "Apr 2001 – Aug 2002",
      org: "vCustomer Services India Pvt. Ltd",
      location: "New Delhi",
      category: "technical",
      logo: vcustomerLogo,
      bullets: [
        "Provided network support for clients of Bay Networks (Netgear) across networking products including hubs, switches, NICs, routers, wireless and phone-line products, and supported VPN, Web, FTP, and Telnet server setups.",
      ],
      tags: ["Network Support", "Bay Networks / Netgear", "Technical Specialist", "VPN & Server Setup"],
    },
    {
      id: 10,
      role: "Faculty & Coordinator",
      period: "Jun 2000 – Apr 2001",
      org: "NIIT",
      location: "New Delhi",
      category: "technical",
      logo: NIITLogo,
      bullets: [
        "Coordinated the First-Year GNIIT curriculum as Faculty, covering SQL Server 7.0, Java, HTML, C++, Windows NT 4.0, and Linux.",
        "Managed the institute's online testing centre and coordinated student placements.",
      ],
      tags: ["Education & Training", "Faculty", "Curriculum Delivery", "Student Placements"],
    },
  ];

  const allExperiences = [...recentExperiences, ...earlierExperiences];

  const filteredRecent = recentExperiences.filter(
    (exp) => filter === 'all' || exp.category === filter
  );
  const filteredEarlier = earlierExperiences.filter(
    (exp) => filter === 'all' || exp.category === filter
  );

  const renderCard = (exp) => (
    <div key={exp.id} className="exp-card">
      <div className="exp-card-header">
        <div className="exp-header-left">
          <div className="exp-company-logo">
            {exp.logo && (
              <img
                src={exp.logo}
                alt={`${exp.org} logo`}
                style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }}
              />
            )}
          </div>
          <div className="exp-role-info">
            <h3 className="exp-role">{exp.role}</h3>
            <div className="exp-org">
              {exp.org}&nbsp;<span>| {exp.location}</span>
            </div>
            <span className="exp-period" style={{ marginTop: '0.5rem', alignSelf: 'flex-start' }}>
              {exp.period}
            </span>
          </div>
        </div>
      </div>
      <ul className="exp-bullets">
        {exp.bullets.map((bullet, idx) => (
          <li key={idx}>{bullet}</li>
        ))}
      </ul>
      <div className="exp-tags">
        {exp.tags.map((tag, idx) => (
          <span key={idx} className="exp-tag">{tag}</span>
        ))}
      </div>
    </div>
  );

  return (
    <section id="experience">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-label">Career Timeline</div>
          <h2 className="section-title">Experience</h2>
          <div className="section-rule"></div>
        </div>

        <div className="timeline-filters reveal delay-1">
          {[
            { key: 'all', label: 'All Roles' },
            { key: 'alliance', label: 'Alliance & GTM (Verint)' },
            { key: 'enterprise', label: 'Strategic Accounts (NICE)' },
            { key: 'technical', label: 'Technical Roots' },
          ].map(({ key, label }) => (
            <button
              key={key}
              className={`filter-btn ${filter === key ? 'active' : ''}`}
              onClick={() => setFilter(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="two-col">
          <div className="exp-list reveal delay-2">
            {/* Recent roles — always visible */}
            {filteredRecent.map(renderCard)}

            {/* Earlier career — collapsible */}
            {filteredEarlier.length > 0 && (
              <>
                <button
                  onClick={() => setEarlierOpen((o) => !o)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    background: 'none',
                    border: '1px solid var(--border-em)',
                    borderRadius: '8px',
                    padding: '0.75rem 1.25rem',
                    cursor: 'pointer',
                    color: 'var(--accent)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    width: '100%',
                    justifyContent: 'space-between',
                    marginTop: '0.5rem',
                    transition: 'border-color 0.2s ease, background 0.2s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(212,163,115,0.05)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'none')}
                >
                  <span>
                    {earlierOpen
                      ? 'Hide'
                      : `Early Career (${filteredEarlier.length} roles · 2000–2007)`}
                  </span>
                  <ChevronIcon open={earlierOpen} />
                </button>

                {earlierOpen && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '0.5rem' }}>
                    {filteredEarlier.map(renderCard)}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="exp-sidebar reveal delay-3">
            <div className="exp-photo-frame" style={{ aspectRatio: 'unset', padding: '2rem' }}>
              <div style={{ textAlign: 'center', width: '100%' }}>
                <div style={{
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  color: 'var(--accent)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  marginBottom: '1rem',
                }}>
                  Key Enterprise Stats
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.8rem' }}>
                  {[
                    { value: '$2M', label: 'Max B2B Deal' },
                    { value: '10%', label: 'Alliance Share' },
                    { value: '5+', label: 'Senior Roles' },
                    { value: 'BFSI', label: 'Core Domain' },
                  ].map(({ value, label }) => (
                    <div key={label} style={{
                      background: 'rgba(250, 247, 242, 0.02)',
                      padding: '1rem 0.5rem',
                      borderRadius: '10px',
                      border: '1px solid var(--border)',
                    }}>
                      <div className="experience-stat-value">{value}</div>
                      <div style={{ fontSize: '0.6rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '0.2rem' }}>
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="edu-block">
              <h3 className="edu-label">Education</h3>
              <div className="edu-item">
                <h4 className="edu-deg">M.Sc Information Technology</h4>
                <div className="edu-sub">
                  Sikkim Manipal Institute of Technology · 2002–2004 · <em>Grade A</em>
                </div>
              </div>
              <div className="edu-item">
                <h4 className="edu-deg">Bachelor of Science</h4>
                <div className="edu-sub">
                  Delhi University · 1996–2000 · <em>First Division</em>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
