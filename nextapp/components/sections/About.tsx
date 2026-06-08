'use client';

import { motion } from 'framer-motion';
import { Award, Eye, Target, Shield, ArrowRight } from 'lucide-react';
import { SITE } from '@/lib/constants';
import { fadeUpStagger, EASE_OUT } from '@/lib/motion';

const VALUES = [
  { icon: Eye, title: 'Transparência', desc: 'Comunicação clara e direta em cada etapa do processo.' },
  { icon: Target, title: 'Estratégia', desc: 'Abordagem personalizada e orientada ao resultado.' },
  { icon: Shield, title: 'Integridade', desc: 'Ética profissional como pilar inegociável de nossa atuação.' },
];

export function About() {
  return (
    <section
      id="sobre"
      aria-labelledby="about-title"
      className="section-py"
      style={{ background: 'var(--color-bg)' }}
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Visual panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
            className="relative"
          >
            {/* Main frame */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{
                background: 'var(--color-surface)',
                border: '1px solid rgba(201,168,76,0.1)',
                aspectRatio: '4/5',
                maxWidth: '420px',
              }}
            >
              {/* Abstract legal graphic inside */}
              <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
                <svg viewBox="0 0 300 300" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-56 h-56 opacity-40">
                  <circle cx="150" cy="150" r="120" stroke="rgba(201,168,76,0.15)" strokeWidth="1" strokeDasharray="8 6" />
                  <circle cx="150" cy="150" r="80" stroke="rgba(201,168,76,0.08)" strokeWidth="1" />
                  <line x1="150" y1="60" x2="150" y2="240" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" strokeLinecap="round" />
                  <line x1="80" y1="110" x2="220" y2="110" stroke="rgba(201,168,76,0.5)" strokeWidth="1.5" strokeLinecap="round" />
                  <circle cx="150" cy="60" r="5" fill="rgba(201,168,76,0.8)" />
                  <ellipse cx="80" cy="115" rx="25" ry="8" fill="rgba(201,168,76,0.08)" stroke="rgba(201,168,76,0.4)" strokeWidth="1.2" />
                  <ellipse cx="220" cy="118" rx="25" ry="8" fill="rgba(201,168,76,0.08)" stroke="rgba(201,168,76,0.4)" strokeWidth="1.2" />
                  <rect x="135" y="238" width="30" height="5" rx="2.5" fill="rgba(201,168,76,0.5)" />
                  <text x="150" y="158" textAnchor="middle" fontFamily="Georgia,serif" fontSize="24" fontWeight="700" fill="rgba(201,168,76,0.08)" letterSpacing="3">MF</text>
                </svg>
              </div>

              {/* Year badge */}
              <div
                className="absolute bottom-6 left-6 flex flex-col items-center justify-center w-24 h-24 rounded-xl"
                style={{
                  background: 'rgba(139,26,26,0.9)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(201,168,76,0.2)',
                }}
              >
                <span className="font-serif font-bold text-3xl" style={{ color: '#fff', lineHeight: 1 }}>25<sup>+</sup></span>
                <span className="text-center mt-1" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.7)', letterSpacing: '0.06em', lineHeight: 1.3 }}>
                  Anos de<br />Excelência
                </span>
              </div>

              {/* Red accent bar */}
              <div
                className="absolute top-0 right-0 bottom-0 w-1"
                style={{ background: 'linear-gradient(180deg, transparent, var(--color-accent), transparent)' }}
                aria-hidden="true"
              />
            </div>

            {/* OAB float badge */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -right-6 top-8 flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{
                background: 'rgba(14,14,24,0.95)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(201,168,76,0.2)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
              }}
            >
              <Award className="w-5 h-5" style={{ color: 'var(--color-gold)' }} />
              <span className="text-xs font-semibold" style={{ color: 'var(--color-text-1)' }}>OAB Certificado</span>
            </motion.div>
          </motion.div>

          {/* Text content */}
          <div>
            <motion.p initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={fadeUpStagger(0)} className="eyebrow mb-5">
              Sobre o Escritório
            </motion.p>

            <motion.h2
              id="about-title"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUpStagger(1)}
              className="font-serif leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'var(--color-text-1)' }}
            >
              Tradição, Ética e{' '}
              <em style={{ color: 'var(--color-gold)', fontStyle: 'normal' }}>Comprometimento</em>
            </motion.h2>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUpStagger(2)}
              className="leading-relaxed mb-4"
              style={{ color: 'var(--color-text-2)', fontSize: '1.0625rem' }}
            >
              Fundado com a missão de oferecer advocacia de alto nível, o escritório{' '}
              <strong style={{ color: 'var(--color-text-1)' }}>{SITE.fullName}</strong>{' '}
              se consolida como referência de excelência jurídica e resultado.
            </motion.p>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUpStagger(3)}
              className="leading-relaxed mb-10"
              style={{ color: 'var(--color-text-2)', fontSize: '1rem' }}
            >
              Nossa equipe multidisciplinar alia expertise técnica aprofundada a uma visão estratégica do direito, construindo soluções personalizadas que vão além das demandas imediatas — protegendo o futuro de nossos clientes com integridade e comprometimento total.
            </motion.p>

            {/* Values */}
            <div className="flex flex-col gap-5 mb-10" role="list" aria-label="Nossos valores">
              {VALUES.map((v, i) => (
                <motion.div
                  key={v.title}
                  role="listitem"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-40px' }}
                  variants={fadeUpStagger(i * 1 + 4)}
                  className="flex items-start gap-4"
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0 mt-0.5"
                    style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.12)' }}
                  >
                    <v.icon className="w-4 h-4" style={{ color: 'var(--color-gold)' }} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm mb-0.5" style={{ color: 'var(--color-text-1)' }}>{v.title}</h3>
                    <p className="text-sm" style={{ color: 'var(--color-text-3)' }}>{v.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-40px' }}
              variants={fadeUpStagger(7)}
            >
              <a href="#contato" className="btn btn-primary">
                Agendar Consulta
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
