import type { Language } from "@/components/LanguageProvider";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  HONORS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type CertificationItem,
  type EducationItem,
  type ExperienceItem,
  type HonorItem,
  type ProjectCaseStudy,
  type SkillGroup,
} from "@/data/portfolio";

export interface UiCopy {
  nav: {
    projects: string;
    experience: string;
    education: string;
    certifications: string;
    contact: string;
  };
  hero: {
    viewProjects: string;
    copyEmail: string;
    emailCopied: string;
    copyShort: string;
    copiedShort: string;
    metaLocation: string;
    metaLocationVal: string;
    metaEducation: string;
    metaEducationVal: string;
    metaBootcamp: string;
    metaBootcampVal: string;
    metaLanguages: string;
    metaLanguagesVal: string;
  };
  sections: {
    projectsTitle: string;
    projectsLead: string;
    viewDetails: string;
    liveDemoBadge: string;
    tryLiveDemo: string;
    experienceTitle: string;
    experienceLead: string;
    educationTitle: string;
    educationLead: string;
    honorsTitle: string;
    honorsLead: string;
    skillsTitle: string;
    skillsLead: string;
    certificationsTitle: string;
    certificationsLead: string;
    certYear: string;
    certName: string;
    certIssuer: string;
    certCredential: string;
    verify: string;
  };
  detail: {
    allProjects: string;
    problemTitle: string;
    primaryMetricPrefix: string;
    resultsTitle: string;
    conclusionTitle: string;
    conclusionLead: string;
    keyTradeOff: string;
    scopeNote: string;
    prevProject: string;
    nextProject: string;
    play: string;
    pause: string;
    fullscreen: string;
    cmBaseline: string;
    cmFinal: string;
    cmCorner: string;
    cmPredPrefix: string;
    cmActualPrefix: string;
    swipeTable: string;
  };
  footer: {
    contactHeading: string;
    contactNote: string;
    emailLabel: string;
    phoneLabel: string;
  };
}

export const UI_COPY: Record<Language, UiCopy> = {
  en: {
    nav: {
      projects: "Projects",
      experience: "Experience",
      education: "Education",
      certifications: "Certifications",
      contact: "Contact",
    },
    hero: {
      viewProjects: "View projects",
      copyEmail: "Copy email",
      emailCopied: "Email copied",
      copyShort: "Copy",
      copiedShort: "Copied",
      metaLocation: "Location",
      metaLocationVal: "Semarang, Central Java",
      metaEducation: "Education",
      metaEducationVal: "B.CS Informatics, Telkom University (GPA 3.85)",
      metaBootcamp: "Bootcamp",
      metaBootcampVal: "Data Science & ML, Dibimbing.id",
      metaLanguages: "Languages",
      metaLanguagesVal: "Indonesian (Native), English (B2 EPrT)",
    },
    sections: {
      projectsTitle: "Selected projects",
      projectsLead:
        "Four projects with baseline comparisons: churn prediction, image classification, CPU NLP deployment, and RAG evaluation.",
      viewDetails: "View details",
      liveDemoBadge: "Live CSV predictor",
      tryLiveDemo: "Try live demo",
      experienceTitle: "Work experience",
      experienceLead:
        "Hospital web systems, clinical data validation, and healthcare education content.",
      educationTitle: "Education",
      educationLead:
        "Informatics degree from Telkom University and a Data Science & ML bootcamp.",
      honorsTitle: "Honors",
      honorsLead: "Published and presented research at an IEEE-affiliated conference.",
      skillsTitle: "Technical skills",
      skillsLead:
        "Tools, languages, and databases I use in analytics and ML projects.",
      certificationsTitle: "Certifications",
      certificationsLead:
        "Completed courses in data analysis, SQL, Power BI, and AI fundamentals.",
      certYear: "Year",
      certName: "Certification",
      certIssuer: "Issuer",
      certCredential: "Credential",
      verify: "Verify",
    },
    detail: {
      allProjects: "All projects",
      problemTitle: "Problem and dataset",
      primaryMetricPrefix: "Primary metric:",
      resultsTitle: "Baseline vs. final results",
      conclusionTitle: "Conclusion and impact",
      conclusionLead: "Main result and practical trade-off.",
      keyTradeOff: "Main trade-off:",
      scopeNote: "Scope note:",
      prevProject: "Previous project",
      nextProject: "Next project",
      play: "Play",
      pause: "Pause",
      fullscreen: "Fullscreen",
      cmBaseline: "Baseline (validation)",
      cmFinal: "Tuned model (validation)",
      cmCorner: "Actual / Predicted",
      cmPredPrefix: "Pred:",
      cmActualPrefix: "Actual:",
      swipeTable: "Swipe to view all columns →",
    },
    footer: {
      contactHeading: "Contact",
      contactNote:
        "Based in Semarang, Central Java, Indonesia. Email me or message me on LinkedIn about data science roles or project work.",
      emailLabel: "Email",
      phoneLabel: "Phone / WhatsApp",
    },
  },
  id: {
    nav: {
      projects: "Proyek",
      experience: "Pengalaman",
      education: "Pendidikan",
      certifications: "Sertifikasi",
      contact: "Kontak",
    },
    hero: {
      viewProjects: "Lihat proyek",
      copyEmail: "Salin email",
      emailCopied: "Email disalin",
      copyShort: "Salin",
      copiedShort: "Disalin",
      metaLocation: "Lokasi",
      metaLocationVal: "Semarang, Jawa Tengah",
      metaEducation: "Pendidikan",
      metaEducationVal: "S1 Informatika, Universitas Telkom (IPK 3.85)",
      metaBootcamp: "Bootcamp",
      metaBootcampVal: "Data Science & ML, Dibimbing.id",
      metaLanguages: "Bahasa",
      metaLanguagesVal: "Indonesia (Native), Inggris (B2 EPrT)",
    },
    sections: {
      projectsTitle: "Proyek pilihan",
      projectsLead:
        "Empat proyek lengkap dengan perbandingan baseline: prediksi churn, klasifikasi gambar, model NLP di CPU, dan evaluasi RAG.",
      viewDetails: "Lihat detail",
      liveDemoBadge: "Demo prediksi CSV",
      tryLiveDemo: "Coba prediksi",
      experienceTitle: "Pengalaman kerja",
      experienceLead:
        "Sistem web rumah sakit, validasi data klinis, dan konten edukasi kesehatan.",
      educationTitle: "Pendidikan",
      educationLead:
        "S1 Informatika Universitas Telkom dan bootcamp Data Science & ML.",
      honorsTitle: "Penghargaan & publikasi",
      honorsLead: "Makalah riset yang dipublikasikan dan dipresentasikan di konferensi berafiliasi IEEE.",
      skillsTitle: "Keahlian teknis",
      skillsLead:
        "Bahasa pemrograman, library, dan database yang saya pakai di proyek data dan ML.",
      certificationsTitle: "Sertifikasi",
      certificationsLead:
        "Pelatihan yang telah diselesaikan di bidang analisis data, SQL, Power BI, dan dasar AI.",
      certYear: "Tahun",
      certName: "Sertifikasi",
      certIssuer: "Penerbit",
      certCredential: "Kredensial",
      verify: "Verifikasi",
    },
    detail: {
      allProjects: "Semua proyek",
      problemTitle: "Masalah dan dataset",
      primaryMetricPrefix: "Metrik utama:",
      resultsTitle: "Baseline vs. hasil akhir",
      conclusionTitle: "Kesimpulan dan dampak bisnis",
      conclusionLead: "Hasil utama dan trade-off di lapangan.",
      keyTradeOff: "Trade-off utama:",
      scopeNote: "Catatan batasan:",
      prevProject: "Proyek sebelumnya",
      nextProject: "Proyek berikutnya",
      play: "Putar",
      pause: "Jeda",
      fullscreen: "Layar penuh",
      cmBaseline: "Baseline (validasi)",
      cmFinal: "Model akhir (validasi)",
      cmCorner: "Aktual / Prediksi",
      cmPredPrefix: "Pred:",
      cmActualPrefix: "Aktual:",
      swipeTable: "Geser untuk lihat semua kolom →",
    },
    footer: {
      contactHeading: "Kontak",
      contactNote:
        "Saya berdomisili di Semarang, Jawa Tengah. Silakan hubungi saya lewat email atau LinkedIn untuk peluang di bidang data science atau diskusi proyek.",
      emailLabel: "Email",
      phoneLabel: "Telepon / WhatsApp",
    },
  },
};

