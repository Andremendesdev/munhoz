'use client';

import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '@/lib/constants';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EASE_OUT } from '@/lib/motion';

export function Process() {
  return (
    <section
      id="processo"
      aria-labelledby="process-title"
      className="section-py"
      style={{ background: 'var(--color-bg)' }}
    >
      <div className="container">
        <SectionHeader
          eyebrow="Como Trabalhamos"
          title={
            <>
              Processo de{' '}
              <em style={{ color: 'var(--color-gold)', fontStyle: 'normal' }}>Atendimento</em>
            </>
          }
          subtitle="Do primeiro contato à conclusão do seu caso — cada etapa pensada para garantir clareza, confiança e o melhor resultado possível."
        />

        {/* Timeline */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div
            className="hidden lg:block absolute top-10 left-0 right-0 h-px"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.2) 15%, rgba(201,168,76,0.2) 85%, transparent)',
              top: '2.5rem',
            }}
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PROCESS_STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: EASE_OUT }}
                className="relative flex flex-col items-center text-center lg:items-start lg:text-left"
              >
                {/* Step number circle */}
                <div
                  className="relative flex items-center justify-center w-20 h-20 rounded-full mb-6 shrink-0 z-10"
                  style={{
                    background: 'var(--color-surface)',
                    border: '1px solid rgba(201,168,76,0.2)',
                    boxShadow: '0 0 0 4px var(--color-bg)',
                  }}
                >
                  <span
                    className="font-serif font-bold"
                    style={{ fontSize: '1.5rem', color: 'var(--color-gold)', lineHeight: 1 }}
                  >
                    {step.number}
                  </span>
                  {/* Inner glow */}
                  <div
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.06), transparent 70%)' }}
                    aria-hidden="true"
                  />
                </div>

                <h3
                  className="font-serif font-semibold text-xl mb-3"
                  style={{ color: 'var(--color-text-1)' }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--color-text-2)' }}
                >
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-16"
        >
          <a href="#contato" className="btn btn-primary" id="process-cta">
            Iniciar minha consulta
          </a>
        </motion.div>
      </div>
    </section>
  );
}
