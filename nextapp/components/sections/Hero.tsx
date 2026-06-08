'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, MessageCircle } from 'lucide-react';
import { SITE, CONTACT, STATS } from '@/lib/constants';

/* Variantes de animação com easing premium */
const ease = [0.22, 1, 0.36, 1] as const;

const revealUp = (delay = 0) => ({
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.75, delay, ease } },
});

const revealFade = (delay = 0) => ({
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.65, delay, ease: 'easeOut' as const } },
});

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Apresentação do escritório"
      className="hero-section"
    >
      {/* ── Fundo fotográfico em camadas ─────────────────────────── */}
      <div className="hero-bg-stack" aria-hidden="true">
        <Image
          src="/fundo.jpg"
          alt=""
          fill
          priority
          quality={90}
          sizes="100vw"
          className="hero-bg-img"
        />
        {/* 1. Overlay de contraste */}
        <div className="hero-bg-overlay" />
        {/* 2. Vinheta top/bottom */}
        <div className="hero-bg-vignette" />
        {/* 3. Tint de marca */}
        <div className="hero-bg-tint" />
        {/* 4. Grade dourada */}
        <div className="hero-bg-grid" />
      </div>

      {/* ── Conteúdo principal ───────────────────────────────────── */}
      <div className="container hero-inner">
        <div className="hero-grid">

          {/* ── Coluna de texto ─────────────────────────────────── */}
          <div className="hero-col-text">

            {/* 1. Eyebrow */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={revealUp(0)}
            >
              <span className="hero-eyebrow" aria-label="Advocacia especializada desde 1998">
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse-dot shrink-0"
                  style={{ background: 'var(--color-gold)', boxShadow: '0 0 8px var(--color-gold)' }}
                  aria-hidden="true"
                />
                Advocacia Especializada · Desde {SITE.since}
              </span>
            </motion.div>

            {/* 2. Headline */}
            <motion.h1
              initial="hidden"
              animate="visible"
              variants={revealUp(0.12)}
              className="hero-title"
            >
              <span className="hero-title-line">Advocacia de</span>
              <span className="hero-title-line hero-title-gold">Excelência</span>
              <span className="hero-title-line">
                e&nbsp;<strong className="font-semibold" style={{ color: 'var(--color-text-1)' }}>Resultado.</strong>
              </span>
            </motion.h1>

            {/* 3. Divisor ornamental */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={revealFade(0.28)}
              className="hero-divider"
              aria-hidden="true"
            >
              <span className="hero-divider-bar" />
              <span className="hero-divider-dot" />
              <span
                style={{
                  height: '1px',
                  width: '1.75rem',
                  background: 'rgba(201,168,76,0.3)',
                  flexShrink: 0,
                }}
              />
            </motion.div>

            {/* 4. Proposta de valor */}
            <motion.p
              initial="hidden"
              animate="visible"
              variants={revealUp(0.32)}
              className="hero-subtitle"
            >
              Comprometimento jurídico de alto nível, estratégia personalizada
              e ética inabalável — defendendo seus direitos com precisão e
              dedicação total.
            </motion.p>

            {/* 5. CTAs */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={revealUp(0.42)}
              className="hero-cta-group"
            >
              <a
                href={CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-hero-primary"
                id="hero-whatsapp-cta"
                aria-label="Falar com advogado no WhatsApp"
              >
                <MessageCircle className="w-[18px] h-[18px]" aria-hidden="true" />
                Falar no WhatsApp
              </a>

              <a
                href="#areas"
                className="btn-hero-secondary"
                id="hero-areas-cta"
                aria-label="Ver áreas de atuação"
              >
                Nossas Áreas
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </motion.div>

            {/* 6. Prova social */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={revealUp(0.52)}
              className="hero-stats"
              aria-label="Números do escritório"
            >
              {STATS.map((stat, i) => (
                <div key={i} className="hero-stat">
                  <span className="hero-stat-value" aria-label={`${stat.value}${stat.suffix}`}>
                    {stat.value}{stat.suffix}
                  </span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Coluna direita — expõe a foto no desktop */}
          <div className="hidden lg:block" aria-hidden="true" />
        </div>
      </div>

      {/* ── Scroll indicator ─────────────────────────────────────── */}
      <div className="hero-scroll" aria-hidden="true">
        <span className="hero-scroll-label">scroll</span>
        <ChevronDown
          className="w-4 h-4 animate-scroll-bounce"
          style={{ color: 'var(--color-text-3)' }}
        />
      </div>
    </section>
  );
}
