"use client"

import { motion } from "framer-motion"
import { ShoppingCart, AlertCircle, Leaf } from "lucide-react"
import { HERBAL_PRODUCTS } from "@/lib/mock-data"

export function ProductGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="produk" className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 mb-4">
            <Leaf className="w-4 h-4" />
            <span className="text-sm font-semibold">Koleksi Lengkap</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">Produk Jamu Pilihan Kami</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
            Semua produk kami dibuat dari bahan herbal alami berkualitas premium yang telah melalui seleksi ketat
          </p>
        </motion.div>

        {/* Product Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {HERBAL_PRODUCTS.map((product) => (
            <motion.div
              key={product.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="group bg-card rounded-2xl border border-border overflow-hidden hover:border-emerald-500 hover:shadow-xl transition-all duration-300"
            >
              {/* Product Image */}
              <div className="relative h-40 bg-muted overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />

                {/* Stock Badge */}
                <div className="absolute top-3 right-3">
                  {product.stockStatus === "available" && (
                    <div className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold">Tersedia</div>
                  )}
                  {product.stockStatus === "low" && (
                    <div className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Terbatas
                    </div>
                  )}
                  {product.stockStatus === "critical" && (
                    <div className="px-3 py-1 rounded-full bg-red-500 text-white text-xs font-bold flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Hampir Habis
                    </div>
                  )}
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <button className="w-full py-2 px-3 rounded-lg bg-white/90 hover:bg-white text-emerald-600 font-bold text-sm transition-colors flex items-center justify-center gap-2">
                    <ShoppingCart className="w-4 h-4" />
                    Beli
                  </button>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-5">
                <h3 className="font-bold text-foreground mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                  {product.name}
                </h3>

                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>

                {/* Benefits Tags */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.benefits.slice(0, 2).map((benefit, idx) => (
                    <span
                      key={idx}
                      className="text-xs px-2 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                    >
                      {benefit}
                    </span>
                  ))}
                  {product.benefits.length > 2 && (
                    <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                      +{product.benefits.length - 2} lagi
                    </span>
                  )}
                </div>

                {/* Price & Stock */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="text-2xl font-bold text-emerald-600">Rp {product.price.toLocaleString("id-ID")}</p>
                    <p className="text-xs text-muted-foreground mt-1">Stok: {product.stock}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.15 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 hover:bg-emerald-200 dark:hover:bg-emerald-900/50 flex items-center justify-center transition-colors"
                  >
                    <ShoppingCart className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-4">Tidak menemukan produk yang Anda cari?</p>
          <button className="px-8 py-3 rounded-lg font-bold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:shadow-lg transition-shadow">
            Jelajahi Semua Produk
          </button>
        </motion.div>
      </div>
    </section>
  )
}
