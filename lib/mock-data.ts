// Mock data untuk produk jamu dan AI Consultant decision tree

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  ingredients: string[]
  benefits: string[]
  stockStatus: "available" | "low" | "critical"
  stock: number
}

export interface DiagnosisResult {
  condition: string
  severity: "ringan" | "sedang" | "berat"
  recommendations: string[]
  productIds: string[]
}

export interface DecisionNode {
  id: string
  question: string
  type: "diagnosis" | "followup" | "symptom"
  options: {
    text: string
    nextNodeId?: string
    diagnosisId?: string
  }[]
}

// Mock Data: Produk Jamu
export const HERBAL_PRODUCTS: Product[] = [
  {
    id: "prod-001",
    name: "Jahe Merah Suplemen",
    description: "Suplemen jahe merah murni berkualitas premium untuk mengatasi masuk angin dan pegal linu",
    price: 45000,
    image: "/traditional-herbal-ginger-supplement-red.jpg",
    ingredients: ["Jahe Merah", "Madu Alami", "Ekstrak Kunyit"],
    benefits: ["Menghangatkan badan", "Meredakan pegal linu", "Meningkatkan imunitas"],
    stockStatus: "available",
    stock: 156,
  },
  {
    id: "prod-002",
    name: "Kunyit Asam Serbuk",
    description: "Minuman herbal tradisional untuk mengatasi asam lambung dan gangguan pencernaan",
    price: 35000,
    image: "/traditional-turmeric-tamarind-herbal-drink.jpg",
    ingredients: ["Kunyit", "Asam Jawa", "Gula Aren"],
    benefits: ["Menyegarkan", "Membantu pencernaan", "Meredakan asam lambung"],
    stockStatus: "available",
    stock: 234,
  },
  {
    id: "prod-003",
    name: "Beras Kencur Tradisional",
    description: "Ramuan kencur klasik untuk mengatasi batuk ringan dan flu",
    price: 28000,
    image: "/traditional-kencur-herbal-remedy-rice-powder.jpg",
    ingredients: ["Beras", "Kencur", "Jahe", "Gula Kelapa"],
    benefits: ["Meredakan batuk", "Menghangatkan tubuh", "Menenangkan pernapasan"],
    stockStatus: "available",
    stock: 89,
  },
  {
    id: "prod-004",
    name: "Temu Lawak Kapsul",
    description: "Ekstrak temu lawak dalam bentuk kapsul untuk stamina dan imunitas maksimal",
    price: 55000,
    image: "/herbal-turmeric-capsule-supplement-premium.jpg",
    ingredients: ["Temu Lawak", "Temulawak", "Penyerap Alami"],
    benefits: ["Meningkatkan stamina", "Daya tahan tubuh", "Energi sepanjang hari"],
    stockStatus: "low",
    stock: 12,
  },
  {
    id: "prod-005",
    name: "Daun Sirsak Ekstrak",
    description: "Ekstrak murni daun sirsak untuk meningkatkan kesehatan dan vitalitas",
    price: 65000,
    image: "/soursop-leaf-herbal-extract-premium-supplement.jpg",
    ingredients: ["Daun Sirsak Murni", "Penstabil Alami"],
    benefits: ["Meningkatkan vitalitas", "Kesehatan optimal", "Energi berkelanjutan"],
    stockStatus: "available",
    stock: 67,
  },
  {
    id: "prod-006",
    name: "Wedang Ronde Premium",
    description: "Minuman hangat tradisional dengan jahe dan gula merah untuk kehangatan tubuh",
    price: 32000,
    image: "/traditional-warm-herbal-drink-ginger-sweet.jpg",
    ingredients: ["Jahe", "Gula Merah", "Ronde Tepung"],
    benefits: ["Menghangatkan badan", "Nyaman saat cuaca dingin", "Penyegarnya tubuh"],
    stockStatus: "critical",
    stock: 5,
  },
  {
    id: "prod-007",
    name: "Jamu Kudu Laos",
    description: "Jamu tradisional dengan lengkuas untuk meningkatkan nafsu makan dan pencernaan",
    price: 38000,
    image: "/traditional-herbal-jamu-galangal-remedy.jpg",
    ingredients: ["Lengkuas", "Jahe", "Kulit Lemon"],
    benefits: ["Meningkatkan nafsu makan", "Lancar pencernaan", "Meredakan mual"],
    stockStatus: "available",
    stock: 123,
  },
  {
    id: "prod-008",
    name: "Saripati Kental Suplemen",
    description: "Konsentrat jamu kental dengan nutrisi lengkap untuk kesehatan optimal",
    price: 72000,
    image: "/concentrated-herbal-extract-supplement-potent.jpg",
    ingredients: ["Multi Herbal", "Ekstrak Sayur", "Madu Murni"],
    benefits: ["Nutrisi lengkap", "Kesehatan optimal", "Daya tahan maksimal"],
    stockStatus: "available",
    stock: 45,
  },
]

