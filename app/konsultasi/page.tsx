"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, ChevronLeft, ShoppingCart, Leaf } from "lucide-react"
import { DECISION_TREE, DIAGNOSIS_MAPPING, HERBAL_PRODUCTS } from "@/lib/mock-data"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function ConsultationPage() {
  const [currentNodeId, setCurrentNodeId] = useState("start")
  const [diagnosisId, setDiagnosisId] = useState<string | null>(null)
  const [history, setHistory] = useState<string[]>(["start"])

  const currentNode = useMemo(() => DECISION_TREE.find((node) => node.id === currentNodeId), [currentNodeId])

  const diagnosis = useMemo(() => (diagnosisId ? DIAGNOSIS_MAPPING[diagnosisId] : null), [diagnosisId])

  const recommendedProducts = useMemo(() => {
    if (!diagnosis) return []
    return HERBAL_PRODUCTS.filter((p) => diagnosis.productIds.includes(p.id))
  }, [diagnosis])

  const handleOptionClick = (option: (typeof currentNode)["options"][0]) => {
    if (option.diagnosisId) {
      setDiagnosisId(option.diagnosisId)
    } else if (option.nextNodeId) {
      setHistory([...history, option.nextNodeId])
      setCurrentNodeId(option.nextNodeId)
    }
  }

  const handleReset = () => {
    setCurrentNodeId("start")
    setDiagnosisId(null)
    setHistory(["start"])
  }

  const handleBack = () => {
    if (history.length > 1) {
      const newHistory = history.slice(0, -1)
      setHistory(newHistory)
      setCurrentNodeId(newHistory[newHistory.length - 1])
      setDiagnosisId(null)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">AI Herbal Consultant</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-balance">
              Jawab beberapa pertanyaan dan dapatkan diagnosis kesehatan yang personal beserta rekomendasi produk jamu
              terbaik untuk Anda
            </p>
          </motion.div>

          {/* Consultation Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card rounded-2xl shadow-xl border border-border p-8 md:p-12"
          >
            <AnimatePresence mode="wait">
              {!diagnosis ? (
                /* Question Flow */
                <motion.div
                  key={currentNodeId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Progress Bar */}
                  <div className="mb-12">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-semibold text-muted-foreground">
                        Pertanyaan {Math.max(1, history.length)} dari 3-5
                      </span>
                      <span className="text-sm font-semibold text-emerald-600">
                        {Math.round((history.length / 5) * 100)}%
                      </span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(history.length / 5) * 100}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"
                      />
                    </div>
                  </div>

                  {/* Question */}
                  <h2 className="text-3xl font-bold text-foreground mb-10 leading-relaxed text-balance">
                    {currentNode?.question}
                  </h2>

                  {/* Options */}
                  <div className="space-y-4 mb-8">
                    {currentNode?.options.map((option, index) => (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 8 }}
                        onClick={() => handleOptionClick(option)}
                        className="w-full text-left p-6 rounded-xl border-2 border-border hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 transition-all duration-200 group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-lg font-semibold text-foreground group-hover:text-emerald-600 transition-colors">
                            {option.text}
                          </span>
                          <ArrowRight className="w-6 h-6 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                      </motion.button>
                    ))}
                  </div>

                  {/* Back Button */}
                  {history.length > 1 && (
                    <motion.button
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      onClick={handleBack}
                      className="px-6 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors flex items-center gap-2 font-semibold"
                    >
                      <ChevronLeft className="w-5 h-5" />
                      Kembali
                    </motion.button>
                  )}
                </motion.div>
              ) : (
                /* Diagnosis Result */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="space-y-10"
                >
                  {/* Diagnosis Badge */}
                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/20 rounded-2xl p-8 border border-emerald-200 dark:border-emerald-800">
                    <div className="flex items-center gap-6">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                        <div className="text-4xl">🌿</div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-2">
                          HASIL DIAGNOSA
                        </p>
                        <h3 className="text-3xl font-bold text-foreground">{diagnosis.condition}</h3>
                        <p className="text-sm text-muted-foreground mt-2">
                          Tingkat keparahan:{" "}
                          <span className="font-semibold capitalize text-emerald-600">
                            {diagnosis.severity === "ringan"
                              ? "Ringan"
                              : diagnosis.severity === "sedang"
                                ? "Sedang"
                                : "Berat"}
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h4 className="text-2xl font-bold text-foreground mb-6">Saran Perawatan</h4>
                    <div className="space-y-4">
                      {diagnosis.recommendations.map((rec, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex gap-5 p-5 rounded-xl bg-muted/50"
                        >
                          <div className="text-emerald-600 font-bold text-xl flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
                            {idx + 1}
                          </div>
                          <p className="text-foreground leading-relaxed">{rec}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Products */}
                  <div>
                    <h4 className="text-2xl font-bold text-foreground mb-6">Produk yang Direkomendasikan</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {recommendedProducts.map((product, idx) => (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="border border-border rounded-xl p-5 hover:border-emerald-500 hover:shadow-lg transition-all group"
                        >
                          <div className="w-full h-40 bg-muted rounded-lg mb-4 overflow-hidden">
                            <img
                              src={product.image || "/placeholder.svg"}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <h5 className="font-bold text-foreground mb-2">{product.name}</h5>
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{product.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-emerald-600">
                              Rp {product.price.toLocaleString("id-ID")}
                            </span>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                              className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 hover:bg-emerald-200 dark:hover:bg-emerald-900/50 transition-colors"
                            >
                              <ShoppingCart className="w-5 h-5" />
                            </motion.button>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-6 border-t border-border">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleReset}
                      className="flex-1 px-6 py-3 rounded-lg font-semibold text-foreground bg-muted hover:bg-muted/80 transition-colors"
                    >
                      Konsultasi Lagi
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-emerald-500 to-emerald-600 hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
                    >
                      <ShoppingCart className="w-5 h-5" />
                      Beli Produk Rekomendasi
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
