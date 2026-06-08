'use client';

import { useState, useEffect, useCallback } from 'react';
import { CONTACT } from '@/lib/constants';
import { MessageCircle } from 'lucide-react';

const SCROLL_THRESHOLD = 120;

export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  const handleScroll = useCallback(() => {
    setVisible(window.scrollY > SCROLL_THRESHOLD);
  }, []);

  useEffect(() => {
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <a
      href={CONTACT.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com advogado no WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-2xl transition-all duration-500 hover:scale-110 hover:shadow-green-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080E]"
      style={{
        background: '#25D366',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0) scale(1)' : 'translateY(1rem) scale(0.9)',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      <MessageCircle className="w-6 h-6 text-white" fill="white" />
      <span
        className="absolute inset-0 rounded-full animate-ping opacity-20"
        style={{ background: '#25D366' }}
        aria-hidden="true"
      />
    </a>
  );
}
