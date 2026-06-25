import React from 'react';
import { EmailLogo, PhoneLogo, LinkedInLogo, LocationLogo } from './BrandLogos';

const Contact = () => {
  const contactDetails = [
    {
      id: 'email',
      label: 'Email',
      val: 'adityadang@gmail.com',
      href: 'mailto:adityadang@gmail.com',
      icon: <EmailLogo />,
    },
    {
      id: 'phone',
      label: 'Phone',
      val: '+65 9660 7805',
      href: 'tel:+6596607805',
      icon: <PhoneLogo />,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      val: 'linkedin.com/in/aditya-dang',
      href: 'https://www.linkedin.com/in/aditya-dang',
      target: '_blank',
      rel: 'noopener noreferrer',
      icon: <LinkedInLogo />,
    },
    {
      id: 'location',
      label: 'Location',
      val: 'Singapore',
      icon: <LocationLogo />,
    },
  ];

  return (
    <section id="contact" className="alt-bg">
      <div className="section-inner">

        {/* HEADER */}
        <div className="section-header reveal">
          <div className="section-label">Let's Connect</div>
          <h2 className="section-title">Get in Touch</h2>
          <div className="section-rule"></div>
        </div>

        <div className="contact-single">

          {/* LEFT SIDE */}
          <div className="reveal delay-1">

            <p className="contact-blurb">
              With <strong>25+ years</strong> driving revenue across APAC, I'm open to
              senior leadership conversations in enterprise sales, alliances, and GTM-
              particularly within technology and SaaS businesses scaling across the region.
              Let's talk.
            </p>

            {/* CONTACT ITEMS */}
            <div className="contact-links">
              {contactDetails.map((detail) => {
                const Tag = detail.href ? 'a' : 'div';

                const props = detail.href
                  ? {
                      href: detail.href,
                      target: detail.target,
                      rel: detail.rel,
                      className: 'contact-item',
                    }
                  : {
                      className: 'contact-item',
                      style: { cursor: 'default' },
                    };

                return (
                  <Tag key={detail.id} {...props}>
                    <div className="ci-icon">{detail.icon}</div>
                    <div className="ci-info">
                      <div className="ci-label">{detail.label}</div>
                      <div className="ci-val">{detail.val}</div>
                    </div>
                  </Tag>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
