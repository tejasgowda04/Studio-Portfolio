import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface NotFoundProps {
  onGoHome: () => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ onGoHome }) => {
  return (
    <section className="hero" style={{ textAlign: 'center' }}>
      <div className="w">
        <span className="eye">404 · Page not found</span>
        <h1 style={{ marginInline: 'auto', maxWidth: '16ch' }}>
          This page doesn’t <em>exist yet.</em>
        </h1>
        <p className="lead" style={{ marginInline: 'auto' }}>
          The link you followed may be outdated or mistyped. Head back to Tejas G Studio to
          explore our work and services.
        </p>
        <div className="cta" style={{ justifyContent: 'center' }}>
          <button type="button" className="btn p" onClick={onGoHome}>
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Tejas G Studio
          </button>
        </div>
      </div>
    </section>
  );
};
