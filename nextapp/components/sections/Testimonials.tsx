'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '@/lib/constants';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EASE_OUT } from '@/lib/motion';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prev = () => setActiveIndex((i) => (i === 0 ? TESTIMONIALS.length - 1 : i - 1));
  const next = () => setActiveIndex((i) => (i === TESTIMONIALS.length - 1 ? 0 : i + 1));

  return (
    <section
      id="depoimentos"
      aria-labelledby="testimonials-title"
      className="section-py"
      style={{ background: 'var(--color-surface)' }}
    >
      <div className="container">
        <SectionHeader
          eyebrow="Depoimentos"
          title={
            <>
              O que nossos{' '}
              <em style={{ color: 'var(--color-gold)', fontStyle: 'normal' }}>clientes</em> dizem
            </>
          }
          subtitle="A confiança de quem já foi defendido por nós é o nosso maior patrimônio."
        />

        {/* Desktop grid */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6" role="list">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i} />
          ))}
        </div>

        {/* Mobile carousel */}
        <div className="lg:hidden">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
              >
                <TestimonialCard testimonial={TESTIMONIALS[activeIndex]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Carousel controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              aria-label="Depoimento anterior"
              className="flex items-center justify-center w-10 h-10 rounded-lg transition-colors"
              style={{
                background: 'var(--color-surface-2)',
                border: '1px solid var(--color-border-2)',
                color: 'var(--color-text-2)',
              }}
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex gap-2" role="tablist" aria-label="Selecionar depoimento">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={i === activeIndex}
                  aria-label={`Depoimento de ${t.name}`}
                  onClick={() => setActiveIndex(i)}
                  className="w-2 h-2 rounded-full transition-all duration-300"
                  style={{
                    background: i === activeIndex ? 'var(--color-gold)' : 'var(--color-surface-3)',
                    width: i === activeIndex ? '1.5rem' : '0.5rem',
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              aria-label="Próximo depoimento"
              className="flex items-center justify-center w-10 h-10 rounded-lg transition-colors"
              style={{
                background: 'var(--color-surface-2)',
                border: '1px solid var(--color-border-2)',
                color: 'var(--color-text-2)',
              }}
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Second row desktop */}
        <div className="hidden lg:grid lg:grid-cols-2 gap-6 mt-6 max-w-4xl mx-auto">
          {TESTIMONIALS.slice(3).map((t, i) => (
            <TestimonialCard key={t.id} testimonial={t} index={i + 3} />
          ))}
        </div>
      </div>
    </section>
  );
}

interface TestimonialCardProps {
  testimonial: (typeof TESTIMONIALS)[number];
  index?: number;
}

function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.article
      role="listitem"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: EASE_OUT }}
      className="relative flex flex-col rounded-2xl p-7 h-full"
      style={{
        background: 'var(--color-surface-2)',
        border: '1px solid var(--color-border-2)',
      }}
    >
      <Quote
        className="w-8 h-8 mb-4 opacity-20"
        style={{ color: 'var(--color-gold)' }}
        aria-hidden="true"
      />

      <blockquote
        className="font-serif italic leading-relaxed flex-1 mb-6"
        style={{ color: 'var(--color-text-2)', fontSize: '1.0625rem' }}
      >
        &ldquo;{testimonial.text}&rdquo;
      </blockquote>

      <div className="flex items-center gap-1 mb-4" aria-label="5 estrelas">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-[var(--color-gold)]" style={{ color: 'var(--color-gold)' }} />
        ))}
      </div>

      <footer className="flex items-center gap-3">
        <div
          className="flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm shrink-0"
          style={{
            background: 'rgba(201,168,76,0.12)',
            color: 'var(--color-gold)',
            border: '1px solid rgba(201,168,76,0.2)',
          }}
          aria-hidden="true"
        >
          {testimonial.initials}
        </div>
        <div>
          <p className="font-semibold text-sm" style={{ color: 'var(--color-text-1)' }}>
            {testimonial.name}
          </p>
          <p className="text-xs" style={{ color: 'var(--color-text-3)' }}>
            {testimonial.location} · {testimonial.area}
          </p>
        </div>
      </footer>
    </motion.article>
  );
}
