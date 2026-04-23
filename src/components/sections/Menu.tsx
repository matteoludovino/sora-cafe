'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Plus, Check, Flame } from 'lucide-react';
import { menuItems } from '@/data/menuData';
import { useCartStore } from '@/store/cartStore';
import { useScrollRevealOnce } from '@/hooks/useScrollAnimation';
import { Category, MenuItem } from '@/types';
import Badge from '@/components/ui/Badge';

const categories: { id: Category; label: string; emoji: string }[] = [
  { id: 'all', label: 'Tudo', emoji: '✨' },
  { id: 'coffee', label: 'Cafés', emoji: '☕' },
  { id: 'tea', label: 'Chás', emoji: '🍵' },
  { id: 'special', label: 'Especiais', emoji: '⭐' },
  { id: 'pastry', label: 'Doces', emoji: '🥐' },
];

function ProductCard({ item, index }: { item: MenuItem; index: number }) {
  const [added, setAdded] = useState(false);
  const { addItem, openCart } = useCartStore();

  const handleAdd = () => {
    addItem(item);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94, y: -10 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group relative rounded-3xl overflow-hidden border border-[var(--border)] hover-lift cursor-none"
      style={{ background: 'var(--bg-card)' }}
    >
      <div className="relative h-52 overflow-hidden">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-108"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

        {item.tag && (
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-coffee text-cream shadow-sm">
              {item.tag}
            </span>
          </div>
        )}

        {item.popular && (
          <div className="absolute top-3 right-3">
            <div className="w-7 h-7 rounded-full bg-amber-500 flex items-center justify-center shadow-sm">
              <Flame className="w-3.5 h-3.5 text-white" />
            </div>
          </div>
        )}
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-serif text-xl font-semibold text-[var(--text-primary)] leading-tight">
            {item.name}
          </h3>
          <span className="flex-shrink-0 font-semibold text-coffee text-sm mt-1">
            R$ {item.price.toFixed(2).replace('.', ',')}
          </span>
        </div>

        <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-4 line-clamp-2">
          {item.description}
        </p>

        <motion.button
          onClick={handleAdd}
          whileHover={{ scale: added ? 1 : 1.02 }}
          whileTap={{ scale: 0.96 }}
          className={`w-full py-3 rounded-2xl text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 cursor-none ${
            added
              ? 'bg-green-500 text-white'
              : 'bg-coffee/10 text-coffee hover:bg-coffee hover:text-cream'
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={added ? 'added' : 'add'}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="flex items-center gap-2"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4" />
                  Adicionado!
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Adicionar
                </>
              )}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>
    </motion.div>
  );
}

export default function Menu() {
  const [active, setActive] = useState<Category>('all');
  const { ref, isInView } = useScrollRevealOnce();

  const filtered =
    active === 'all' ? menuItems : menuItems.filter((i) => i.category === active);

  return (
    <section id="menu" className="py-24 lg:py-32" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div ref={ref} className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-sm font-medium text-coffee tracking-widest uppercase mb-3"
          >
            Cardápio
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold text-[var(--text-primary)] text-balance"
          >
            Sabores que aquecem
            <br />
            <span className="text-coffee">a alma</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-center justify-center gap-2 flex-wrap mb-12"
        >
          {categories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActive(cat.id)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className={`relative px-5 py-2.5 rounded-2xl text-sm font-medium transition-all duration-200 cursor-none flex items-center gap-1.5 ${
                active === cat.id
                  ? 'text-cream shadow-soft'
                  : 'text-[var(--text-muted)] hover:text-coffee hover:bg-coffee/8'
              }`}
            >
              {active === cat.id && (
                <motion.div
                  layoutId="active-tab"
                  className="absolute inset-0 rounded-2xl bg-coffee"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative z-10">{cat.emoji}</span>
              <span className="relative z-10">{cat.label}</span>
            </motion.button>
          ))}
        </motion.div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <ProductCard key={item.id} item={item} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