const PROFILE_ID = {
  ...PROFILE,
  location: "Semarang, Jawa Tengah, Indonesia",
  heroSentence:
    "Saya lulusan Informatika yang fokus pada data science dan machine learning dengan Python dan SQL. Proyek yang saya kerjakan mencakup analisis statistik, model prediktif dan klasifikasi, sistem rekomendasi, hingga LLM dan RAG. Sebelumnya, saat magang di RS Panti Wilasa Dr. Cipto, saya memvalidasi data klinis sekaligus membangun aplikasi web dan dashboard KPI untuk rumah sakit. Saat ini saya sedang memproduksi konten edukasi kesehatan berbantuan AI sambil mencari peran Data Scientist untuk membangun dan menerapkan model.",
};

const EXPERIENCES_ID: ExperienceItem[] = [
  {
    period: "Nov 2026 hingga Sekarang",
    role: "Freelance AI Content Producer",
    organization: "Klien Pribadi (Dokter)",
    locationOrContext:
      "Konten dipublikasikan untuk Klinik Pratama Prima Medika dan RS Panti Wilasa Dr. Cipto",
    highlights: [
      "Memproduksi 20+ video edukasi dan carousel seputar obesitas dan kesehatan, mencakup riset materi, naskah, visual, dan animasi 3D.",
      "Membangun alur kerja berbantuan AI dengan AI agents dan Three.js untuk mempercepat produksi video dan carousel rutin.",
    ],
  },
  {
    period: "Jul 2025 hingga Agu 2025",
    role: "IT & Full Stack Developer Intern",
    organization: "Rumah Sakit Panti Wilasa Dr. Cipto",
    locationOrContext: "Semarang, Indonesia",
    highlights: [
      "Menstandardisasi dan memvalidasi 40+ field data klinis serta membangun dashboard KPI rumah sakit untuk pelaporan real time.",
      "Membangun aplikasi web Medical Check-Up (MCU) untuk 20+ staf klinis, menggantikan formulir kertas dengan pencatatan digital berbasis 20+ endpoint REST API.",
    ],
  },
];

const EDUCATION_ID: EducationItem[] = [
  {
    period: "Jun 2026 hingga Sekarang",
    program: "Bootcamp Data Science & Machine Learning",
    institution: "Dibimbing.id",
    detail:
      "Data preprocessing, EDA, analisis statistik, feature engineering, SQL, supervised dan unsupervised learning, ensemble learning, deep learning, serta time series forecasting.",
  },
  {
    period: "Sep 2022 hingga Jan 2026",
    program: "S1 Informatika (Bachelor of Computer Science)",
    institution: "Universitas Telkom, Bandung",
    detail:
      "IPK 3.85 / 4.00. Mata kuliah relevan: Analisis Data, Machine Learning, Data Mining, Kecerdasan Buatan, Sistem Basis Data, Statistika untuk Data Science. Tugas akhir: Performance Evaluation of LightGCN for Amazon Product Recommendation.",
  },
];

const HONORS_ID: HonorItem[] = [
  {
    period: "Des 2025",
    title: "Penulis & Presenter Makalah (Paper Author and Presenter)",
    organization:
      "BTS Informatics International Conference (IEEE Indonesia Section)",
    detail:
      "Menulis dan mempresentasikan makalah Performance Evaluation of LightGCN for Amazon Product Recommendation. Model LightGCN menaikkan Recall@20 sebesar 116% dan NDCG@20 sebesar 101% dibanding Item-Based Collaborative Filtering.",
  },
];

