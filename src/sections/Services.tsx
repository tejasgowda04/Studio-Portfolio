import React, { useState } from 'react';
import { SERVICES } from '../data/services';
import { SectionHeading } from '../components/SectionHeading';

export const Services: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="services">
      <div className="w">
        <SectionHeading
          eyebrow="What we do"
          titlePrefix="Design and development,"
          titleEmphasis="under one roof"
          subtitle="Everything a business needs to go online properly."
        />

        <div className="acc">
          {SERVICES.map((service, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={service.number} className={`ar ${isOpen ? 'open' : ''}`}>
                <button
                  className="ah"
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggle(idx)}
                >
                  <small>{service.number}</small>
                  <h3>{service.title}</h3>
                  <i aria-hidden="true" />
                </button>
                <div className="ab">
                  <div>
                    <p>{service.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
