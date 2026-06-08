'use client';

import { motion } from 'framer-motion';
import { Award, Shield, Users, TrendingUp } from 'lucide-react';
import { STATS } from '@/lib/constants';
import { AnimatedCounter } from '@/components/ui/AnimatedCounter';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EASE_OUT } from '@/lib/motion';

const PARTNERS = [
  'OAB/SP',
  'IAB',
  'IBDP',
  'ANSA',
];

export function Results() {
  return (
    <section
      id="resultados"
      aria-labelledby="results-title"
      className="section-py relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0E0A0A 0%, #120808 50%, #0E0A0A 100%)' }}
    >
      {/* Atmospheric glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(139,26,26,0.12) 0%, transparent 70%)',
        }}
      />

      <div className="container relative z-10">
        <SectionHeader
          eyebrow="Resultados e Credibilidade"
          title={
            <>
              Números que{' '}
              <em style={{ color: 'var(--color-gold)', fontStyle: 'normal' }}>comprovam</em> nossa excelência
            </>
          }
          subtitle="Décadas de atuação dedicada, milhares de casos concluídos e uma taxa de êxito que reflete nosso compromisso com cada cliente."
          light
        />

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: EASE_OUT }}
              className="flex flex-col items-center text-center p-8 rounded-2xl"
              style={{
                background: 'rgba(14,14,24,0.6)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(201,168,76,0.12)',
              }}
            >
              <span
                className="font-serif font-bold leading-none mb-2"
                style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', color: 'var(--color-gold)' }}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </span>
              <span
                className="text-sm"
                style={{ color: 'rgba(240,235,227,0.65)' }}
              >
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-8 mb-12"
        >
          {[
            { icon: Award, label: 'OAB Certificado' },
            { icon: Shield, label: 'Sigilo Garantido' },
            { icon: Users, label: '500+ Clientes' },
            { icon: TrendingUp, label: '98% de Êxito' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <Icon className="w-4 h-4" style={{ color: 'var(--color-gold)' }} strokeWidth={1.5} />
              <span className="text-sm" style={{ color: 'rgba(240,235,227,0.55)' }}>{label}</span>
            </div>
          ))}
        </motion.div>

        {/* Partner logos */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p
            className="text-xs uppercase tracking-widest mb-6"
            style={{ color: 'rgba(240,235,227,0.35)', letterSpacing: '0.15em' }}
          >
            Associações e Parcerias
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {PARTNERS.map((partner) => (
              <div
                key={partner}
                className="flex items-center justify-center px-8 py-4 rounded-lg"
                style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(201,168,76,0.08)',
                }}
              >
                <span
                  className="font-serif font-semibold text-sm tracking-wider"
                  style={{ color: 'rgba(240,235,227,0.4)' }}
                >
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
