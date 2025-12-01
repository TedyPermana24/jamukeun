"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Leaf } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative w-full h-screen flex items-center px-6 lg:px-16 overflow-hidden bg-background">
      
      {/* Soft Glow Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[20%] w-[400px] h-[400px] bg-emerald-200/25 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-15%] right-[10%] w-[520px] h-[520px] bg-emerald-100/20 rounded-full blur-3xl"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="relative max-w-5xl mx-auto text-center"
      >
        {/* Tagline */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-sm tracking-widest uppercase text-muted-foreground"
        >
          Jamu × Teknologi
        </motion.span>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mt-5 text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-tight text-foreground"
        >
          Solusi Kesehatan  
          <span className="block bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
            Berbasis Herbal Alami
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          Konsultasi AI yang memberikan rekomendasi jamu sesuai kebutuhan tubuh. 
          Pendekatan modern yang tetap setia pada tradisi.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.55 }}
          className="mt-14 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/konsultasi" className="w-full sm:w-auto">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-4 rounded-full font-medium flex items-center justify-center gap-2 text-white 
                        bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-lg shadow-emerald-600/20"
            >
              <Leaf className="w-5 h-5" />
              Mulai Konsultasi
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>

          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="px-8 py-4 rounded-full border border-emerald-300/40 text-emerald-600 
                       dark:text-emerald-300 font-medium backdrop-blur-sm"
          >
            Lihat Produk
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}
