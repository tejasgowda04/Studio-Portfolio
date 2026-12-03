import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Download, Mail, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/studio';
import { useReducedMotion } from '../hooks/useReducedMotion';
import type { ViewMode } from '../types';

interface ContactProps {
  mode: ViewMode;
}

export const Contact: React.FC<ContactProps> = ({ mode }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);
  const [istTime, setIstTime] = useState('--:--');
  const [planeProgress, setPlaneProgress] = useState(() => (reducedMotion ? 1 : 0));

  useEffect(() => {
    setSelectedOptions([]);
  }, [mode]);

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

  const options =
    mode === 'portfolio' ? CONTACT_INFO.portfolioOptions : CONTACT_INFO.studioOptions;

  return (
    <section ref={sectionRef} className="contact on" id="contact">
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

      <div className="w contact-inner">
        <svg
          id="pl"
          viewBox="0 0 120 100"
          aria-hidden="true"
          style={{
            transform: `translate3d(${((1 - planeProgress) * -90).toFixed(1)}px, ${(
              (1 - planeProgress) *
              90
            ).toFixed(1)}px, 0)`,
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
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55 }}
        >
          <i />
          {mode === 'portfolio' ? 'Open to opportunities' : 'Open for new projects'}
        </motion.span>

        <motion.h2
          className="contact-heading"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: [0.2, 0.9, 0.2, 1] }}
        >
          Let’s Build Something <em>Exceptional.</em>
        </motion.h2>

        <motion.p
          className="csub"
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.65, delay: 0.08 }}
        >
          {mode === 'portfolio'
            ? 'Open to full-time full stack developer roles, internships, and freelance builds. Send a message or download my résumé.'
            : 'Tell me what you need. I’ll reply with a clear plan, timeline, and quote.'}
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
            Start a Conversation on WhatsApp <b aria-hidden="true">→</b>
          </a>
          <a className="cbtn g" href={emailHref}>
            Send an Email
          </a>
          <a className="cbtn g" href={CONTACT_INFO.resumeUrl} download="Tejas_CV.pdf">
            <Download size={16} aria-hidden="true" />
            Download Résumé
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
            download="Tejas_CV.pdf"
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
