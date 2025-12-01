"use client"

import { useState, useMemo } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, ArrowRight, ChevronLeft, ShoppingCart } from "lucide-react"
import { DECISION_TREE, DIAGNOSIS_MAPPING, HERBAL_PRODUCTS } from "@/lib/mock-data"

interface AIConsultantModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function AIConsultantModal({ open, onOpenChange }: AIConsultantModalProps) {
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
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onOpenChange(false)
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className="bg-background rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-emerald-500 to-emerald-600 text-white p-6 flex items-center justify-between z-10">
              <div>
                <h2 className="text-2xl font-bold">Konsultan Herbal AI</h2>
                <p className="text-sm text-emerald-100">Diagnosa personal & rekomendasi produk</p>
              </div>
              <button
                onClick={() => onOpenChange(false)}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 md:p-8">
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
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-muted-foreground">
                        Pertanyaan {Math.max(1, history.length)} dari 3-5
                      </span>
                      <span className="text-sm font-semibold text-emerald-600">
                        {Math.round((history.length / 5) * 100)}%
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(history.length / 5) * 100}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600"
                      />
                    </div>
                  </div>

                  {/* Question */}
                  <h3 className="text-2xl font-bold text-foreground mb-8 leading-relaxed text-balance">
                    {currentNode?.question}
                  </h3>

                  {/* Options */}
                  <div className="space-y-3">
                    {currentNode?.options.map((option, index) => (
                      <motion.button
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 10 }}
                        onClick={() => handleOptionClick(option)}
                        className="w-full text-left p-4 rounded-xl border-2 border-border hover:border-emerald-500 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 transition-all duration-200 group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-foreground group-hover:text-emerald-600 transition-colors">
                            {option.text}
                          </span>
                          <ArrowRight className="w-5 h-5 text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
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
                      className="mt-8 px-6 py-3 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors flex items-center gap-2 text-sm font-semibold"
                    >
                      <ChevronLeft className="w-4 h-4" />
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
                  className="space-y-8"
                >
                  {/* Diagnosis Badge */}
                  <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-950/30 dark:to-emerald-900/20 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center flex-shrink-0">
                        <div className="text-2xl">🌿</div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
                          HASIL DIAGNOSA
                        </p>
                        <h3 className="text-2xl font-bold text-foreground">{diagnosis.condition}</h3>
                        <p className="text-sm text-muted-foreground mt-1">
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
                    <h4 className="text-lg font-bold text-foreground mb-4">Saran Perawatan</h4>
                    <div className="space-y-3">
                      {diagnosis.recommendations.map((rec, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="flex gap-4 p-4 rounded-lg bg-muted/50"
                        >
                          <div className="text-emerald-600 font-bold text-lg flex-shrink-0">{idx + 1}.</div>
                          <p className="text-foreground">{rec}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Recommended Products */}
                  <div>
                    <h4 className="text-lg font-bold text-foreground mb-4">Produk yang Direkomendasikan</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {recommendedProducts.map((product, idx) => (
                        <motion.div
                          key={product.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className="border border-border rounded-xl p-4 hover:border-emerald-500 hover:shadow-lg transition-all group"
                        >
                          <div className="w-full h-32 bg-muted rounded-lg mb-3 overflow-hidden">
                            <img
                              src={`/generic-placeholder-graphic.png?key=${product.id}`}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <h5 className="font-bold text-foreground mb-1">{product.name}</h5>
                          <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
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
                  <div className="flex gap-4 pt-4">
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
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
