'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Coffee, Instagram, Twitter, MapPin, Clock, Phone } from 'lucide-react';
import { useScrollRevealOnce } from '@/hooks/useScrollAnimation';

export default function Footer() {
  const { ref, isInView } = useScrollRevealOnce();

  return (
    <footer className="pt-20 pb-10 border-t border-[var(--border)]" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55 }}
            className="lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="relative h-20 w-28">
                <Image src="/logo.png" alt="Sora Café" fill className="object-contain" />
              </div>
            </div>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-xs mb-6">
              Uma cafeteria com alma. Cada xícara preparada com atenção, cada momento vivido com calma.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Instagram, href: '#', label: 'Instagram' },
                { Icon: Twitter, href: '#', label: 'Twitter' },
              ].map(({ Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  aria-label={label}
                  whileHover={{ scale: 1.08, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-2xl border border-[var(--border)] flex items-center justify-center text-[var(--text-muted)] hover:text-coffee hover:border-coffee/30 transition-all duration-200 cursor-none"
                >
                  <Icon className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <h4 className="font-semibold text-sm text-[var(--text-primary)] mb-4 uppercase tracking-wider">Menu</h4>
            <ul className="space-y-3">
              {['Cafés Especiais', 'Chás & Tisanas', 'Doces Artesanais', 'Combos do Dia', 'Assinaturas'].map((item) => (
                <li key={item}>
                  <a href="#menu" className="text-sm text-[var(--text-muted)] hover:text-coffee transition-colors cursor-none">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.2 }}
          >
            <h4 className="font-semibold text-sm text-[var(--text-primary)] mb-4 uppercase tracking-wider">Visita</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-coffee flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-[var(--text-muted)]">Rio de Janeiro – RJ</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-coffee flex-shrink-0" />
                <div>
                  <p className="text-sm text-[var(--text-muted)]">Seg–Sex: 7h às 20h</p>
                  <p className="text-sm text-[var(--text-muted)]">Sáb–Dom: 8h às 18h</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-coffee flex-shrink-0" />
                <p className="text-sm text-[var(--text-muted)]">(21) 99218-5472</p>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="pt-8 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} Sora Café. Feito com ☕ e muito carinho.
          </p>
          <div className="flex gap-6">
            {['Privacidade', 'Termos', 'Cookies'].map((link) => (
              <a key={link} href="#" className="text-xs text-[var(--text-muted)] hover:text-coffee transition-colors cursor-none">
                {link}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
