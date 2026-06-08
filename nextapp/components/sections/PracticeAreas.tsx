'use client';

import { motion } from 'framer-motion';
import {
  Scale, ShieldCheck, Briefcase, Building2, Landmark, Home,
  ArrowRight, LucideIcon
} from 'lucide-react';
import { PRACTICE_AREAS } from '@/lib/constants';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { cardVariants } from '@/lib/motion';

const iconMap: Record<string, LucideIcon> = {
  Scale, ShieldCheck, Briefcase, Building2, Landmark, Home,
};

export function PracticeAreas() {
  return (
    <section
      id="areas"
      aria-labelledby="areas-title"
      className="section-py"
      style={{ background: 'var(--color-surface)' }}
    >
      <div className="container">
        <SectionHeader
          eyebrow="Áreas de Atuação"
          title={<>Expertise Jurídica <em className="font-serif italic not-italic" style={{ color: 'var(--color-gold)' }}>Abrangente</em></>}
          subtitle="Atuamos com profundidade e rigor técnico nas principais vertentes do direito, oferecendo soluções jurídicas sob medida para cada caso."
        />

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          role="list"
        >
          {PRACTICE_AREAS.map((area, i) => {
            const Icon = iconMap[area.icon];
            return (
              <motion.article
                key={area.id}
                role="listitem"
                aria-label={area.title}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={cardVariants}
                className="group relative flex flex-col rounded-xl p-7 transition-all duration-300 overflow-hidden"
                style={{
                  background: 'var(--color-surface-2)',
                  border: '1px solid var(--color-border-2)',
                }}
                onMouseEnter={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'rgba(201,168,76,0.2)';
                  (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(201,168,76,0.05)';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={e => {
                  (e.currentTarget as HTMLElement).style.borderColor = 'var(--color-border-2)';
                  (e.currentTarget as HTMLElement).style.boxShadow = 'none';
                  (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                }}
              >
                {/* Background accent on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: 'radial-gradient(ellipse at top left, rgba(201,168,76,0.04), transparent 60%)',
                  }}
                  aria-hidden="true"
                />

                {/* Icon */}
                <div
                  className="flex items-center justify-center w-12 h-12 rounded-lg mb-5 shrink-0"
                  style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.12)' }}
                >
                  {Icon && <Icon className="w-5 h-5" style={{ color: 'var(--color-gold)' }} strokeWidth={1.5} />}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3
                    className="font-serif font-semibold mb-3 text-xl"
                    style={{ color: 'var(--color-text-1)' }}
                  >
                    {area.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-5"
                    style={{ color: 'var(--color-text-2)' }}
                  >
                    {area.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {area.topics.map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-1 rounded text-xs"
                        style={{
                          background: 'rgba(201,168,76,0.06)',
                          color: 'var(--color-text-3)',
                          border: '1px solid rgba(201,168,76,0.08)',
                        }}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Link */}
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-200"
                  style={{ color: 'var(--color-gold)' }}
                  aria-label={`Solicitar consulta sobre ${area.title}`}
                >
                  Solicitar consulta
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
