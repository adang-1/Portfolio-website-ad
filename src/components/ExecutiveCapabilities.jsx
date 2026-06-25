import React from "react";

const ExecutiveCapabilities = () => {

  const coreCapabilities = [
    "APAC Revenue Ownership ($10M+ Quota)",
    "Enterprise SaaS & ARR Growth Strategy",
    "GTM & Market Expansion (6 Sub-Regions)",
    "Strategic Alliance (~10% Regional Revenue)",
    "Global Accounts ($0.5M–$2M Deal Size)",
    "C-Level Engagement & Deal Structuring",
  ];

  const extendedCapabilities = [
    "Channel Partner Management",
    "Partner Ecosystem Development",
    "Revenue Operations",
    "Go-To-Market (GTM) Execution",
    "Annual Recurring Revenue (ARR)",
    "Land and Expand",
    "Pipeline Generation",
    "Deal Structuring",
    "Contract Negotiation",
    "Customer Experience (CX) Technology",
    "Workforce Engagement Management (WEM)",
    "Contact Centre Solutions",
    "Voice Biometrics",
    "AI Automation",
    "Cloud Transformation",
    "SaaS Commercialisation",
    "BFSI Sector Sales",
    "Executive Stakeholder Management",
    "Forecast Accuracy",
    "Sales Enablement",
  ];

  return (
    <section id="capabilities" className="alt-bg">

      <div className="section-inner">

        <div className="section-header reveal">
          <div className="section-label">
            Executive Profile
          </div>

          <h2 className="section-title">
            Executive Capabilities
          </h2>

          <div className="section-rule"></div>
        </div>

        <div className="exec-cap-card reveal delay-1">

          <div className="contact-caps-label">
            Commercial Capability Framework
          </div>

          <div className="caps-section">

            <div className="caps-sub-label">
              Core Leadership Scope
            </div>

            <div className="contact-caps-grid core">

              {coreCapabilities.map((cap, i) => (
                <div key={i} className="contact-cap-item core-item">

                  <span className="contact-cap-bar"></span>

                  {cap}

                </div>
              ))}

            </div>

          </div>

          <div className="caps-divider"></div>

          <div className="caps-section">

            <div className="caps-sub-label">
              Extended Expertise
            </div>

            <div className="contact-caps-grid extended">

              {extendedCapabilities.map((cap, i) => (
                <div key={i} className="contact-cap-item extended-item">
                  {cap}
                </div>
              ))}

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ExecutiveCapabilities;