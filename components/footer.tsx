"use client"

import { motion } from "framer-motion"
import { Leaf, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-t from-emerald-950/10 to-transparent border-t border-border mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-6 h-6 text-emerald-600" />
              <span className="font-bold text-lg text-foreground">Jamukeun</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Platform e-commerce jamu cerdas dengan AI Consultant untuk diagnosis kesehatan alami Anda.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h4 className="font-bold text-foreground mb-4">Navigasi</h4>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-sm text-muted-foreground hover:text-emerald-600 transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#produk" className="text-sm text-muted-foreground hover:text-emerald-600 transition-colors">
                  Produk
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-emerald-600 transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-emerald-600 transition-colors">
                  Blog
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Support */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h4 className="font-bold text-foreground mb-4">Dukungan</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-emerald-600 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-emerald-600 transition-colors">
                  Kebijakan Privasi
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-emerald-600 transition-colors">
                  Syarat & Ketentuan
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-muted-foreground hover:text-emerald-600 transition-colors">
                  Hubungi Kami
                </a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <h4 className="font-bold text-foreground mb-4">Kontak</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 flex-shrink-0" />
                +62 812-3456-7890
              </li>
              <li className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 flex-shrink-0" />
                hello@jamukeun.com
              </li>
              <li className="flex items-start gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                Jakarta, Indonesia
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mb-6" />

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-sm text-muted-foreground">© {currentYear} Jamukeun. Semua hak dilindungi.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-muted-foreground hover:text-emerald-600 transition-colors">
              <span className="text-sm font-semibold">Twitter</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-emerald-600 transition-colors">
              <span className="text-sm font-semibold">Instagram</span>
            </a>
            <a href="#" className="text-muted-foreground hover:text-emerald-600 transition-colors">
              <span className="text-sm font-semibold">LinkedIn</span>
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}
