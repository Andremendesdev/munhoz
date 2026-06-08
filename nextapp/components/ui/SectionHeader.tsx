'use client';

import { motion } from 'framer-motion';
import { sectionHeaderFadeUp } from '@/lib/motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = true,
  light = false,
}: SectionHeaderProps) {
  return (
    <div className={`mb-16 ${centered ? 'text-center' : 'text-left'}`}>
      <motion.p
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        custom={0}
        variants={sectionHeaderFadeUp}
        className="eyebrow mb-5"
        style={{ justifyContent: centered ? 'center' : 'flex-start' }}
      >
        {eyebrow}
      </motion.p>

      <motion.h2
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-60px' }}
        custom={1}
        variants={sectionHeaderFadeUp}
        className="font-serif leading-tight mb-6"
        style={{
          fontSize: 'clamp(2rem, 5vw, 3.25rem)',
          color: light ? '#F0EBE3' : 'var(--color-text-1)',
        }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          custom={2}
          variants={sectionHeaderFadeUp}
          className="max-w-2xl leading-relaxed"
          style={{
            margin: centered ? '0 auto' : undefined,
            color: light ? 'rgba(240,235,227,0.65)' : 'var(--color-text-2)',
            fontSize: '1.0625rem',
          }}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
