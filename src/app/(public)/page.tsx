'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Shirt,
  Zap,
  Star,
  HeartHandshake,
  Shield,
  Save,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '@/components/ui';
import { fetchHeaderProducts } from '@/lib/data-fetching';
import type { HeaderProduct } from '@/lib/data-fetching';

const ModelViewer = dynamic(() => import('@/components/3d/ModelViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin" />
    </div>
  ),
});

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

export default function HomePage() {
  const [headerProduct, setHeaderProduct] = useState<HeaderProduct | null>(null);

  useEffect(() => {
    async function loadProduct() {
      try {
        const products = await fetchHeaderProducts();
        if (products.length > 0) {
          setHeaderProduct(products[0]);
        }
      } catch (e) {
        // Fallback — no product loaded
      }
    }
    loadProduct();
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">

      {/* ═══════════════════════════ HERO ═══════════════════════════ */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/8 rounded-full blur-[100px]" />
        </div>

        <div className="container-custom relative z-10 grid lg:grid-cols-2 gap-12 items-center py-16">
          {/* Left Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
          >
            <motion.span
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              3D Personalizacija
            </motion.span>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6"
            >
              Dizajniraj svoju{' '}
              <span className="bg-gradient-to-r from-purple-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                savršenu
              </span>{' '}
              majicu
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-gray-400 text-lg md:text-xl max-w-lg mb-8 leading-relaxed"
            >
              Postavi svoj dizajn na majicu u realnom vremenu koristeći naš
              interaktivni 3D editor. Rotiraj, zumiraj i prilagodi svaki detalj.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <Link href="/editor">
                <span className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-purple-600/25 hover:shadow-purple-500/40">
                  Započni dizajniranje
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
              <Link href="/how-it-works">
                <span className="inline-flex items-center gap-2 px-8 py-4 bg-[#111118] border border-white/[0.08] hover:border-purple-500/30 text-gray-300 hover:text-white font-semibold rounded-xl transition-all duration-300">
                  Kako funkcionira
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right — 3D Model */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative w-full flex items-center justify-center"
          >
            <div className="relative w-full max-w-md">
            {/* Glow effect behind card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600/50 via-violet-600/50 to-fuchsia-600/50 rounded-3xl blur-xl opacity-50" />

            <Link href="/editor">
              <div className="relative bg-gradient-to-br from-[#1a1a2e] to-[#16162a] rounded-2xl border border-purple-500/20 overflow-hidden cursor-pointer hover:border-purple-500/50 transition-colors">
                <div className="aspect-square relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-violet-900/10 to-fuchsia-900/20" />
                  <ModelViewer
                    modelPath="/shirt/scene.gltf"
                    color={headerProduct?.modelColor}
                    zoom={headerProduct?.zoomHeader ?? 5.5}
                    autoRotate={true}
                    interactive={false}
                    className="w-full h-full"
                    showShadow={true}
                    variant="card"
                  />
                </div>
              </div>
            </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════ HOW IT WORKS STEPS ═══════════════════════════ */}
      <section className="py-24 bg-[#0a0a0f] relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/5 to-transparent" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-5">
              <Sparkles className="w-4 h-4" />
              Proces
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Kako do tvoje{' '}
              <span className="gradient-text">majice</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Jednostavan proces u 4 koraka — od dizajna do isporuke na kućnu adresu.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-5">
            {[
              {
                step: '01',
                icon: Shirt,
                title: 'Otvori editor',
                description: 'Klikni na dugme i otvori naš interaktivni 3D editor za majice.',
              },
              {
                step: '02',
                icon: Sparkles,
                title: 'Kreiraj dizajn',
                description: 'Dodaj slike i tekst, prilagodi poziciju, veličinu i boje u realnom vremenu.',
              },
              {
                step: '03',
                icon: Save,
                title: 'Sačuvaj i naruči',
                description: 'Pregledaj dizajn u 3D, sačuvaj kod dizajna i dodaj u korpu.',
              },
              {
                step: '04',
                icon: ArrowRight,
                title: 'Primi narudžbu',
                description: 'Mi štampamo tvoj dizajn u vrhunskoj kvaliteti i dostavljamo na tvoju adresu.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#111118] border border-white/[0.06] p-6 h-full hover:border-purple-500/20 transition-all duration-500">
                  <div className="absolute -top-12 -right-12 w-24 h-24 bg-purple-600/[0.04] rounded-full blur-2xl group-hover:bg-purple-600/[0.1] transition-all duration-700" />

                  <div className="relative">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-violet-500/20 border border-purple-500/20">
                        <span className="text-sm font-bold bg-gradient-to-r from-purple-400 to-fuchsia-400 bg-clip-text text-transparent">
                          {item.step}
                        </span>
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center">
                        <item.icon className="w-4 h-4 text-purple-400/80" />
                      </div>
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2 group-hover:text-purple-50 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ WHY US ═══════════════════════════ */}
      <section className="py-24 bg-[#0a0a0f] relative">
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Zašto odabrati nas
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Kombinujemo vrhunsku tehnologiju sa pažnjom za detalje da bi svaka majica bila savršena.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: Zap,
                title: 'Brza izrada',
                description: 'Tvoj dizajn se štampa i priprema za slanje u najkraćem roku.',
              },
              {
                icon: Star,
                title: 'Vrhunski kvalitet',
                description: 'Koristimo profesionalnu opremu i premium materijale za trajan print.',
              },
              {
                icon: HeartHandshake,
                title: 'Podrška uživo',
                description: 'Naš tim je tu da pomogne sa bilo kojim pitanjem ili zahtjevom.',
              },
              {
                icon: Shield,
                title: 'Sigurna narudžba',
                description: 'Tvoji podaci su zaštićeni, a plaćanje jednostavno i sigurno.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#111118] border border-white/[0.06] p-6 h-full hover:border-purple-500/20 transition-all duration-500">
                  <div className="absolute -top-12 -right-12 w-24 h-24 bg-purple-600/[0.04] rounded-full blur-2xl group-hover:bg-purple-600/[0.1] transition-all duration-700" />

                  <div className="relative">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500/15 to-violet-500/15 border border-purple-500/15 flex items-center justify-center mb-4">
                      <item.icon className="w-5 h-5 text-purple-400" />
                    </div>
                    <h3 className="text-base font-semibold text-white mb-2 group-hover:text-purple-50 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════ DESIGN CODES / LOAD DESIGN ═══════════════════════════ */}
      <section className="py-20 bg-[#0a0a0f] relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/5 to-transparent" />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-3xl bg-[#111118] border border-white/[0.06]">
              <div className="absolute -top-40 -left-40 w-80 h-80 bg-purple-600/[0.08] rounded-full blur-3xl" />
              <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-fuchsia-600/[0.06] rounded-full blur-3xl" />

              <div className="relative grid md:grid-cols-2 gap-0 items-center">
                {/* Content */}
                <div className="p-8 md:p-12 lg:p-16">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/15 text-purple-400 text-xs font-semibold uppercase tracking-wider mb-5">
                    <Save className="w-3.5 h-3.5" />
                    Dizajn kodovi
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                    Sačuvaj i nastavi{' '}
                    <span className="bg-gradient-to-r from-purple-500 to-fuchsia-500 bg-clip-text text-transparent">
                      bilo kada
                    </span>
                  </h3>

                  <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-6">
                    Svaki dizajn koji kreiraš dobiva jedinstveni kod. Sačuvaj ga
                    i vrati se bilo kada da nastaviš gdje si stao — bez gubljenja posla.
                  </p>

                  <ul className="space-y-3 mb-8">
                    {[
                      'Jedinstveni kod za svaki dizajn',
                      'Nastavi uređivanje u bilo koje vrijeme',
                      'Dijeli dizajn sa prijateljima',
                    ].map((text) => (
                      <li key={text} className="flex items-center gap-3 text-sm text-gray-400">
                        <div className="w-5 h-5 rounded-full bg-purple-500/15 flex items-center justify-center flex-shrink-0">
                          <Sparkles className="w-3 h-3 text-purple-400" />
                        </div>
                        {text}
                      </li>
                    ))}
                  </ul>

                  <Link href="/load-design">
                    <span className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:shadow-lg hover:shadow-purple-600/25">
                      Učitaj dizajn
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </Link>
                </div>

                {/* Visual Side */}
                <div className="hidden md:flex items-center justify-center p-8 md:p-12">
                  <div className="relative w-full max-w-xs">
                    {/* Decorative code card */}
                    <div className="relative bg-[#0a0a0f] border border-white/[0.08] rounded-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                      <div className="flex items-center gap-2 mb-4">
                        <div className="w-3 h-3 rounded-full bg-red-500/60" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                        <div className="w-3 h-3 rounded-full bg-green-500/60" />
                      </div>
                      <div className="space-y-3">
                        <div className="text-xs text-gray-600 font-mono">// Tvoj dizajn kod</div>
                        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg px-4 py-3">
                          <span className="text-purple-400 font-mono text-lg font-bold tracking-widest">SS-X7K9M</span>
                        </div>
                        <div className="flex gap-2">
                          <div className="h-2 bg-white/[0.06] rounded-full w-16" />
                          <div className="h-2 bg-white/[0.04] rounded-full w-24" />
                        </div>
                        <div className="flex gap-2">
                          <div className="h-2 bg-white/[0.05] rounded-full w-20" />
                          <div className="h-2 bg-white/[0.03] rounded-full w-12" />
                        </div>
                      </div>
                    </div>
                    {/* Shadow card behind */}
                    <div className="absolute inset-0 bg-[#0a0a0f] border border-white/[0.04] rounded-2xl -rotate-3 -z-10" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════ FINAL CTA ═══════════════════════════ */}
      <section className="py-24 bg-gradient-to-b from-[#0a0a0f] to-[#0c0c14] relative">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/[0.06] rounded-full blur-[120px]" />
        </div>
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">
              Spreman za{' '}
              <span className="bg-gradient-to-r from-purple-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                kreiranje
              </span>
              ?
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-lg mx-auto">
              Započni personalizaciju svoje majice danas — postavi dizajn, naruči i primi na kućnu adresu.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/editor">
                <span className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-purple-600/25 hover:shadow-purple-500/40">
                  Otvori editor
                  <ArrowRight className="w-5 h-5" />
                </span>
              </Link>
              <Link href="/how-it-works">
                <span className="inline-flex items-center gap-2 px-8 py-4 bg-[#111118] border border-white/[0.08] hover:border-purple-500/30 text-gray-300 hover:text-white font-semibold rounded-xl transition-all duration-300">
                  Kako funkcionira
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
