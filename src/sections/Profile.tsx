import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PERSONAL_PROFILE } from '../data/studio';
import { TechBadge } from '../components/TechBadge';
import { useReducedMotion } from '../hooks/useReducedMotion';

export const Profile: React.FC = () => {
  const reducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  return (
    <section>
      <div className="w">
        <motion.div
          className="card me"
          initial={reducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: [0.2, 0.9, 0.2, 1] }}
        >
          <div className="mh">
            <div className="ph">
              <span>{PERSONAL_PROFILE.initials}</span>
              {!imgError && (
                <img
                  src={PERSONAL_PROFILE.photoSrc}
                  alt="Tejas G — Full Stack Developer"
                  loading="lazy"
                  style={{ objectPosition: '50% 18%' }}
                  onError={() => setImgError(true)}
                />
              )}
            </div>
            <div>
              <h3>{PERSONAL_PROFILE.name}</h3>
              <small>
                {PERSONAL_PROFILE.role}
                <br />
                {PERSONAL_PROFILE.location}
              </small>
            </div>
          </div>

          <p>{PERSONAL_PROFILE.bio}</p>

          <div className="chips">
            {PERSONAL_PROFILE.skills.map((skill) => (
              <TechBadge key={skill} label={skill} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