// Decision Tree untuk AI Consultant
export const DECISION_TREE: DecisionNode[] = [
  {
    id: "start",
    question: "Selamat datang di AI Herbal Consultant! Apa keluhan utama Anda hari ini?",
    type: "diagnosis",
    options: [
      { text: "Pegal Linu", nextNodeId: "pegal-followup" },
      { text: "Batuk & Flu", nextNodeId: "batuk-followup" },
      { text: "Asam Lambung", nextNodeId: "asam-followup" },
      { text: "Kurang Stamina", nextNodeId: "stamina-followup" },
      { text: "Masuk Angin", nextNodeId: "angin-followup" },
    ],
  },
  {
    id: "pegal-followup",
    question: "Pegal linu yang Anda rasakan, sudah berapa lama?",
    type: "symptom",
    options: [
      { text: "Baru beberapa jam", diagnosisId: "pegal-ringan" },
      { text: "Sudah 1-2 hari", diagnosisId: "pegal-sedang" },
      { text: "Sudah lebih dari 3 hari", diagnosisId: "pegal-berat" },
    ],
  },
  {
    id: "batuk-followup",
    question: "Jenis batuk yang Anda alami?",
    type: "symptom",
    options: [
      { text: "Batuk kering ringan", diagnosisId: "batuk-ringan" },
      { text: "Batuk produktif (ada dahak)", diagnosisId: "batuk-sedang" },
      { text: "Batuk disertai demam tinggi", nextNodeId: "batuk-berat-check" },
    ],
  },
  {
    id: "batuk-berat-check",
    question: "Apakah Anda juga mengalami demam tinggi?",
    type: "symptom",
    options: [
      { text: "Ya, demam di atas 38°C", diagnosisId: "batuk-berat" },
      { text: "Tidak, hanya batuk saja", diagnosisId: "batuk-sedang" },
    ],
  },
  {
    id: "asam-followup",
    question: "Berapa sering Anda mengalami asam lambung?",
    type: "symptom",
    options: [
      { text: "Jarang (1-2 kali sebulan)", diagnosisId: "asam-ringan" },
      { text: "Sering (beberapa hari sekali)", diagnosisId: "asam-sedang" },
      { text: "Sangat sering (hampir setiap hari)", diagnosisId: "asam-berat" },
    ],
  },
  {
    id: "stamina-followup",
    question: "Sejak kapan Anda merasa kurang stamina?",
    type: "symptom",
    options: [
      { text: "Baru-baru ini (1-2 minggu)", diagnosisId: "stamina-ringan" },
      { text: "Sudah lumayan lama (1-2 bulan)", diagnosisId: "stamina-sedang" },
      { text: "Sangat lama (lebih dari 2 bulan)", diagnosisId: "stamina-berat" },
    ],
  },
  {
    id: "angin-followup",
    question: "Gejala masuk angin yang Anda rasakan?",
    type: "symptom",
    options: [
      { text: "Hanya merasa dingin", diagnosisId: "angin-ringan" },
      { text: "Merasa dingin + pusing", diagnosisId: "angin-sedang" },
      { text: "Dingin + pusing + mual", diagnosisId: "angin-berat" },
    ],
  },
]

