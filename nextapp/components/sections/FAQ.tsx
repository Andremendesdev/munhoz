'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQS, CONTACT } from '@/lib/constants';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EASE_OUT } from '@/lib/motion';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="section-py"
      style={{ background: 'var(--color-bg)' }}
    >
      <div className="container max-w-3xl">
        <SectionHeader
          eyebrow="Perguntas Frequentes"
          title={
            <>
              Tire suas{' '}
              <em style={{ color: 'var(--color-gold)', fontStyle: 'normal' }}>dúvidas</em>
            </>
          }
          subtitle="Respostas claras para as perguntas mais comuns sobre nossos serviços e forma de atendimento."
        />

        <div className="flex flex-col gap-3" role="list">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={faq.question}
                role="listitem"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-xl overflow-hidden"
                style={{
                  background: 'var(--color-surface)',
                  border: `1px solid ${isOpen ? 'rgba(201,168,76,0.2)' : 'var(--color-border-2)'}`,
                }}
              >
                <button
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                  id={`faq-question-${i}`}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left transition-colors"
                >
                  <span
                    className="font-semibold text-base"
                    style={{ color: isOpen ? 'var(--color-text-1)' : 'var(--color-text-2)' }}
                  >
                    {faq.question}
                  </span>
                  <span
                    className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
                    style={{
                      background: isOpen ? 'rgba(201,168,76,0.12)' : 'var(--color-surface-2)',
                      color: isOpen ? 'var(--color-gold)' : 'var(--color-text-3)',
                    }}
                    aria-hidden="true"
                  >
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      role="region"
                      aria-labelledby={`faq-question-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p
                        className="px-6 pb-6 text-sm leading-relaxed"
                        style={{ color: 'var(--color-text-2)' }}
                      >
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-sm mb-4" style={{ color: 'var(--color-text-3)' }}>
            Ainda tem dúvidas? Fale conosco.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
              Falar no WhatsApp
            </a>
            <a href="#contato" className="btn btn-outline">
              Enviar mensagem
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
