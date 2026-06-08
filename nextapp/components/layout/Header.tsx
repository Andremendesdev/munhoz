'use client';

import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { SITE, CONTACT } from '@/lib/constants';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#areas', label: 'Áreas de Atuação' },
  { href: '#processo', label: 'Como Trabalhamos' },
  { href: '#depoimentos', label: 'Clientes' },
  { href: '#contato', label: 'Contato' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 40);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header
      role="banner"
      className="fixed top-0 left-0 right-0 z-40 transition-all duration-500"
      style={{
        background: scrolled
          ? 'rgba(8, 8, 14, 0.92)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(201,168,76,0.08)' : 'none',
      }}
    >
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            aria-label="Munhoz Filho — Voltar ao início"
            className="flex items-center gap-3 group"
          >
            <div
              className="flex items-center justify-center w-10 h-10 rounded-sm font-serif font-bold text-sm tracking-widest transition-all duration-300"
              style={{
                background: 'linear-gradient(135deg, var(--color-accent), #6B1212)',
                color: '#fff',
                boxShadow: '0 2px 12px rgba(139,26,26,0.4)',
              }}
            >
              MF
            </div>
            <div className="leading-tight">
              <p className="font-serif font-semibold text-base" style={{ color: 'var(--color-text-1)', letterSpacing: '0.02em' }}>
                {SITE.name}
              </p>
              <p className="text-xs" style={{ color: 'var(--color-text-3)', letterSpacing: '0.08em', fontSize: '0.65rem' }}>
                Sociedade de Advogados
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded text-sm font-medium transition-all duration-200 hover:text-[var(--color-gold)]"
                style={{ color: 'var(--color-text-2)', letterSpacing: '0.02em' }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href={CONTACT.phoneHref}
              className="flex items-center gap-2 text-sm transition-colors duration-200"
              style={{ color: 'var(--color-text-3)' }}
              aria-label={`Ligar para ${CONTACT.phone}`}
            >
              <Phone className="w-3.5 h-3.5" />
              <span style={{ fontSize: '0.8125rem' }}>{CONTACT.phone}</span>
            </a>
            <a
              href="#contato"
              className="btn btn-primary text-sm"
              style={{ padding: '10px 22px' }}
            >
              Solicitar Consulta
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            style={{ color: 'var(--color-text-1)', background: 'rgba(255,255,255,0.05)' }}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: 'rgba(0,0,0,0.7)', top: 80 }}
              onClick={() => setMenuOpen(false)}
              aria-hidden="true"
            />
            <motion.nav
              id="mobile-menu"
              key="menu"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-20 right-0 bottom-0 w-80 z-50 lg:hidden flex flex-col py-8 px-6"
              style={{ background: 'var(--color-surface)', borderLeft: '1px solid var(--color-border)' }}
              aria-label="Menu mobile"
            >
              <ul className="flex flex-col gap-1" role="list">
                {NAV_LINKS.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 + 0.1 }}
                  >
                    <a
                      href={link.href}
                      className="block py-3 px-4 rounded-lg text-base font-medium transition-all"
                      style={{ color: 'var(--color-text-2)' }}
                      onClick={() => setMenuOpen(false)}
                      onMouseEnter={e => { (e.target as HTMLElement).style.color = 'var(--color-gold)'; (e.target as HTMLElement).style.background = 'var(--color-gold-muted)'; }}
                      onMouseLeave={e => { (e.target as HTMLElement).style.color = 'var(--color-text-2)'; (e.target as HTMLElement).style.background = 'transparent'; }}
                    >
                      {link.label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto flex flex-col gap-3">
                <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp justify-center">
                  Falar no WhatsApp
                </a>
                <a href="#contato" className="btn btn-outline justify-center" onClick={() => setMenuOpen(false)}>
                  Solicitar Consulta
                </a>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