// Mapping diagnosis ke produk dan hasil
export const DIAGNOSIS_MAPPING: Record<string, DiagnosisResult> = {
  "pegal-ringan": {
    condition: "Pegal Linu Ringan",
    severity: "ringan",
    recommendations: [
      "Istirahat yang cukup",
      "Konsumsi jamu jahe merah untuk menghangatkan",
      "Oleskan minyak herbal pada area yang terasa pegal",
    ],
    productIds: ["prod-001", "prod-003"],
  },
  "pegal-sedang": {
    condition: "Pegal Linu Sedang",
    severity: "sedang",
    recommendations: [
      "Olahraga ringan dan peregangan",
      "Konsumsi jamu jahe merah secara teratur",
      "Perbanyak minum air hangat",
      "Pertimbangkan pijat refleksi",
    ],
    productIds: ["prod-001", "prod-004", "prod-007"],
  },
  "pegal-berat": {
    condition: "Pegal Linu Parah",
    severity: "berat",
    recommendations: [
      "Konsultasikan dengan dokter spesialis",
      "Konsumsi suplemen temu lawak kapsul",
      "Hindari aktivitas berat",
      "Terapi panas dapat membantu",
    ],
    productIds: ["prod-004", "prod-001"],
  },
  "batuk-ringan": {
    condition: "Batuk Ringan",
    severity: "ringan",
    recommendations: ["Perbanyak minum air hangat", "Konsumsi beras kencur tradisional", "Istirahat cukup malam"],
    productIds: ["prod-003", "prod-001"],
  },
  "batuk-sedang": {
    condition: "Batuk Produktif",
    severity: "sedang",
    recommendations: [
      "Minum jahe merah yang hangat",
      "Terhindari dari udara dingin",
      "Konsumsi beras kencur 2x sehari",
      "Gunakan madu murni sebagai peredam batuk",
    ],
    productIds: ["prod-003", "prod-001", "prod-006"],
  },
  "batuk-berat": {
    condition: "Batuk Disertai Demam Tinggi",
    severity: "berat",
    recommendations: [
      "Segera konsultasi dengan dokter",
      "Istirahat total dan isolasi diri",
      "Gunakan jamu untuk mendukung proses penyembuhan",
      "Monitor suhu tubuh secara berkala",
    ],
    productIds: ["prod-001", "prod-003"],
  },
  "asam-ringan": {
    condition: "Asam Lambung Ringan",
    severity: "ringan",
    recommendations: [
      "Kurangi makanan pedas dan berminyak",
      "Minum kunyit asam serbuk setelah makan",
      "Makan dalam porsi kecil tapi sering",
    ],
    productIds: ["prod-002", "prod-007"],
  },
  "asam-sedang": {
    condition: "Asam Lambung Kronis",
    severity: "sedang",
    recommendations: [
      "Konsumsi kunyit asam secara rutin (2x sehari)",
      "Hindari pemicu asam lambung",
      "Minum air putih hangat saat pagi hari",
      "Jangan tidur langsung setelah makan",
    ],
    productIds: ["prod-002", "prod-004", "prod-007"],
  },
  "asam-berat": {
    condition: "Asam Lambung Berat",
    severity: "berat",
    recommendations: [
      "Konsultasi dokter spesialis pencernaan",
      "Konsumsi kunyit asam setiap hari",
      "Hindari semua pemicu asam lambung",
      "Pertimbangkan perubahan gaya hidup signifikan",
    ],
    productIds: ["prod-002", "prod-004"],
  },
  "stamina-ringan": {
    condition: "Kurang Stamina Ringan",
    severity: "ringan",
    recommendations: [
      "Tingkatkan olahraga secara berkala",
      "Konsumsi suplemen penambah stamina",
      "Istirahat malam yang cukup (7-8 jam)",
    ],
    productIds: ["prod-004", "prod-005", "prod-008"],
  },
  "stamina-sedang": {
    condition: "Kurang Stamina Sedang",
    severity: "sedang",
    recommendations: [
      "Konsumsi temu lawak kapsul secara rutin",
      "Olahraga 3x seminggu minimal 30 menit",
      "Perbaiki pola makan dengan gizi seimbang",
      "Hindari stress berlebihan",
    ],
    productIds: ["prod-004", "prod-005", "prod-008"],
  },
  "stamina-berat": {
    condition: "Kurang Stamina Kronis",
    severity: "berat",
    recommendations: [
      "Konsultasikan dengan dokter untuk evaluasi menyeluruh",
      "Konsumsi suplemen herbal premium secara konsisten",
      "Ubah gaya hidup menjadi lebih sehat",
      "Tidur cukup dan kelola stress dengan baik",
    ],
    productIds: ["prod-005", "prod-008", "prod-004"],
  },
  "angin-ringan": {
    condition: "Masuk Angin Ringan",
    severity: "ringan",
    recommendations: [
      "Istirahat sebentar dan bergerak ke tempat yang hangat",
      "Minum jamu jahe merah yang hangat",
      "Hindari angin langsung",
    ],
    productIds: ["prod-001", "prod-006"],
  },
  "angin-sedang": {
    condition: "Masuk Angin Sedang",
    severity: "sedang",
    recommendations: [
      "Istirahat di tempat yang hangat",
      "Minum wedang ronde atau jamu jahe secara berkala",
      "Pijat dengan minyak herbal",
      "Hindari aktivitas berat",
    ],
    productIds: ["prod-001", "prod-006", "prod-003"],
  },
  "angin-berat": {
    condition: "Masuk Angin Parah",
    severity: "berat",
    recommendations: [
      "Istirahat total dan hindari aktivitas apapun",
      "Konsumsi jamu jahe dan beras kencur bergantian",
      "Tetap hangat dan jaga kelembaban ruangan",
      "Jika tidak membaik, konsultasikan dengan dokter",
    ],
    productIds: ["prod-001", "prod-003", "prod-006"],
  },
}
