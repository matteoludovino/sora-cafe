'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import SteamAnimation from '@/components/SteamAnimation';

const words = ['Uma', 'xícara', 'de', 'conforto,', 'servida', 'com', 'alma.'];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
  };
  const wordVariant = {
    hidden: { opacity: 0, y: 40, filter: 'blur(4px)' },
    visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center overflow-hidden grain-overlay"
      style={{ background: 'var(--bg-primary)' }}
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {[
          { size: 400, top: '-10%', left: '-8%', opacity: 0.25 },
          { size: 300, top: '50%', right: '-5%', opacity: 0.15 },
          { size: 200, bottom: '10%', left: '30%', opacity: 0.12 },
        ].map((blob, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: blob.size,
              height: blob.size,
              top: blob.top,
              left: (blob as { left?: string }).left,
              right: (blob as { right?: string }).right,
              bottom: (blob as { bottom?: string }).bottom,
              background: 'radial-gradient(circle, rgba(111,78,55,1) 0%, transparent 70%)',
              opacity: blob.opacity,
              filter: 'blur(60px)',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center w-full">
        <motion.div style={{ y: textY }} className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-coffee/10 border border-coffee/20 mb-6"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3 h-3 text-amber-500 fill-amber-500" />
              ))}
            </div>
            <span className="text-xs font-medium text-coffee">4.9 · Mais de 3.200 clientes felizes</span>
          </motion.div>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="visible"
            className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold text-[var(--text-primary)] leading-[1.05] tracking-tight mb-6 text-balance"
          >
            {words.map((word, i) => (
              <motion.span key={i} variants={wordVariant} className="inline-block mr-3">
                {word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="text-base sm:text-lg text-[var(--text-muted)] leading-relaxed max-w-md mb-10"
          >
            Grãos selecionados, tostados com cuidado e preparados com amor. Cada gole é uma pausa que o mundo merece.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.5 }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#menu"
              className="inline-flex items-center gap-2 px-7 py-4 bg-coffee text-cream font-semibold rounded-2xl shadow-card hover:bg-coffee-light transition-all duration-300 group cursor-none"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
            >
              Ver o Menu
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </motion.a>
            <motion.a
              href="#sobre"
              className="inline-flex items-center gap-2 px-7 py-4 border border-coffee/30 text-coffee font-medium rounded-2xl hover:border-coffee hover:bg-coffee/5 transition-all duration-200 cursor-none"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Nossa história
            </motion.a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="flex items-center gap-8 mt-12 pt-8 border-t border-[var(--border)]"
          >
            {[
              { value: '12+', label: 'Blends exclusivos' },
              { value: '8h', label: 'Abertura diária' },
              { value: '100%', label: 'Arábica premium' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-2xl font-semibold text-coffee">{stat.value}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          style={{ y: imageY, opacity }}
          className="order-1 lg:order-2 flex justify-center lg:justify-end"
        >
          <div className="relative">
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-[3rem] overflow-hidden shadow-float"
            >
              <div className="absolute inset-0 flex items-end justify-center">
                <CoffeeCupIllustration />
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-6 left-1/2 -translate-x-1/2"
            >
              <SteamAnimation />
            </motion.div>
          </div>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-[var(--text-muted)] tracking-widest uppercase">Rolar</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border-2 border-coffee/30 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 bg-coffee/40 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function CoffeeCupIllustration() {
  return (
    <img
      src="https://plus.unsplash.com/premium_photo-1675435644687-562e8042b9db?q=80&w=749&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      alt="Café premium servido em xícara"
      className="w-full h-full object-cover rounded-[3rem]"
      draggable="false"
    />
  );
}
