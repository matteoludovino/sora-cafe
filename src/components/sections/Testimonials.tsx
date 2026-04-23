'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { useScrollRevealOnce } from '@/hooks/useScrollAnimation';

const testimonials = [
  {
    id: 1,
    name: 'Mariana Costa',
    avatar: '👤',
    rating: 5,
    text: 'O cappuccino deles é simplesmente perfeito. Venho toda manhã antes do trabalho e cada visita parece um pequeno ritual sagrado.',
    highlight: 'ritual sagrado',
  },
  {
    id: 2,
    name: 'Rafael Mendes',
    avatar: '👤',
    rating: 5,
    text: 'Descobri a Sora Café procurando um lugar para escrever. Fiquei pelo ambiente, fiquei pelo café. Agora é meu segundo escritório.',
    highlight: 'segundo escritório',
  },
  {
    id: 3,
    name: 'Juliana Ferreira',
    avatar: '👤',
    rating: 5,
    text: 'O cheesecake de café é algo que não consigo parar de pedir. Combinado com o latte de baunilha? Perfeição absoluta.',
    highlight: 'Perfeição absoluta',
  },
  {
    id: 4,
    name: 'Pedro Alves',
    avatar: '👤',
    rating: 5,
    text: 'Além do café incrível, o espaço é visualmente lindo. Já perdi a conta de quantas fotos tirei aqui. Um lugar especial.',
    highlight: 'visualmente lindo',
  },
  {
    id: 5,
    name: 'Camila Rocha',
    avatar: '👤',
    rating: 5,
    text: 'O atendimento é tão caloroso quanto o café. Sempre me lembram do pedido favorito. Isso não tem preço.',
    highlight: 'não tem preço',
  },
];

export default function Testimonials() {
  const { ref, isInView } = useScrollRevealOnce();

  return (
    <section id="depoimentos" className="py-24 lg:py-32 overflow-hidden" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="px-6 text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-sm font-medium text-coffee tracking-widest uppercase mb-3"
          >
            Depoimentos
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)]"
          >
            O que nossos clientes
            <br />
            <span className="text-coffee">sentem</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex gap-5 overflow-x-auto pb-6 px-6 snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ scrollbarWidth: 'none' }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, x: 30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.07 }}
              className="flex-shrink-0 w-80 snap-start"
            >
              <div
                className="h-full rounded-3xl p-6 border border-[var(--border)] hover-lift cursor-none flex flex-col"
                style={{ background: 'var(--bg-card)' }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-coffee/10 flex items-center justify-center text-xl">
                      {t.avatar}
                    </div>
                    <div>
                      <p className="font-semibold text-sm text-[var(--text-primary)]">{t.name}</p>
                    </div>
                  </div>
                  <Quote className="w-5 h-5 text-coffee/30 flex-shrink-0" />
                </div>

                <div className="flex gap-0.5 mb-3">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                <p className="text-sm text-[var(--text-muted)] leading-relaxed flex-1">
                  {t.text.split(t.highlight).map((part, i) => (
                    <span key={i}>
                      {part}
                      {i === 0 && (
                        <span className="font-semibold text-coffee">
                          {t.highlight}
                        </span>
                      )}
                    </span>
                  ))}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
