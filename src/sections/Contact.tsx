import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Download, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/studio';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ViewMode } from '../types';

interface ContactProps {
  mode: ViewMode;
}

const STUDIO_HEADING = [
  { text: 'Let’s', em: false },
  { text: 'build', em: false },
  { text: 'what', em: false },
  { text: 'your', em: false },
  { text: 'business', em: false },
  { text: 'is', em: false },
  { text: 'missing.', em: true },
];

const PORTFOLIO_HEADING = [
  { text: 'Looking', em: false },
  { text: 'for', em: false },
  { text: 'a', em: false },
  { text: 'developer?', em: false },
  { text: 'Let’s', em: true },
  { text: 'talk.', em: true },
];

export const Contact: React.FC<ContactProps> = ({ mode }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();
  const { isIntersecting } = useIntersectionObserver(sectionRef, { threshold: 0.12, once: true });

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [planeProgress, setPlaneProgress] = useState(0);
  const [istTime, setIstTime] = useState('--:--');

  // Reset selected chips when switching between Studio and Portfolio mode
  useEffect(() => {
    setSelectedOptions([]);
  }, [mode]);

  // Live Mandya IST time clock
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Kolkata',
    });
    const update = () => setIstTime(formatter.format(new Date()));
    update();
    const timer = window.setInterval(update, 30000);
    return () => window.clearInterval(timer);
  }, []);

  // Scroll-driven paper plane entrance
  useEffect(() => {
    if (reducedMotion) {
      setPlaneProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const p = Math.max(
        0,
        Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight * 0.9))
      );
      setPlaneProgress(p);
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [reducedMotion]);

  const toggleOption = (option: string) => {
    setSelectedOptions((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option]
    );
  };

  const { whatsappHref, emailHref } = useMemo(() => {
    const message =
      selectedOptions.length > 0
        ? `Hi Tejas, I’m interested in: ${selectedOptions.join(', ')}. Let’s talk.`
        : 'Hi Tejas, I’d like to discuss a project.';
    return {
      whatsappHref: `${CONTACT_INFO.whatsappUrl}?text=${encodeURIComponent(message)}`,
      emailHref: `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
        'Project enquiry'
      )}&body=${encodeURIComponent(message)}`,
    };
  }, [selectedOptions]);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = CONTACT_INFO.email;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        textarea.remove();
      }
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleCardMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const headingWords = mode === 'portfolio' ? PORTFOLIO_HEADING : STUDIO_HEADING;
  const options =
    mode === 'portfolio' ? CONTACT_INFO.portfolioOptions : CONTACT_INFO.studioOptions;

  const isRevealed = isIntersecting || reducedMotion;

  return (
    <section
      ref={sectionRef}
      className={`contact ${isRevealed ? 'on' : ''}`}
      id="contact"
    >
      <div className="cbg" aria-hidden="true">
        <i className="ca" />
        <i className="cb" />
      </div>

      <div className="cmq" aria-hidden="true">
        <div>
          <span>Let’s work together</span>
          <span>Let’s work together</span>
          <span>Let’s work together</span>
          <span>Let’s work together</span>
        </div>
      </div>

      <div className="w">
        <svg
          id="pl"
          viewBox="0 0 120 100"
          aria-hidden="true"
          style={{
            transform: `translate(${((1 - planeProgress) * -90).toFixed(1)}px, ${(
              (1 - planeProgress) *
              90
            ).toFixed(1)}px)`,
            opacity: Math.min(1, 0.15 + planeProgress),
          }}
        >
          <defs>
            <linearGradient id="pgl" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#D4A15B" />
              <stop offset="1" stopColor="#6E3B1C" />
            </linearGradient>
          </defs>
          <path d="M4 46L116 4 84 96 60 64z" fill="url(#pgl)" />
          <path d="M116 4L60 64 56 90 40 58z" fill="#1B1511" opacity=".25" />
        </svg>

        <motion.span
          className="av"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <i />
          {mode === 'portfolio' ? 'Open to opportunities' : 'Open for new projects'}
        </motion.span>

        <h2
          aria-label={
            mode === 'portfolio'
              ? 'Looking for a developer? Let’s talk.'
              : 'Let’s build what your business is missing.'
          }
        >
          {headingWords.map((word, idx) => {
            const inner = (
              <span className="wm" key={`${word.text}-${idx}`}>
                <motion.span
                  initial={reducedMotion ? false : { y: '112%' }}
                  whileInView={{ y: '0%' }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.85,
                    delay: idx * 0.06,
                    ease: [0.2, 0.9, 0.2, 1],
                  }}
                >
                  {word.text}
                </motion.span>
              </span>
            );
            return (
              <React.Fragment key={`${word.text}-${idx}`}>
                {word.em ? <em>{inner}</em> : inner}{' '}
              </React.Fragment>
            );
          })}
        </h2>

        <motion.p
          className="csub"
          initial={reducedMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1 }}
        >
          {mode === 'portfolio'
            ? 'Open to full stack developer roles and freelance work. Send a message or grab my résumé.'
            : 'Tell me what you need. I’ll reply with a clear plan and a quote.'}
        </motion.p>

        <div className="cf">
          <p className="cl">
            {mode === 'portfolio' ? 'I’m reaching out about' : 'I need'}
          </p>
          <div className="chp">
            {options.map((option) => {
              const pressed = selectedOptions.includes(option);
              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggleOption(option)}
                >
                  {option}
                </button>
              );
            })}
          </div>
        </div>

        <div className="crow">
          <a
            className="cbtn"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            Start on WhatsApp <b aria-hidden="true">→</b>
          </a>
          <a className="cbtn g" href={emailHref}>
            Send an email
          </a>
        </div>

        <div className="cc">
          <a href={`mailto:${CONTACT_INFO.email}`} onPointerMove={handleCardMove}>
            <Mail size={22} strokeWidth={1.6} aria-hidden="true" />
            <small>Email</small>
            <b>{CONTACT_INFO.email}</b>
          </a>

          <a
            href={CONTACT_INFO.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onPointerMove={handleCardMove}
          >
            <MessageCircle size={22} strokeWidth={1.6} aria-hidden="true" />
            <small>WhatsApp</small>
            <b>{CONTACT_INFO.whatsappDisplay}</b>
          </a>

          <a
            href={CONTACT_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            onPointerMove={handleCardMove}
          >
            <Code2 size={22} strokeWidth={1.6} aria-hidden="true" />
            <small>GitHub</small>
            <b>{CONTACT_INFO.githubHandle}</b>
          </a>

          <a
            href={CONTACT_INFO.resumeUrl}
            download
            onPointerMove={handleCardMove}
          >
            <Download size={22} strokeWidth={1.6} aria-hidden="true" />
            <small>Résumé</small>
            <b>Download PDF</b>
          </a>
        </div>

        <div className="cmt">
          <span>
            <i className="dot" aria-hidden="true" />
            {CONTACT_INFO.location} · <b>{istTime}</b> IST
          </span>
          <button className="cp" type="button" onClick={handleCopyEmail}>
            {copied ? 'Copied ✓' : 'Copy email'}
          </button>
        </div>
      </div>
    </section>
  );
};
