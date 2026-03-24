'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Package, Palette } from 'lucide-react';
import { cn } from '@/lib/utils';
import { navigationItems } from '@/data/navigation';
import { Button } from '@/components/ui';
import { useCart } from '@/context/CartContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { totals, openCart } = useCart();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          isScrolled
            ? 'bg-[#0a0a0f]/90 backdrop-blur-lg shadow-lg shadow-purple-500/5 border-b border-purple-500/10'
            : 'bg-transparent'
        )}
      >
        <div className="container-custom">
          <nav className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
                Shirt Shop
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navigationItems.map((item) => (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    pathname === item.href
                      ? 'bg-purple-500/20 text-purple-400'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  )}
                >
                  {item.title}
                </Link>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Link href="/load-design" className="hidden sm:block">
                <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-white/5 flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  Učitaj dizajn
                </Button>
              </Link>

              <Link href="/track-order" className="hidden sm:block">
                <Button variant="ghost" className="text-gray-400 hover:text-white hover:bg-white/5 flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Prati narudžbu
                </Button>
              </Link>

              <Button 
                variant="ghost" 
                size="icon" 
                className="relative text-gray-400 hover:text-white hover:bg-white/5"
                onClick={openCart}
              >
                <ShoppingBag className="w-5 h-5" />
                {totals.itemCount > 0 && (
                  <motion.span 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-purple-500 text-white text-xs rounded-full flex items-center justify-center"
                  >
                    {totals.itemCount > 99 ? '99+' : totals.itemCount}
                  </motion.span>
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden text-gray-400 hover:text-white hover:bg-white/5"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
              onClick={() => setIsMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-[#0f0f14] border-l border-purple-500/20 shadow-2xl z-50 lg:hidden"
            >
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b border-purple-500/10">
                  <span className="text-lg font-semibold text-white">Meni</span>
                  <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white hover:bg-white/5">
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                <nav className="flex-1 overflow-y-auto p-4">
                  <div className="space-y-1">
                    {navigationItems.map((item) => (
                      <Link
                        key={item.id}
                        href={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={cn(
                          'flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-200',
                          pathname === item.href
                            ? 'bg-purple-500/20 text-purple-400'
                            : 'text-gray-400 hover:bg-white/5 hover:text-white'
                        )}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                </nav>
                <div className="p-4 border-t border-purple-500/10 space-y-4">
                  <Link href="/load-design" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="outline" className="w-full border-gray-600 text-white hover:bg-white/5 flex items-center justify-center gap-2">
                      <Palette className="w-4 h-4" />
                      Učitaj dizajn
                    </Button>
                  </Link>
                  <Link href="/track-order" onClick={() => setIsMenuOpen(false)} className="block mt-3">
                    <Button variant="outline" className="w-full border-gray-600 text-white hover:bg-white/5 flex items-center justify-center gap-2">
                      <Package className="w-4 h-4" />
                      Prati narudžbu
                    </Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
