"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { Leaf, Menu, X } from "lucide-react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 glass-effect border-b"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 10 }}
              className="w-10 h-10 rounded-lg bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center group-hover:shadow-lg transition-shadow"
            >
              <Leaf className="w-6 h-6 text-white" />
            </motion.div>
            <span className="font-bold text-xl text-foreground hidden sm:inline">Jamukeun</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium">
              Beranda
            </Link>
            <Link href="/konsultasi" className="text-foreground hover:text-primary transition-colors font-medium">
              Konsultasi AI
            </Link>
             <Link href="/produk" className="text-foreground hover:text-primary transition-colors font-medium">
              Produk
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button className="px-6 py-2 rounded-lg font-semibold text-emerald-600 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 transition-colors">
              Masuk
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/20 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden pb-4 space-y-2"
          >
            <Link href="/" className="block px-4 py-2 text-foreground hover:bg-white/20 rounded-lg">
              Beranda
            </Link>
            <Link href="/konsultasi" className="block px-4 py-2 text-foreground hover:bg-white/20 rounded-lg">
              Konsultasi AI
            </Link>
            <Link href="#produk" className="block px-4 py-2 text-foreground hover:bg-white/20 rounded-lg">
              Produk
            </Link>
            <a href="#tentang" className="block px-4 py-2 text-foreground hover:bg-white/20 rounded-lg">
              Tentang
            </a>
          </motion.div>
        )}
      </div>
    </motion.nav>
  )
}
