'use client';

import { motion } from 'framer-motion';
import { UserCheck, Target, MessageSquare, LucideIcon } from 'lucide-react';
import { DIFFERENTIALS } from '@/lib/constants';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EASE_OUT } from '@/lib/motion';

const iconMap: Record<string, LucideIcon> = { UserCheck, Target, MessageSquare };

export function Differentials() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="differentials-title"
      className="section-py"
      style={{ background: 'var(--color-surface)' }}
    >
      <div className="container">
        <SectionHeader
          eyebrow="Nossos Diferenciais"
          title={
            <>
              Por que escolher o{' '}
              <em style={{ color: 'var(--color-gold)', fontStyle: 'normal' }}>Munhoz Filho</em>?
            </>
          }
          subtitle="Não somos apenas advogados — somos parceiros estratégicos comprometidos com o seu resultado."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DIFFERENTIALS.map((item, i) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: EASE_OUT }}
                className="relative rounded-2xl p-8 overflow-hidden"
                style={{
                  background: 'var(--color-surface-2)',
                  border: '1px solid var(--color-border-2)',
                }}
              >
                {/* Number decoration */}
                <div
                  className="absolute top-4 right-5 font-serif font-bold"
                  style={{
                    fontSize: '5rem',
                    color: 'rgba(201,168,76,0.04)',
                    lineHeight: 1,
                    userSelect: 'none',
                  }}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </div>

                {/* Icon */}
                <div
                  className="flex items-center justify-center w-14 h-14 rounded-xl mb-6"
                  style={{
                    background: 'rgba(139,26,26,0.12)',
                    border: '1px solid rgba(139,26,26,0.2)',
                  }}
                >
                  {Icon && <Icon className="w-6 h-6" style={{ color: '#E06060' }} strokeWidth={1.5} />}
                </div>

                <h3
                  className="font-serif font-semibold text-xl mb-4"
                  style={{ color: 'var(--color-text-1)' }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--color-text-2)' }}
                >
                  {item.description}
                </p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(139,26,26,0.4), transparent)' }}
                  aria-hidden="true"
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