const SKILL_GROUPS_ID: SkillGroup[] = [
  {
    category: "Pemrograman & Analitik Data",
    items: "Python, SQL, Pandas, NumPy, Data Cleaning, EDA, Analisis Statistik",
  },
  {
    category: "Machine Learning & Deep Learning",
    items:
      "Scikit-learn, PyTorch, TensorFlow, Keras, Optuna, SMOTE, Ensemble Learning, CNN, LoRA, ONNX Runtime",
  },
  {
    category: "Generative AI",
    items:
      "LLM, LangChain, LangGraph, Retrieval-Augmented Generation (RAG), RAGAS, Vector Database, Prompt Engineering",
  },
  {
    category: "Visualisasi Data & Database",
    items:
      "Power BI, Tableau, Microsoft Excel, Matplotlib, Seaborn, SQL Server, MySQL, SSMS",
  },
  {
    category: "Tools & Bahasa",
    items:
      "Git, GitHub, Streamlit, Google Sheets. Bahasa Indonesia (Native), Bahasa Inggris (B2, Sertifikasi EPrT Telkom Language Center)",
  },
];

const PROJECTS_ID: ProjectCaseStudy[] = [
  {
    ...PROJECTS[0],
    title: "Prediksi Churn Pelanggan dengan Optuna",
    domain: "Machine learning tabular",
    cardSummary:
      "Saya membangun model prediksi churn untuk menandai pelanggan yang berisiko berhenti berlangganan lebih awal. Menyeimbangkan data latih dengan SMOTE dan menyetel hyperparameter Random Forest lewat 200 percobaan Optuna menaikkan recall churn dari 55.90% ke 71.43% pada data uji baru.",
    headlineMetric: {
      value: "71.43%",
      label: "Pelanggan churn terdeteksi",
      context:
        "Menangkap 44 pelanggan berisiko lebih banyak per ~1.100 akun (dari baseline 55.90%) agar tim retensi bisa bertindak lebih awal",
    },
    switcherChart: {
      ...PROJECTS[0].switcherChart,
      title: "Baseline vs. Random Forest hasil tuning Optuna (data validasi)",
      subtitle:
        "Recall naik 15,28 poin persentase dan F1-Score naik dari 56.39% ke 59.33%.",
      baselineLabel: "Baseline RF + SMOTE",
      finalLabel: "RF tuning Optuna + SMOTE",
      bars: [
        { metric: "Recall (utama)", baseline: 55.9, final: 71.18 },
        { metric: "F1-Score", baseline: 56.39, final: 59.33 },
        { metric: "Precision", baseline: 56.89, final: 50.87 },
        { metric: "Accuracy", baseline: 77.38, final: 74.48 },
      ],
    },
    animation: {
      ...PROJECTS[0].animation,
      title: "Penyeimbangan SMOTE dan optimasi recall 200 percobaan Optuna",
      caption:
        "Menyeimbangkan data churn dengan SMOTE di dalam training fold lalu menjalankan 200 percobaan Optuna untuk mengangkat recall data uji dari 55.90% ke 71.43%.",
    },
    problem: {
      ...PROJECTS[0].problem,
      businessContext:
        "Bisnis langganan kehilangan pendapatan setiap kali pelanggan berhenti tanpa terdeteksi. Karena anggaran retensi terbatas, model harus menangkap sebanyak mungkin pelanggan yang akan berhenti. Melewatkan pelanggan churn (False Negative) menghilangkan seluruh nilai langganan mereka, sedangkan menghubungi pelanggan setia (False Positive) hanya memerlukan biaya promosi kecil.",
      primaryMetric: "Recall pada kelas Churn",
    },
    dataset: {
      ...PROJECTS[0].dataset,
      stats: [
        { label: "Baris mentah", value: "7,046" },
        { label: "Baris bersih", value: "6,879" },
        { label: "Rasio churn", value: "26.28%" },
        { label: "Train / Val / Test", value: "4,402 / 1,101 / 1,376" },
      ],
      qualitySteps: [
        "Menghapus TotalCharges (VIF 10.04) karena tumpang tindih dengan lama langganan dan tagihan bulanan, lalu memisahkan 1.376 akun uji dari seluruh proses latihan.",
        "Menjalankan SMOTE hanya di dalam training fold untuk menyeimbangkan rasio kelas 73,7% vs. 26,3% tanpa membocorkan data sintetis ke validasi.",
      ],
    },
    pipeline: {
      ...PROJECTS[0].pipeline,
      stages: [
        {
          stage: "1. Pemisahan data",
          method: "64% train, 16% validasi, 20% data uji terpisah",
          rationale: PROJECTS[0].pipeline.stages[0].rationale,
        },
        {
          stage: "2. Seleksi fitur (VIF)",
          method: "Menghapus TotalCharges redundan (VIF 10.04 jadi < 2.5)",
          rationale: PROJECTS[0].pipeline.stages[1].rationale,
        },
        {
          stage: "3. In-fold SMOTE",
          method: "Oversampling hanya berjalan di dalam 5-fold training CV",
          rationale: PROJECTS[0].pipeline.stages[2].rationale,
        },
        {
          stage: "4. Tuning Optuna",
          method: "200 percobaan Bayesian untuk mengoptimalkan churn recall",
          rationale: PROJECTS[0].pipeline.stages[3].rationale,
        },
      ],
    },
    baseline: {
      ...PROJECTS[0].baseline,
      findings:
        "Random Forest bawaan melewatkan 127 dari 288 pelanggan churn di validasi (55.90% recall). Setelah tuning Optuna, yang terlewat turun menjadi 83 (71.18% recall) dan bertahan di 71.43% pada data uji.",
    },
    experiments: {
      ...PROJECTS[0].experiments,
      columns: [
        { key: "model", label: "Model dan split data", align: "left" },
        { key: "recall", label: "Recall", align: "right" },
        { key: "precision", label: "Precision", align: "right" },
        { key: "f1", label: "F1-Score", align: "right" },
        { key: "accuracy", label: "Accuracy", align: "right" },
      ],
      rows: [
        {
          model: "Baseline Random Forest + SMOTE (validasi)",
          recall: "55.90%",
          precision: "56.89%",
          f1: "56.39%",
          accuracy: "77.38%",
        },
        {
          model: "Random Forest tuning Optuna + SMOTE (validasi)",
          recall: "71.18%",
          precision: "50.87%",
          f1: "59.33%",
          accuracy: "74.48%",
        },
        {
          model: "Random Forest tuning Optuna + SMOTE (uji terpisah)",
          recall: "71.43%",
          precision: "49.31%",
          f1: "58.34%",
          accuracy: "74.06%",
        },
      ],
      confusionMatrix: {
        title: "Confusion matrix validasi: baseline vs. model akhir",
        caption:
          "Tuning menekan pelanggan churn yang terlewat (False Negative) dari 127 menjadi 83 di data validasi (+44 pelanggan churn terdeteksi). Pada 1.376 data uji baru, model menangkap 250 dari 350 pelanggan churn (100 terlewat).",
        labels: ["Tidak Churn", "Churn"],
        baseline: [691, 122, 127, 161],
        final: [615, 198, 83, 205],
      },
    },
    finalResult: {
      ...PROJECTS[0].finalResult,
      keyNumbers: [
        {
          label: "Recall data uji",
          value: "71.43%",
          delta: "+27.33% relatif di val",
        },
        {
          label: "Churn tertangkap (uji)",
          value: "250 / 350",
          delta: "100 terlewat",
        },
        {
          label: "F1-Score validasi",
          value: "59.33%",
          delta: "+2.94 pp vs baseline",
        },
        {
          label: "Churn terlewat (val)",
          value: "83",
          delta: "Turun dari 127",
        },
      ],
    },
    conclusion: {
      ...PROJECTS[0].conclusion,
      businessImpact:
        "Kenaikan recall dari 55.90% ke 71.43% membantu tim menangkap sekitar 44 akun berisiko tambahan untuk tiap 1.100 pelanggan yang dipantau. Tim retensi bisa mengirim email pengingat atau promo ringan ke akun tersebut sebelum mereka berhenti.",
      tradeOffs: [
        "Menangkap lebih banyak pelanggan churn ikut menaikkan alarm palsu (Precision turun dari 56.89% ke 50.87%), sehingga model ini lebih cocok untuk penawaran berbiaya rendah dibanding diskon besar secara massal.",
      ],
      limitations: [
        "Hasil ini memakai ambang batas standar 0.50. Saat masuk produksi, threshold bisa digeser sesuai anggaran kampanye retensi dan nilai pelanggan (LTV).",
      ],
    },
  },
  {
    ...PROJECTS[1],
    title: "Klasifikasi Gambar 75 Spesies Kupu-Kupu dengan Custom CNN",
    domain: "Computer vision & deep learning",
    cardSummary:
      "Saya melatih custom CNN dengan TensorFlow/Keras dari nol untuk mengenali 75 spesies kupu-kupu dari 6.499 foto. Penambahan augmentasi, regularisasi L2, pooling lebih dalam, dan He initialization menaikkan akurasi validasi dari 54.00% ke 74.92% sambil memangkas parameter model 36.6% (dari 8.50M ke 5.39M).",
    headlineMetric: {
      value: "74.92%",
      label: "Akurasi di 75 spesies",
      context:
        "Mengurangi sortir foto manual (dari 54.00%) sekaligus mengecilkan model 36.6% agar bisa berjalan offline tanpa biaya API cloud",
    },
    switcherChart: {
      ...PROJECTS[1].switcherChart,
      title: "Perkembangan custom CNN selama 50 epoch (75 spesies kupu-kupu)",
      subtitle:
        "Akurasi validasi naik +20,92 poin persentase sementara gap train-validasi turun dari 46.0% menjadi 20.4%.",
      baselineLabel: "Baseline (CNN 3-layer)",
      finalLabel: "Final (CNN 8-layer + He init)",
      bars: [
        { metric: "Akurasi validasi", baseline: 54.0, final: 74.92 },
        { metric: "Rata-rata 10 epoch akhir", baseline: 54.1, final: 73.68 },
        { metric: "Gap train-val (makin kecil baik)", baseline: 46.0, final: 20.44 },
        { metric: "Akurasi training", baseline: 100.0, final: 95.36 },
      ],
    },
    animation: {
      ...PROJECTS[1].animation,
      title: "Ekstraksi fitur custom CNN berlapis dan audit inisialisasi bobot",
      caption:
        "Menunjukkan pemrosesan gambar 128x128 RGB melalui augmentasi langsung, empat blok konvolusi ganda dengan He initialization dan dropout, hingga prediksi 75 kelas.",
    },
    problem: {
      ...PROJECTS[1].problem,
      businessContext:
        "Tim survei ekologi, pertanian, atau inspeksi visual sering harus memilah ribuan foto dengan puluhan kategori yang mirip. Saat API vision berbayar atau model pretrained besar tidak bisa dipakai, mereka butuh model kecil yang berdiri sendiri dan tetap akurat dengan data terbatas (71 sampai 131 foto per spesies).",
      primaryMetric:
        "Akurasi validasi dan gap generalisasi train-validasi di 75 kelas",
    },
    dataset: {
      ...PROJECTS[1].dataset,
      stats: [
        { label: "Gambar berlabel", value: "6,499" },
        { label: "Jumlah spesies", value: "75" },
        { label: "Split Train / Val", value: "5,199 / 1,300" },
        { label: "Dimensi input", value: "128x128x3" },
      ],
      qualitySteps: [
        "Memeriksa seluruh 6.499 gambar dari file hilang atau label ganda, lalu membagi 75 spesies (71 sampai 131 foto per kelas) secara stratified 80/20 untuk training dan validasi.",
        "Menambah augmentasi langsung (flip, rotasi, zoom, kontras) saat training supaya model berhenti menghafal jumlah foto per spesies yang sedikit.",
      ],
    },
    pipeline: {
      ...PROJECTS[1].pipeline,
      stages: [
        {
          stage: "1. Baseline (CNN 3-layer)",
          method: "3 blok konvolusi, 8.50M parameter, tanpa regularisasi",
          rationale: PROJECTS[1].pipeline.stages[0].rationale,
        },
        {
          stage: "2. Regularisasi 3-layer",
          method: "Menambah augmentasi real-time, L2 decay, dan dropout",
          rationale: PROJECTS[1].pipeline.stages[1].rationale,
        },
        {
          stage: "3. Diagnosis CNN 8-layer",
          method: "Inisialisasi Glorot bawaan macet di akurasi 2.0%",
          rationale: PROJECTS[1].pipeline.stages[2].rationale,
        },
        {
          stage: "4. Final CNN 8-layer",
          method: "He initialization + block dropout (5.39M parameter)",
          rationale: PROJECTS[1].pipeline.stages[3].rationale,
        },
      ],
    },
    baseline: {
      ...PROJECTS[1].baseline,
      findings:
        "Baseline 3-layer menghafal data latih (100% training vs. 54.00% validasi). Beralih ke CNN 8-layer dengan regularisasi dan He initialization menaikkan akurasi validasi ke 74.92% dengan 36.6% lebih sedikit parameter.",
    },
    experiments: {
      ...PROJECTS[1].experiments,
      columns: [
        { key: "config", label: "Konfigurasi model", align: "left" },
        { key: "params", label: "Parameter", align: "right" },
        { key: "valAcc", label: "Akurasi val", align: "right" },
        { key: "avg10", label: "Rata-rata 10 ep", align: "right" },
        { key: "gap", label: "Gap train-val", align: "right" },
        { key: "valLoss", label: "Val loss", align: "right" },
      ],
      rows: [
        {
          config: "Baseline (CNN 3-layer)",
          params: "8.50M",
          valAcc: "54.00%",
          avg10: "54.10%",
          gap: "46.00%",
          valLoss: "5.00",
        },
        {
          config: "3-layer + regularisasi (Aug, L2, Dropout)",
          params: "8.50M",
          valAcc: "70.46%",
          avg10: "70.45%",
          gap: "23.69%",
          valLoss: "1.88",
        },
        {
          config: "CNN 8-layer (Glorot init bawaan)",
          params: "5.39M",
          valAcc: "2.00%",
          avg10: "Macet",
          gap: "0.02%",
          valLoss: "4.31",
        },
        {
          config: "CNN 8-layer (He init)",
          params: "5.39M",
          valAcc: "73.08%",
          avg10: "72.12%",
          gap: "22.71%",
          valLoss: "1.64",
        },
        {
          config: "Final 8-layer (He init + block dropout)",
          params: "5.39M",
          valAcc: "74.92%",
          avg10: "73.68%",
          gap: "20.44%",
          valLoss: "1.56",
        },
      ],
      chartTitle: "Akurasi validasi di seluruh lima eksperimen CNN",
      chartSubtitle:
        "Mengganti inisialisasi CNN 8-layer dari Glorot ke He initialization memulihkan proses belajar dari 2.00% menjadi 73.08%.",
      chartPoints: [
        { label: "Baseline (3-layer)", value: 54.0 },
        { label: "Regularisasi (+Aug/L2/Drop)", value: 70.46 },
        { label: "CNN 8-layer (Glorot)", value: 2.0, detail: "Macet" },
        { label: "CNN 8-layer (He init)", value: 73.08 },
        { label: "Final (He + block drop)", value: 74.92, highlight: true },
      ],
    },
    finalResult: {
      ...PROJECTS[1].finalResult,
      keyNumbers: [
        {
          label: "Akurasi validasi",
          value: "74.92%",
          delta: "+20.92 pp vs baseline",
        },
        {
          label: "Rata-rata 10 epoch akhir",
          value: "73.68%",
          delta: "+19.58 pp vs baseline",
        },
        {
          label: "Gap train-val",
          value: "20.44 pp",
          delta: "-25.56 pp vs baseline",
        },
        {
          label: "Total parameter",
          value: "5.39M",
          delta: "-36.6% vs 8.50M",
        },
      ],
    },
    conclusion: {
      ...PROJECTS[1].conclusion,
      businessImpact:
        "Kenaikan akurasi dari 54.00% ke 74.92% mengurangi pekerjaan sortir foto manual, sementara pengecilan ukuran model dari 32.43 MB ke 20.55 MB (-36.6%) menekan biaya penyimpanan dan server. Model ini cukup ringan untuk berjalan di perangkat lapangan tanpa biaya API per gambar.",
      tradeOffs: [
        "Model 8-layer memakai 36.6% lebih sedikit parameter dan ruang penyimpanan, tetapi waktu komputasi per gambar sedikit lebih lama dibanding baseline 3-layer.",
      ],
      limitations: [
        "Dengan sekitar 70 foto latih per spesies, masih ada gap 20,4% antara akurasi training dan validasi. Menambah foto berlabel atau memakai transfer learning bisa mendorong akurasi di lapangan lebih tinggi.",
      ],
    },
  },
  {
    ...PROJECTS[2],
    title: "Klasifikasi Sentimen CPU dengan LoRA dan Kuantisasi ONNX INT8",
    domain: "NLP & edge AI deployment",
    cardSummary:
      "Saya melakukan fine-tuning DistilBERT pada ulasan IMDb dengan LoRA (1.09% parameter) lalu mengompresinya ke ONNX INT8 untuk CPU. Menaikkan batas panjang ulasan dari 128 ke 256 token mengangkat test F1 dari 0.8419 ke 0.8819, sedangkan kuantisasi INT8 mengecilkan model 3.98x (jadi 67.4 MB) dan memangkas latensi CPU 31.7%.",
    headlineMetric: {
      value: "3.98x",
      label: "Lebih ringan untuk server CPU",
      context:
        "Susut dari 268 MB ke 67.4 MB dan 31.7% lebih cepat di CPU biasa (0.8819 F1), menghemat biaya server tanpa GPU",
    },
    switcherChart: {
      ...PROJECTS[2].switcherChart,
      title: "Benchmark CPU edge: PyTorch FP32 vs. ONNX INT8",
      subtitle:
        "Latensi CPU 1-thread pada 100 ulasan uji IMDb (batch size 1, max_length 256).",
      baselineLabel: "PyTorch / ONNX FP32",
      finalLabel: "ONNX INT8 (terkuantisasi)",
      bars: [
        { metric: "Latensi (ms/ulasan)", baseline: 305.4, final: 208.6 },
        { metric: "Ukuran model (MB)", baseline: 267.8, final: 67.4 },
      ],
    },
    animation: {
      ...PROJECTS[2].animation,
      title: "Fine-tuning LoRA, penggabungan bobot, ekspor ONNX, dan kompresi INT8",
      caption:
        "Menampilkan 98,91% bobot DistilBERT yang dibekukan bersama adapter LoRA 3.0 MB, digabung ke 268 MB FP32, lalu dikuantisasi 3.98x lebih kecil menjadi 67.4 MB INT8.",
    },
    problem: {
      ...PROJECTS[2].problem,
      businessContext:
        "Platform ulasan pelanggan dan alat moderasi teks butuh penilaian sentimen yang akurat tanpa biaya sewa GPU terus-menerus. Melatih ulang seluruh 67 juta parameter Transformer lambat untuk eksperimen, sedangkan file PyTorch FP32 mentah (268 MB) terlalu berat untuk memori edge dan CPU biasa. Targetnya adalah menjaga akurasi tetap tinggi sambil memangkas ukuran file dan waktu respons CPU.",
      primaryMetric:
        "Macro F1-Score disertai ukuran model (MB) dan latensi CPU 1-thread (ms)",
    },
    dataset: {
      ...PROJECTS[2].dataset,
      stats: [
        { label: "Duplikat dibersihkan", value: "295" },
        { label: "Overlap lintas split", value: "123" },
        { label: "Train / Val / Test", value: "5,000 / 1,000 / 1,000" },
        { label: "Median panjang ulasan", value: "230 token" },
      ],
      qualitySteps: [
        "Menghapus 295 ulasan duplikat dan 123 data yang sama antara train dan test sebelum mengambil sampel 5.000 / 1.000 / 1.000 agar skor uji bebas bocor.",
        "Analisis error menunjukkan 89,3% ulasan terpotong di 128 token. Menaikkan batas ke 256 token memangkas pemotongan hingga separuhnya dan menambah +4,0 pp pada test F1.",
      ],
    },
    pipeline: {
      ...PROJECTS[2].pipeline,
      stages: [
        {
          stage: "1. Fine-tuning LoRA",
          method: "Melatih hanya 1.09% parameter DistilBERT (adapter 3.0 MB)",
          rationale: PROJECTS[2].pipeline.stages[0].rationale,
        },
        {
          stage: "2. Tuning berbasis error",
          method: "Menggandakan batas token (128 ke 256) atasi ulasan terpotong",
          rationale: PROJECTS[2].pipeline.stages[1].rationale,
        },
        {
          stage: "3. Merge & ekspor ONNX",
          method: "Gabung bobot FP32 dengan 100% kesamaan prediksi PyTorch",
          rationale: PROJECTS[2].pipeline.stages[2].rationale,
        },
        {
          stage: "4. Kuantisasi INT8",
          method: "Kompresi 3.98x jadi 67.4 MB & 31.7% lebih cepat di CPU",
          rationale: PROJECTS[2].pipeline.stages[3].rationale,
        },
      ],
    },
    baseline: {
      ...PROJECTS[2].baseline,
      findings:
        "Baseline 128 token memotong 89,3% ulasan (0.8419 test F1) dengan ukuran 268 MB. Menaikkan batas ke 256 token mengangkat test F1 ke 0.8819, lalu ONNX INT8 mengecilkan file 3.98x menjadi 67.4 MB.",
    },
    experiments: {
      ...PROJECTS[2].experiments,
      columns: [
        { key: "variant", label: "Eksperimen / Runtime", align: "left" },
        { key: "detail", label: "Perubahan utama", align: "left" },
        { key: "f1", label: "Macro F1", align: "right" },
        { key: "size", label: "Ukuran file", align: "right" },
        { key: "latency", label: "Latensi CPU", align: "right" },
      ],
      rows: [
        {
          variant: "Baseline LoRA (128 token)",
          detail: "1.09% dilatih, 89.3% terpotong",
          f1: "0.8469 val / 0.8419 test",
          size: "3.0 MB adapter",
          latency: "Train GPU 76 dtk",
        },
        {
          variant: "LoRA diperluas (all attention, 128 token)",
          detail: "1.31% dilatih (+147k param)",
          f1: "0.8470 val",
          size: "3.6 MB adapter",
          latency: "Train GPU 55 dtk",
        },
        {
          variant: "LoRA optimal (256 token)",
          detail: "1.09% dilatih, 44.0% terpotong",
          f1: "0.8930 val / 0.8819 test",
          size: "3.0 MB adapter",
          latency: "Train GPU 87 dtk",
        },
        {
          variant: "PyTorch merged FP32 (CPU)",
          detail: "Presisi penuh, CPU 1-thread",
          f1: "0.8798 (100% ref)",
          size: "267.8 MB",
          latency: "305.4 ms",
        },
        {
          variant: "ONNX FP32 (CPU)",
          detail: "Opset 14, 100% cocok PyTorch",
          f1: "0.8798 (100% cocok)",
          size: "268.0 MB",
          latency: "283.9 ms",
        },
        {
          variant: "ONNX INT8 quantized (CPU)",
          detail: "3.98x lebih kecil, 97% cocok PyTorch",
          f1: "0.8897 (97% cocok)",
          size: "67.4 MB",
          latency: "208.6 ms",
        },
      ],
      chartTitle: "Macro F1 fine-tuning: ukuran adapter vs. panjang ulasan",
      chartSubtitle:
        "Menambah parameter attention hanya menaikkan F1 +0.0001; menggandakan batas token ke 256 menambah +0.0461.",
      chartPoints: [
        { label: "Baseline LoRA (128 token)", value: 0.8469 },
        { label: "LoRA diperluas (all attn)", value: 0.847 },
        { label: "LoRA optimal (256 token, val)", value: 0.893, highlight: true },
        { label: "LoRA optimal (256 token, test)", value: 0.8819, highlight: true },
      ],
    },
    finalResult: {
      ...PROJECTS[2].finalResult,
      keyNumbers: [
        {
          label: "Ukuran model (INT8)",
          value: "67.4 MB",
          delta: "3.98x lebih kecil dari 268 MB",
        },
        {
          label: "Latensi CPU (1 thread)",
          value: "208.6 ms",
          delta: "-31.7% vs PyTorch 305.4 ms",
        },
        {
          label: "Macro F1 data uji",
          value: "0.8819",
          delta: "+4.00 pp vs baseline",
        },
        {
          label: "Kesamaan prediksi INT8",
          value: "97.0%",
          delta: "3/100 berubah pada N=100",
        },
      ],
    },
    conclusion: {
      ...PROJECTS[2].conclusion,
      businessImpact:
        "Mengecilkan model dari 268 MB ke 67.4 MB dan memangkas latensi CPU 31.7% membuat analisis ulasan bisa berjalan di server CPU biasa atau langsung di perangkat tanpa GPU. Menggandakan batas token juga mencegah model salah menilai komplain panjang yang awalnya sopan lalu berubah negatif di bagian akhir.",
      tradeOffs: [
        "Kompresi INT8 mengubah 3 dari 100 prediksi dibanding model FP32 penuh (kesamaan 97%), dengan imbalan ukuran model 3.98x lebih kecil dan inferensi CPU 31.7% lebih cepat.",
      ],
      limitations: [
        "Pengujian kecepatan dilakukan pada CPU 1-thread dengan 100 ulasan, sehingga tetap perlu diuji ulang di server produksi atau perangkat target sebelum rilis.",
      ],
    },
  },
  {
    ...PROJECTS[3],
    title: "Asisten Dokumentasi RAG dengan Evaluasi RAGAS",
    domain: "Generative AI & evaluasi LLM",
    cardSummary:
      "Saya membangun asisten dokumentasi LangChain RAG dari 16 halaman dokumen Hugging Face Transformers dan mengujinya pada 30 pertanyaan dengan RAGAS. Memperluas pencarian dari top-k 3 ke 6 dan mengunci jawaban pada konteks menaikkan Faithfulness dari 0.689 ke 0.975, sehingga asisten berhenti mengarang saat jawaban tidak ada di dokumen.",
    headlineMetric: {
      value: "0.975",
      label: "Akurasi jawaban sesuai dokumen",
      context:
        "Naik dari 0.689, mencegah bot mengarang kode API palsu dan menolak jujur saat info tidak ada di dokumen",
    },
    switcherChart: {
      ...PROJECTS[3].switcherChart,
      title: "Evaluasi RAGAS: baseline vs. top-k 6 + grounded prompt",
      subtitle:
        "Pencarian lebih luas dan aturan grounding ketat menaikkan Faithfulness ke 0.975 dan Context Recall ke 0.580.",
      baselineLabel: "Baseline (top-k 3, prompt dasar)",
      finalLabel: "Final (top-k 6 + grounded prompt)",
      bars: [
        { metric: "Faithfulness", baseline: 0.689, final: 0.975 },
        { metric: "Context Recall", baseline: 0.44, final: 0.58 },
        { metric: "Answer Relevancy", baseline: 0.783, final: 0.666 },
        { metric: "Rata-rata keseluruhan", baseline: 0.637, final: 0.74 },
      ],
    },
    animation: {
      ...PROJECTS[3].animation,
      title: "Tuning pencarian RAG, gerbang grounding, dan evaluasi juri RAGAS",
      caption:
        "Menggambarkan perluasan pencarian vektor dari top-k 3 ke 6, pembatasan jawaban hanya dari dokumen yang ditemukan (atau menolak menjawab), serta penilaian Faithfulness, Context Recall, dan Relevancy.",
    },
    problem: {
      ...PROJECTS[3].problem,
      businessContext:
        "Chatbot dokumentasi sering terlihat meyakinkan saat dicoba sekilas, padahal mengarang argumen API atau melewatkan sebagian jawaban pada pertanyaan bertahap. Saat developer langsung menyalin kode itu, jawaban salah memakan lebih banyak waktu daripada penolakan jujur. Sebelum mengubah prompt atau indeks, tim butuh evaluasi yang memisahkan error pencarian dari halusinasi LLM.",
      primaryMetric: "RAGAS Faithfulness, Context Recall, dan Answer Relevancy",
    },
    dataset: {
      ...PROJECTS[3].dataset,
      stats: [
        { label: "Halaman sumber", value: "16 dok" },
        { label: "Potongan bersih", value: "500" },
        { label: "Set uji sintetis", value: "30 Q&A" },
        { label: "Sederhana / kompleks", value: "10 / 20" },
      ],
      qualitySteps: [
        "Membersihkan 11% noise markup web (blok lisensi dan tag situs) dari 16 halaman dokumen Hugging Face sebelum mengindeks 500 potongan teks.",
        "Meninjau manual seluruh 30 pertanyaan uji RAGAS (10 sederhana, 20 multi-hop) dan mempertahankan soal sulit agar skor mencerminkan pemakaian nyata.",
      ],
    },
    pipeline: {
      ...PROJECTS[3].pipeline,
      stages: [
        {
          stage: "1. Audit baseline",
          method: "top-k 3 + prompt dasar mengungkap celah pencarian",
          rationale: PROJECTS[3].pipeline.stages[0].rationale,
        },
        {
          stage: "2. Perluasan retrieval",
          method: "Menaikkan top-k dari 3 menjadi 6 potongan per pertanyaan",
          rationale: PROJECTS[3].pipeline.stages[1].rationale,
        },
        {
          stage: "3. Grounding ketat",
          method: "Mengunci jawaban ke konteks atau menolak dengan aman",
          rationale: PROJECTS[3].pipeline.stages[2].rationale,
        },
        {
          stage: "4. Gabungan & audit juri",
          method: "Menggabungkan top-k 6 + grounding & cek stabilitas juri LLM",
          rationale: PROJECTS[3].pipeline.stages[3].rationale,
        },
      ],
    },
    baseline: {
      ...PROJECTS[3].baseline,
      findings:
        "Baseline top-k 3 terdengar relevan (0.783), tetapi sering menjawab di luar isi dokumen (Faithfulness 0.689, Recall 0.440). Memperluas pencarian ke top-k 6 dengan grounding ketat menaikkan Faithfulness ke 0.975 dan Context Recall ke 0.580.",
    },
    experiments: {
      ...PROJECTS[3].experiments,
      columns: [
        { key: "exp", label: "Eksperimen", align: "left" },
        { key: "faith", label: "Faithfulness", align: "right" },
        { key: "recall", label: "Context Recall", align: "right" },
        { key: "relev", label: "Relevancy", align: "right" },
        { key: "mean", label: "Rata-rata", align: "right" },
        { key: "refusals", label: "Penolakan", align: "right" },
      ],
      rows: [
        {
          exp: "Baseline (top-k 3, prompt dasar)",
          faith: "0.689",
          recall: "0.440",
          relev: "0.783",
          mean: "0.637",
          refusals: "0 / 30 (0%)",
        },
        {
          exp: "Pencarian lebih luas (top-k 6, prompt dasar)",
          faith: "0.820",
          recall: "0.563",
          relev: "0.796",
          mean: "0.726",
          refusals: "0 / 30 (0%)",
        },
        {
          exp: "Grounded prompt (top-k 3)",
          faith: "0.906",
          recall: "0.460",
          relev: "0.623",
          mean: "0.663",
          refusals: "7 / 30 (23.3%)",
        },
        {
          exp: "Gabungan (top-k 6 + grounded prompt)",
          faith: "0.975",
          recall: "0.580",
          relev: "0.666",
          mean: "0.740",
          refusals: "9 / 30 (30.0%)",
        },
      ],
      chartTitle: "Perkembangan Faithfulness di tiap eksperimen RAG",
      chartSubtitle:
        "Menggabungkan top-k 6 dan grounding ketat menaikkan Faithfulness ke 0.975 keseluruhan (0.989 pada pertanyaan yang dijawab).",
      chartPoints: [
        { label: "Baseline (top-k 3)", value: 0.689 },
        { label: "Pencarian luas (top-k 6)", value: 0.82 },
        { label: "Grounded prompt", value: 0.906 },
        { label: "Gabungan (top-k 6 + grounding)", value: 0.975, highlight: true },
      ],
    },
    finalResult: {
      ...PROJECTS[3].finalResult,
      keyNumbers: [
        {
          label: "Faithfulness (semua / dijawab)",
          value: "0.975 / 0.989",
          delta: "+0.285 vs baseline",
        },
        {
          label: "Context Recall (semua / dijawab)",
          value: "0.580 / 0.705",
          delta: "+0.141 vs baseline",
        },
        {
          label: "Rata-rata RAGAS",
          value: "0.740",
          delta: "+0.103 vs baseline",
        },
        {
          label: "Pertanyaan membaik",
          value: "19 / 30",
          delta: "4 turun, 7 stabil",
        },
      ],
    },
    conclusion: {
      ...PROJECTS[3].conclusion,
      businessImpact:
        "Kenaikan Faithfulness dari 0.689 ke 0.975 menurunkan risiko engineer menyalin parameter karangan atau potongan kode yang keliru. Pemilik produk juga mendapat aturan rilis yang tegas: asisten menjawab jika dokumennya ada, dan menolak jika tidak ditemukan.",
      tradeOffs: [
        "Grounding ketat membuat asisten menolak 9 dari 30 pertanyaan (30%) saat dokumen yang diambil kurang lengkap. Jika tim lebih memilih jawaban parsial, konfigurasi top-k 6 tanpa aturan penolakan bisa dipakai (Faithfulness 0.820, 0% penolakan).",
      ],
      limitations: [
        "Penilai otomatis berbasis LLM bergeser rata-rata hingga 0.024 antar pengulangan (dan lebih besar pada item tunggal), sehingga di produksi skor RAGAS tetap perlu didampingi pengecekan manual berkala.",
      ],
    },
  },
];

export interface LocalizedPortfolio {
  profile: typeof PROFILE;
  projects: ProjectCaseStudy[];
  experiences: ExperienceItem[];
  education: EducationItem[];
  honors: HonorItem[];
  certifications: CertificationItem[];
  skillGroups: SkillGroup[];
  ui: UiCopy;
}

export function getPortfolioContent(lang: Language): LocalizedPortfolio {
  if (lang === "id") {
    return {
      profile: PROFILE_ID,
      projects: PROJECTS_ID,
      experiences: EXPERIENCES_ID,
      education: EDUCATION_ID,
      honors: HONORS_ID,
      certifications: CERTIFICATIONS,
      skillGroups: SKILL_GROUPS_ID,
      ui: UI_COPY.id,
    };
  }
  return {
    profile: PROFILE,
    projects: PROJECTS,
    experiences: EXPERIENCES,
    education: EDUCATION,
    honors: HONORS,
    certifications: CERTIFICATIONS,
    skillGroups: SKILL_GROUPS,
    ui: UI_COPY.en,
  };
}
