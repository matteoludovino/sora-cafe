'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';

export default function CartDrawer() {
  const { isOpen, items, closeCart, removeItem, updateQuantity, total } = useCartStore();
  const cartTotal = total();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 z-40 bg-espresso/40 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md shadow-float flex flex-col"
            style={{ background: 'var(--bg-secondary)' }}
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--border)]">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-coffee/10 flex items-center justify-center">
                  <ShoppingBag className="w-4 h-4 text-coffee" />
                </div>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-[var(--text-primary)]">
                    Seu Pedido
                  </h2>
                  <p className="text-xs text-[var(--text-muted)]">
                    {items.length === 0 ? 'Nenhum item' : `${items.length} ${items.length === 1 ? 'item' : 'itens'}`}
                  </p>
                </div>
              </div>
              <motion.button
                onClick={closeCart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-[var(--text-muted)] hover:bg-coffee/8 hover:text-coffee transition-all cursor-none"
              >
                <X className="w-5 h-5" />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              <AnimatePresence mode="popLayout">
                {items.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center justify-center h-64 gap-4"
                  >
                    <div className="w-20 h-20 rounded-3xl bg-coffee/8 flex items-center justify-center">
                      <ShoppingBag className="w-8 h-8 text-coffee/40" />
                    </div>
                    <div className="text-center">
                      <p className="font-serif text-xl text-[var(--text-secondary)]">Carrinho vazio</p>
                    </div>
                  </motion.div>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, x: 30, scale: 0.95 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: -20, scale: 0.95 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      className="flex gap-3 p-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)]"
                    >
                      <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="64px"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-medium text-sm text-[var(--text-primary)] leading-tight truncate">
                            {item.name}
                          </p>
                          <motion.button
                            onClick={() => removeItem(item.id)}
                            whileTap={{ scale: 0.9 }}
                            className="flex-shrink-0 text-[var(--text-muted)] hover:text-red-400 transition-colors cursor-none"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </motion.button>
                        </div>

                        <p className="text-coffee font-semibold text-sm mt-1">
                          R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                        </p>

                        <div className="flex items-center gap-2 mt-2">
                          <motion.button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            whileTap={{ scale: 0.85 }}
                            className="w-6 h-6 rounded-lg bg-coffee/10 flex items-center justify-center text-coffee hover:bg-coffee/20 transition-colors cursor-none"
                          >
                            <Minus className="w-3 h-3" />
                          </motion.button>
                          <motion.span
                            key={item.quantity}
                            initial={{ scale: 1.3 }}
                            animate={{ scale: 1 }}
                            className="w-6 text-center text-sm font-semibold text-[var(--text-primary)]"
                          >
                            {item.quantity}
                          </motion.span>
                          <motion.button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            whileTap={{ scale: 0.85 }}
                            className="w-6 h-6 rounded-lg bg-coffee/10 flex items-center justify-center text-coffee hover:bg-coffee/20 transition-colors cursor-none"
                          >
                            <Plus className="w-3 h-3" />
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
              </AnimatePresence>
            </div>

            {items.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="px-6 py-5 border-t border-[var(--border)] space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-[var(--text-muted)]">
                    <span>Subtotal</span>
                    <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                  <div className="flex justify-between text-sm text-[var(--text-muted)]">
                    <span>Entrega</span>
                    <span className="text-green-600 font-medium">Grátis</span>
                  </div>
                  <div className="flex justify-between font-serif text-xl font-semibold text-[var(--text-primary)] pt-2 border-t border-[var(--border)]">
                    <span>Total</span>
                    <span className="text-coffee">R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-coffee text-cream font-semibold rounded-2xl flex items-center justify-center gap-2 shadow-card hover:bg-coffee-light transition-colors duration-200 cursor-none group"
                >
                  <span>Finalizar Pedido</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <p className="text-center text-xs text-[var(--text-muted)]">
                  Pagamento seguro · Satisfação garantida
                </p>
              </motion.div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
