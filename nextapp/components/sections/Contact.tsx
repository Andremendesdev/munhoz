'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { CONTACT, PRACTICE_AREAS } from '@/lib/constants';
import { EASE_OUT } from '@/lib/motion';

const contactSchema = z.object({
  name: z.string().min(2, 'Informe seu nome completo'),
  email: z.string().email('Informe um e-mail válido'),
  phone: z.string().optional(),
  area: z.string().min(1, 'Selecione uma área de atuação'),
  message: z.string().min(10, 'A mensagem deve ter pelo menos 10 caracteres'),
});

type ContactFormData = z.infer<typeof contactSchema>;

export function Contact() {
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', area: '', message: '' },
  });

  const onSubmit = async (_data: ContactFormData) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setSubmitState('success');
      reset();
      setTimeout(() => setSubmitState('idle'), 5000);
    } catch {
      setSubmitState('error');
      setTimeout(() => setSubmitState('idle'), 5000);
    }
  };

  return (
    <section
      id="contato"
      aria-labelledby="contact-title"
      className="section-py"
      style={{ background: 'var(--color-surface)' }}
    >
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          >
            <p className="eyebrow mb-5">Contato</p>
            <h2
              id="contact-title"
              className="font-serif leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 2.75rem)', color: 'var(--color-text-1)' }}
            >
              Vamos conversar sobre{' '}
              <em style={{ color: 'var(--color-gold)', fontStyle: 'normal' }}>seu caso</em>
            </h2>
            <p
              className="leading-relaxed mb-10"
              style={{ color: 'var(--color-text-2)', fontSize: '1.0625rem' }}
            >
              Estamos prontos para analisar seu caso com atenção e dedicação. Entre em contato e dê o primeiro passo para a defesa dos seus direitos.
            </p>

            <ul className="flex flex-col gap-6 mb-10">
              <li>
                <a
                  href={CONTACT.phoneHref}
                  className="flex items-start gap-4 group"
                  aria-label={`Ligar para ${CONTACT.phone}`}
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0"
                    style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.12)' }}
                  >
                    <Phone className="w-4 h-4" style={{ color: 'var(--color-gold)' }} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--color-text-3)', letterSpacing: '0.1em' }}>Telefone</p>
                    <p className="text-sm font-medium group-hover:text-[var(--color-gold)] transition-colors" style={{ color: 'var(--color-text-1)' }}>{CONTACT.phone}</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                  aria-label={`WhatsApp ${CONTACT.whatsapp}`}
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0"
                    style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.2)' }}
                  >
                    <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--color-text-3)', letterSpacing: '0.1em' }}>WhatsApp</p>
                    <p className="text-sm font-medium group-hover:text-[#25D366] transition-colors" style={{ color: 'var(--color-text-1)' }}>{CONTACT.whatsapp}</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.emailHref}
                  className="flex items-start gap-4 group"
                  aria-label={`Enviar e-mail para ${CONTACT.email}`}
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0"
                    style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.12)' }}
                  >
                    <Mail className="w-4 h-4" style={{ color: 'var(--color-gold)' }} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--color-text-3)', letterSpacing: '0.1em' }}>E-mail</p>
                    <p className="text-sm font-medium group-hover:text-[var(--color-gold)] transition-colors break-all" style={{ color: 'var(--color-text-1)' }}>{CONTACT.email}</p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-4 group"
                  aria-label="Ver endereço no mapa"
                >
                  <div
                    className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0"
                    style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.12)' }}
                  >
                    <MapPin className="w-4 h-4" style={{ color: 'var(--color-gold)' }} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--color-text-3)', letterSpacing: '0.1em' }}>Endereço</p>
                    <p className="text-sm font-medium group-hover:text-[var(--color-gold)] transition-colors" style={{ color: 'var(--color-text-1)' }}>
                      {CONTACT.address}<br />
                      {CONTACT.neighborhood}<br />
                      {CONTACT.cep}
                    </p>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-4">
                <div
                  className="flex items-center justify-center w-10 h-10 rounded-lg shrink-0"
                  style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.12)' }}
                >
                  <Clock className="w-4 h-4" style={{ color: 'var(--color-gold)' }} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest mb-1" style={{ color: 'var(--color-text-3)', letterSpacing: '0.1em' }}>Horário</p>
                  <p className="text-sm font-medium" style={{ color: 'var(--color-text-1)' }}>{CONTACT.hours}</p>
                </div>
              </li>
            </ul>

            {/* Map embed */}
            <div
              className="rounded-xl overflow-hidden"
              style={{ border: '1px solid var(--color-border-2)' }}
            >
              <iframe
                title="Localização do escritório Munhoz Filho na Av. Paulista, São Paulo"
                src="https://maps.google.com/maps?q=Av+Paulista+1000+São+Paulo+SP&output=embed"
                width="100%"
                height="200"
                style={{ border: 0, filter: 'grayscale(30%) contrast(1.1)' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Form column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: EASE_OUT }}
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-label="Formulário de contato"
              className="rounded-2xl p-8"
              style={{
                background: 'var(--color-surface-2)',
                border: '1px solid var(--color-border-2)',
              }}
            >
              <h3 className="font-serif font-semibold text-xl mb-6" style={{ color: 'var(--color-text-1)' }}>
                Envie sua mensagem
              </h3>

              <div className="flex flex-col gap-5">
                <FormField label="Nome completo" required error={errors.name?.message}>
                  <input
                    {...register('name')}
                    id="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Seu nome"
                    className="form-input"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                </FormField>

                <FormField label="E-mail" required error={errors.email?.message}>
                  <input
                    {...register('email')}
                    id="email"
                    type="email"
                    autoComplete="email"
                    placeholder="seu@email.com"
                    className="form-input"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                </FormField>

                <FormField label="Telefone / WhatsApp" error={errors.phone?.message}>
                  <input
                    {...register('phone')}
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="(11) 99999-9999"
                    className="form-input"
                  />
                </FormField>

                <FormField label="Área de interesse" required error={errors.area?.message}>
                  <select
                    {...register('area')}
                    id="area"
                    className="form-input"
                    aria-invalid={!!errors.area}
                  >
                    <option value="" disabled>Selecione uma área</option>
                    {PRACTICE_AREAS.map((area) => (
                      <option key={area.id} value={area.id}>{area.title}</option>
                    ))}
                  </select>
                </FormField>

                <FormField label="Mensagem" required error={errors.message?.message}>
                  <textarea
                    {...register('message')}
                    id="message"
                    rows={5}
                    placeholder="Descreva brevemente seu caso ou dúvida..."
                    className="form-input resize-none"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                  />
                </FormField>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary w-full justify-center mt-2"
                  aria-label="Enviar formulário de contato"
                >
                  {isSubmitting ? (
                    'Enviando...'
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Enviar mensagem
                    </>
                  )}
                </button>
              </div>

              <AnimatePresence>
                {submitState === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3 mt-5 p-4 rounded-lg"
                    style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.2)' }}
                    role="status"
                    aria-live="polite"
                  >
                    <CheckCircle className="w-5 h-5 text-[#25D366] shrink-0" />
                    <p className="text-sm" style={{ color: 'var(--color-text-1)' }}>
                      Mensagem enviada com sucesso! Entraremos em contato em até 24 horas úteis.
                    </p>
                  </motion.div>
                )}
                {submitState === 'error' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex items-center gap-3 mt-5 p-4 rounded-lg"
                    style={{ background: 'rgba(139,26,26,0.15)', border: '1px solid rgba(139,26,26,0.3)' }}
                    role="alert"
                    aria-live="assertive"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0" style={{ color: '#E06060' }} />
                    <p className="text-sm" style={{ color: 'var(--color-text-1)' }}>
                      Ocorreu um erro ao enviar. Tente novamente ou entre em contato pelo WhatsApp.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}

function FormField({ label, required, error, children }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium" style={{ color: 'var(--color-text-2)' }}>
        {label}
        {required && <span className="ml-1" style={{ color: 'var(--color-accent)' }} aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs" style={{ color: '#E06060' }} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
