"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ShoppingCart, AlertCircle, Leaf, Filter } from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HERBAL_PRODUCTS } from "@/lib/mock-data"

export default function ProdukPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("semua")
  const [sortBy, setSortBy] = useState<"harga-rendah" | "harga-tinggi" | "populer">("populer")

  const categories = [
    { id: "semua", label: "Semua Produk" },
    { id: "suplemen", label: "Suplemen" },
    { id: "minuman", label: "Minuman" },
    { id: "ekstrak", label: "Ekstrak" },
  ]

  // Filtering logic
  let filteredProducts = HERBAL_PRODUCTS

  if (selectedCategory !== "semua") {
    filteredProducts = filteredProducts.filter((p) => {
      if (selectedCategory === "suplemen") return p.name.includes("Suplemen") || p.name.includes("Kapsul")
      if (selectedCategory === "minuman") return p.name.includes("Minuman") || p.name.includes("Wedang")
      if (selectedCategory === "ekstrak") return p.name.includes("Ekstrak") || p.name.includes("Saripati")
      return true
    })
  }

  // Sorting logic
  if (sortBy === "harga-rendah") filteredProducts = [...filteredProducts].sort((a, b) => a.price - b.price)
  if (sortBy === "harga-tinggi") filteredProducts = [...filteredProducts].sort((a, b) => b.price - a.price)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pt-28 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-16 text-center"
          >
            

            <h1 className="text-4xl md:text-5xl font-semibold mt-6 mb-4 tracking-tight text-foreground text-balance">
              Temukan Produk Herbal Terbaik
            </h1>

            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
              Produk alami berkualitas premium untuk membantu menjaga kesehatan tubuh Anda secara tradisional maupun modern.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-14"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">

              {/* Category Filter */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Filter className="w-4 h-4" /> Kategori
                </label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((cat) => (
                    <motion.button
                      key={cat.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                        ${
                          selectedCategory === cat.id
                            ? "bg-gradient-to-r from-emerald-600 to-emerald-400 text-white shadow-md"
                            : "bg-card border border-border hover:border-emerald-500 text-foreground"
                        }`}
                    >
                      {cat.label}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Sort Filter */}
              <div>
                <label className="block text-sm font-semibold text-foreground mb-3">Urutkan</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground font-medium
                             focus:outline-none focus:border-emerald-500 transition-colors"
                >
                  <option value="populer">Paling Populer</option>
                  <option value="harga-rendah">Harga Terendah</option>
                  <option value="harga-tinggi">Harga Tertinggi</option>
                </select>
              </div>
            </div>

            <p className="text-sm text-muted-foreground">
              Menampilkan <span className="font-semibold">{filteredProducts.length}</span> produk
            </p>
          </motion.div>

          {/* Product Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                className="group bg-card rounded-3xl border border-border overflow-hidden 
                           hover:border-emerald-500 hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden rounded-t-3xl bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    {product.stockStatus === "available" && (
                      <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold">
                        Tersedia
                      </span>
                    )}
                    {product.stockStatus === "low" && (
                      <span className="px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Terbatas
                      </span>
                    )}
                    {product.stockStatus === "critical" && (
                      <span className="px-3 py-1 rounded-full bg-red-500 text-white text-xs font-bold flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> Hampir Habis
                      </span>
                    )}
                  </div>

                  {/* Quick Cart Button */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent 
                                  opacity-0 group-hover:opacity-100 transition-opacity duration-300 
                                  flex items-end p-4">
                    <button className="w-full py-2 px-3 rounded-lg bg-white/90 text-emerald-600 font-semibold text-sm hover:bg-white transition-colors flex items-center justify-center gap-2">
                      <ShoppingCart className="w-4 h-4" /> Beli Sekarang
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <h3 className="font-semibold text-lg text-foreground mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                    {product.name}
                  </h3>

                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>

                  {/* Benefits */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {product.benefits.slice(0, 2).map((b, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300"
                      >
                        {b}
                      </span>
                    ))}
                    {product.benefits.length > 2 && (
                      <span className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground">
                        +{product.benefits.length - 2} lagi
                      </span>
                    )}
                  </div>

                  {/* Price + Button */}
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-400 bg-clip-text text-transparent">
                        Rp {product.price.toLocaleString("id-ID")}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">Stok: {product.stock}</p>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/20 text-emerald-600 hover:bg-emerald-200 dark:hover:bg-emerald-900/40 flex items-center justify-center transition-colors"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
              <p className="text-lg text-muted-foreground">Tidak ada produk yang sesuai dengan filter Anda</p>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
