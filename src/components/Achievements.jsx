import React from 'react';

/*
  Achievement-specific icons — each visually communicates the nature
  of the recognition, rather than repeating company branding.

  Design intent: thin-stroke, minimal, on the same grid as the KPI icons
  in the Impact section. Consistent visual language throughout.
*/
const AchievementIcon = ({ type }) => {
  const shared = {
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '1.75',
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    viewBox: '0 0 24 24',
  };

  const icons = {
    trophy: (
      // President's Club — award recognition
      <svg {...shared}>
        <path d="M6 9H4a2 2 0 0 1-2-2V5h4"/>
        <path d="M18 9h2a2 2 0 0 0 2-2V5h-4"/>
        <path d="M12 17c-3.3 0-6-2.7-6-6V5h12v6c0 3.3-2.7 6-6 6z"/>
        <path d="M8 21h8"/><line x1="12" y1="17" x2="12" y2="21"/>
      </svg>
    ),
    network: (
      // Alliance ecosystem — connected nodes
      <svg {...shared}>
        <circle cx="12" cy="5" r="2.5"/>
        <circle cx="4.5" cy="19" r="2.5"/>
        <circle cx="19.5" cy="19" r="2.5"/>
        <line x1="12" y1="7.5" x2="4.5" y2="16.5"/>
        <line x1="12" y1="7.5" x2="19.5" y2="16.5"/>
        <line x1="4.5" y1="19" x2="19.5" y2="19"/>
      </svg>
    ),
    cloud: (
      // Subscription transformation — cloud modernisation
      <svg {...shared}>
        <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/>
        <polyline points="12 13 15 16 18 13"/>
        <line x1="15" y1="16" x2="15" y2="10"/>
      </svg>
    ),
    waveform: (
      // Voice Biometrics — audio / voice waveform
      <svg {...shared}>
        <line x1="12" y1="5" x2="12" y2="19"/>
        <line x1="8"  y1="8" x2="8"  y2="16"/>
        <line x1="4"  y1="11" x2="4" y2="13"/>
        <line x1="16" y1="8" x2="16" y2="16"/>
        <line x1="20" y1="11" x2="20" y2="13"/>
      </svg>
    ),
    handshake: (
      // Alliance revenue — partnership at scale
      <svg {...shared}>
        <path d="M20.42 4.58a5.4 5.4 0 0 0-7.65 0l-.77.78-.77-.78a5.4 5.4 0 0 0-7.65 0C1.46 6.7 1.33 10.28 4 13l8 8 8-8c2.67-2.72 2.54-6.3.42-8.42z"/>
      </svg>
    ),
    medal: (
      // Best Performing Service — individual excellence
      <svg {...shared}>
        <circle cx="12" cy="8" r="6"/>
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"/>
      </svg>
    ),
  };
  return icons[type] || icons.trophy;
};

const Achievements = () => {
  const achievements = [
    {
      iconType: 'trophy',
      title: "President's Club Winner",
      note: "Exceeded regional APAC and Southeast Asia sales targets by 20% — the highest individual recognition for sales performance across the global organisation.",
      date: 'FY22 · Verint Systems',
      featured: true,
    },
    {
      iconType: 'network',
      title: '$10M+ Alliance Ecosystem Built',
      note: "Designed and scaled the APAC alliance ecosystem from the ground up, contributing $10M+ in incremental pipeline and establishing the region's top-performing partner network.",
      date: '2016 - Present · Verint Systems',
    },
    {
      iconType: 'cloud',
      title: 'Subscription Transformation Lead',
      note: 'Led the ASEAN market transition from perpetual licensing to cloud and subscription models, repositioning the region for compounding long-term ARR growth.',
      date: 'ASEAN Region · Verint Systems',
    },
    {
      iconType: 'waveform',
      title: 'First Global Voice Biometrics Deployment',
      note: "Delivered the world's first global enterprise Voice Biometrics rollout, driving a 30% reduction in operational costs for a major BFSI client across APAC.",
      date: 'BFSI Vertical · APAC',
    },
    {
      iconType: 'handshake',
      title: '10% Regional Revenue via Alliance',
      note: 'Enabled the largest global alliance partner to contribute 10% of total APAC revenue — built through executive relationships and co-sell motions at scale.',
      date: 'APAC · Verint Systems',
    },
    {
      iconType: 'medal',
      title: 'Best Performing Service Personnel',
      note: 'Recognised for exceptional client delivery and satisfaction across the global enterprise account portfolio — awarded quarterly by NICE Systems APAC leadership.',
      date: 'Q3 2012 · NICE Systems',
    },
  ];

  return (
    <section id="achievements">
      <div className="section-inner">
        <div className="section-header reveal">
          <div className="section-label">Recognition</div>
          <h2 className="section-title">Executive Achievements</h2>
          <div className="section-rule"></div>
        </div>

        <div className="ach-grid">
          {achievements.map((ach, idx) => (
            <div
              key={idx}
              className={`ach-card ${ach.featured ? 'featured' : ''} reveal delay-${(idx % 3) + 1}`}
            >
              <div className="ach-marker">
                <AchievementIcon type={ach.iconType} />
              </div>
              <h3 className="ach-title">{ach.title}</h3>
              <p className="ach-note">{ach.note}</p>
              <span className="ach-date">{ach.date}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
