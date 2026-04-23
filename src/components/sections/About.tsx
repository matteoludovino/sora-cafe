'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Leaf, Heart, Award } from 'lucide-react';
import { useScrollRevealOnce } from '@/hooks/useScrollAnimation';

const values = [
  { icon: Leaf, title: 'Sustentabilidade', desc: 'Parceria direta com produtores certificados, sem intermediários.' },
  { icon: Heart, title: 'Feito com amor', desc: 'Cada preparo é um ato de carinho. Nenhum detalhe é esquecido.' },
  { icon: Award, title: 'Excelência', desc: 'Grãos de competições internacionais, selecionados à mão.' },
];

const stats = [
  { value: '2018', label: 'Fundada em' },
  { value: '12k+', label: 'Xícaras por mês' },
  { value: '8', label: 'Origens de grão' },
  { value: '100%', label: 'Arábica especial' },
];

export default function About() {
  const { ref, isInView } = useScrollRevealOnce();

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 32 },
    animate: isInView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="sobre" className="py-24 lg:py-32 overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <motion.div
              {...fadeUp(0.1)}
              className="relative rounded-4xl overflow-hidden aspect-[4/5] shadow-float"
            >
              <Image
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Nossa cafeteria"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" />
            </motion.div>
          </div>

          <div className="order-1 lg:order-2">
            <motion.p {...fadeUp(0)} className="text-sm font-medium text-coffee tracking-widest uppercase mb-4">
              Nossa história
            </motion.p>

            <motion.h2
              {...fadeUp(0.1)}
              className="font-serif text-4xl sm:text-5xl font-semibold text-[var(--text-primary)] leading-tight mb-6 text-balance"
            >
              Cada xícara conta
              <span className="text-coffee"> uma história</span>
            </motion.h2>

            <motion.p {...fadeUp(0.2)} className="text-[var(--text-muted)] leading-relaxed mb-5">
              O Sora Café nasceu de uma paixão simples: fazer o dia das pessoas começar com calma. Em 2018, Ana Lima abriu as portas de um pequeno espaço no coração do bairro com uma missão clara — servir café com alma.
            </motion.p>

            <motion.p {...fadeUp(0.25)} className="text-[var(--text-muted)] leading-relaxed mb-10">
              Hoje trabalhamos com oito origens de grão selecionadas, todos com rastreabilidade completa da fazenda até a sua xícara. Cada lote é provado, aprovado e tostado a partir da chegada — nunca em estoque.
            </motion.p>

            <motion.div {...fadeUp(0.3)} className="space-y-4 mb-10">
              {values.map((v) => (
                <div key={v.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-coffee/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <v.icon className="w-4 h-4 text-coffee" />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--text-primary)] mb-1">{v.title}</p>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">{v.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              {...fadeUp(0.4)}
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-8 border-t border-[var(--border)]"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="font-serif text-2xl font-semibold text-coffee">{stat.value}</p>
                  <p className="text-xs text-[var(--text-muted)] mt-1 leading-snug">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
