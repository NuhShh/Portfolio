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
    cmBaseline: string;
    cmFinal: string;
    cmCorner: string;
    cmPredPrefix: string;
    cmActualPrefix: string;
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
      projectsTitle: "Selected Projects",
      projectsLead:
        "Four end-to-end projects covering churn prediction, image classification, model optimization, and RAG evaluation.",
      viewDetails: "View details",
      experienceTitle: "Work Experience",
      experienceLead:
        "Clinical web systems, structured data validation, and healthcare content workflows.",
      educationTitle: "Education",
      educationLead:
        "Computer Science degree and Data Science & Machine Learning bootcamp training.",
      honorsTitle: "Honors",
      honorsLead: "Peer-reviewed conference research and presentation.",
      skillsTitle: "Technical Skills",
      skillsLead:
        "Languages, libraries, databases, and visualization tools used across data analysis and machine learning projects.",
      certificationsTitle: "Certifications",
      certificationsLead:
        "Completed training and certifications in data analysis, SQL, Power BI, and AI fundamentals.",
      certYear: "Year",
      certName: "Certification",
      certIssuer: "Issuer",
      certCredential: "Credential",
      verify: "Verify",
    },
    detail: {
      allProjects: "All projects",
      problemTitle: "Problem & Dataset",
      primaryMetricPrefix: "Primary metric:",
      resultsTitle: "Baseline vs. Final Results",
      conclusionTitle: "Conclusion & Impact",
      conclusionLead: "Key outcome and practical trade-off.",
      keyTradeOff: "Key trade-off:",
      scopeNote: "Scope note:",
      prevProject: "Previous project",
      nextProject: "Next project",
      play: "Play",
      pause: "Pause",
      cmBaseline: "Baseline (validation)",
      cmFinal: "Tuned model (validation)",
      cmCorner: "Actual / Predicted",
      cmPredPrefix: "Pred:",
      cmActualPrefix: "Actual:",
    },
    footer: {
      contactHeading: "Contact",
      contactNote:
        "Based in Semarang, Central Java, Indonesia. Feel free to reach out via email or LinkedIn regarding data science opportunities or project discussions.",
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
      projectsTitle: "Proyek Pilihan",
      projectsLead:
        "Empat proyek end-to-end mencakup prediksi churn, klasifikasi gambar, optimasi model NLP, dan evaluasi RAG.",
      viewDetails: "Lihat detail",
      experienceTitle: "Pengalaman Kerja",
      experienceLead:
        "Pengembangan sistem web klinis, validasi data terstruktur, dan alur produksi konten kesehatan.",
      educationTitle: "Pendidikan",
      educationLead:
        "Gelar Sarjana Informatika dan pelatihan intensif Data Science & Machine Learning.",
      honorsTitle: "Penghargaan & Publikasi",
      honorsLead: "Publikasi dan presentasi makalah konferensi internasional.",
      skillsTitle: "Keahlian Teknis",
      skillsLead:
        "Bahasa pemrograman, library, database, dan tools visualisasi yang digunakan dalam proyek analisis data dan machine learning.",
      certificationsTitle: "Sertifikasi",
      certificationsLead:
        "Pelatihan dan sertifikasi di bidang analisis data, SQL, Power BI, dan dasar-dasar AI.",
      certYear: "Tahun",
      certName: "Sertifikasi",
      certIssuer: "Penerbit",
      certCredential: "Kredensial",
      verify: "Verifikasi",
    },
    detail: {
      allProjects: "Semua proyek",
      problemTitle: "Masalah & Dataset",
      primaryMetricPrefix: "Metrik utama:",
      resultsTitle: "Perbandingan Baseline vs. Hasil Akhir",
      conclusionTitle: "Kesimpulan & Dampak Bisnis",
      conclusionLead: "Hasil utama dan trade-off di lapangan.",
      keyTradeOff: "Trade-off utama:",
      scopeNote: "Catatan batasan:",
      prevProject: "Proyek sebelumnya",
      nextProject: "Proyek berikutnya",
      play: "Putar",
      pause: "Jeda",
      cmBaseline: "Baseline (validasi)",
      cmFinal: "Model akhir (validasi)",
      cmCorner: "Aktual / Prediksi",
      cmPredPrefix: "Pred:",
      cmActualPrefix: "Aktual:",
    },
    footer: {
      contactHeading: "Kontak",
      contactNote:
        "Berdomisili di Semarang, Jawa Tengah. Silakan hubungi saya melalui email atau LinkedIn untuk peluang karier di bidang data science maupun diskusi proyek.",
      emailLabel: "Email",
      phoneLabel: "Telepon / WhatsApp",
    },
  },
};

const PROFILE_ID = {
  ...PROFILE,
  location: "Semarang, Jawa Tengah, Indonesia",
  heroSentence:
    "Lulusan Informatika yang membangun solusi analitik data, machine learning, dan LLM secara end-to-end dengan Python dan SQL — mencakup predictive modeling, computer vision, fine-tuning NLP, hingga sistem RAG. Sebelumnya berpengalaman mengembangkan sistem web klinis dan KPI dashboard di RS Panti Wilasa Dr. Cipto, serta menangani alur produksi konten kesehatan berbasis AI.",
};

const EXPERIENCES_ID: ExperienceItem[] = [
  {
    period: "Nov 2026 – Sekarang",
    role: "Freelance AI Content Producer",
    organization: "Klien Pribadi (Dokter)",
    locationOrContext:
      "Konten dipublikasikan untuk Klinik Pratama Prima Medika dan RS Panti Wilasa Dr. Cipto",
    highlights: [
      "Memproduksi 20+ video edukasi dan konten carousel seputar obesitas serta kesehatan, mulai dari riset materi, penulisan naskah, hingga visual termasuk animasi 3D.",
      "Membangun alur produksi berbasis AI menggunakan AI agents dan Three.js agar pembuatan konten berjalan konsisten dan lebih efisien.",
    ],
  },
  {
    period: "Jul 2025 – Agu 2025",
    role: "IT & Full Stack Developer Intern",
    organization: "Rumah Sakit Panti Wilasa Dr. Cipto",
    locationOrContext: "Semarang, Indonesia",
    highlights: [
      "Menstandardisasi dan memvalidasi 40+ field data klinis serta merancang KPI analytics dashboard operasional untuk meningkatkan akurasi pelaporan dan pemantauan rumah sakit secara real-time.",
      "Membangun platform web Medical Check-Up (MCU) yang digunakan oleh 20+ staf klinis, menggantikan pencatatan manual menjadi alur digital terstruktur dengan dukungan 20+ endpoint RESTful API.",
    ],
  },
];

const EDUCATION_ID: EducationItem[] = [
  {
    period: "Jun 2026 – Sekarang",
    program: "Bootcamp Data Science & Machine Learning",
    institution: "Dibimbing.id",
    detail:
      "Data preprocessing, EDA, analisis statistik, feature engineering, SQL, supervised dan unsupervised learning, ensemble learning, deep learning, serta time series forecasting.",
  },
  {
    period: "Sep 2022 – Jan 2026",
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
      "Menulis dan mempresentasikan makalah riset Performance Evaluation of LightGCN for Amazon Product Recommendation, yang meningkatkan Recall@20 sebesar 116% dan NDCG@20 sebesar 101% dibandingkan Item-Based Collaborative Filtering.",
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
    title: "Deteksi Churn Pelanggan dengan Leak-Free SMOTE dan Optuna",
    domain: "Machine Learning Tabular",
    cardSummary:
      "Biaya mendapatkan pelanggan baru jauh lebih mahal dibanding mempertahankan pelanggan lama, sehingga tim retensi perlu mengenali pelanggan berisiko sebelum mereka berhenti berlangganan. Dengan Random Forest, SMOTE, dan Optuna, deteksi pelanggan yang benar-benar akan churn meningkat dari 55.90% menjadi 71.43% pada data uji baru, memberi waktu lebih awal bagi bisnis untuk menjaga pendapatan berulang.",
    headlineMetric: {
      value: "71.43%",
      label: "Recall data uji",
      context: "Naik dari baseline validasi 55.90% (+27.33% secara relatif)",
    },
    switcherChart: {
      ...PROJECTS[0].switcherChart,
      title: "Baseline vs. Random Forest hasil tuning Optuna (data validasi)",
      subtitle:
        "Recall naik 15,28 poin persentase dan F1-Score meningkat dari 0.564 menjadi 0.593.",
      baselineLabel: "Baseline RF + SMOTE",
      finalLabel: "RF Tuning Optuna + SMOTE",
      bars: [
        { metric: "Recall (utama)", baseline: 55.9, final: 71.18 },
        { metric: "F1-Score", baseline: 56.39, final: 59.33 },
        { metric: "Precision", baseline: 56.89, final: 50.87 },
        { metric: "Accuracy", baseline: 77.38, final: 74.48 },
      ],
    },
    animation: {
      ...PROJECTS[0].animation,
      title: "Alur 5-fold cross-validation dan tuning SMOTE bebas kebocoran data",
      caption:
        "Oversampling SMOTE dijalankan khusus di dalam tiap training fold selama 200 percobaan Optuna agar skor validasi dan uji tetap murni tanpa data leakage.",
    },
    problem: {
      ...PROJECTS[0].problem,
      businessContext:
        "Perusahaan berbasis langganan kehilangan pendapatan rutin setiap kali pelanggan berhenti tanpa terdeteksi lebih dulu. Karena anggaran retensi terbatas, model perlu menangkap sebanyak mungkin pelanggan yang benar-benar berisiko churn sebelum mereka membatalkan layanan. Melewatkan pelanggan churn (False Negative) berarti kehilangan seluruh nilai langganan pelanggan tersebut, sedangkan menghubungi pelanggan loyal (False Positive) hanya membutuhkan biaya promosi yang jauh lebih kecil.",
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
        "Menghapus fitur tagihan yang redundan (TotalCharges VIF 10.04) dan mengunci 1.376 data uji terpisah agar evaluasi benar-benar mencerminkan pelanggan baru.",
        "Menyeimbangkan rasio kelas 73,7% vs. 26,3% khusus di dalam training fold sehingga data validasi 100% bebas kebocoran data.",
      ],
    },
    pipeline: {
      ...PROJECTS[0].pipeline,
      stages: [
        {
          stage: "1. Split Bebas Bocor",
          method: "64% train, 16% validasi, 20% data uji terpisah",
          rationale: PROJECTS[0].pipeline.stages[0].rationale,
        },
        {
          stage: "2. Seleksi Fitur (VIF)",
          method: "Menghapus TotalCharges redundan (VIF 10.04 jadi < 2.5)",
          rationale: PROJECTS[0].pipeline.stages[1].rationale,
        },
        {
          stage: "3. In-Fold SMOTE",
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
        "Model baseline melewatkan 127 dari 288 pelanggan churn di data validasi (55.90% recall); setelah tuning Optuna, pelanggan churn yang terlewat turun menjadi 83 dan bertahan stabil di 71.43% recall pada data uji baru.",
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
          model: "Random Forest Tuning Optuna + SMOTE (validasi)",
          recall: "71.18%",
          precision: "50.87%",
          f1: "59.33%",
          accuracy: "74.48%",
        },
        {
          model: "Random Forest Tuning Optuna + SMOTE (uji terpisah)",
          recall: "71.43%",
          precision: "49.31%",
          f1: "58.34%",
          accuracy: "74.06%",
        },
      ],
      confusionMatrix: {
        title: "Confusion matrix validasi: Baseline vs. Model Akhir",
        caption:
          "Tuning menekan pelanggan churn yang terlewat (False Negative) dari 127 menjadi 83 di data validasi (+44 pelanggan churn berhasil terdeteksi). Pada 1.376 data uji baru, model menangkap 250 dari 350 pelanggan churn (100 terlewat).",
        labels: ["Tidak Churn", "Churn"],
        baseline: [691, 122, 127, 161],
        final: [615, 198, 83, 205],
      },
    },
    finalResult: {
      ...PROJECTS[0].finalResult,
      keyNumbers: [
        {
          label: "Recall Data Uji",
          value: "71.43%",
          delta: "+27.33% relatif di val",
        },
        {
          label: "Churn Tertangkap (Uji)",
          value: "250 / 350",
          delta: "100 terlewat",
        },
        {
          label: "F1-Score Validasi",
          value: "59.33%",
          delta: "+2.94 pp vs baseline",
        },
        {
          label: "Churn Terlewat (Val)",
          value: "83",
          delta: "Turun dari 127",
        },
      ],
    },
    conclusion: {
      ...PROJECTS[0].conclusion,
      businessImpact:
        "Menaikkan deteksi pelanggan churn dari 55.90% ke 71.43% berarti perusahaan berhasil mencegah sekitar 44 tambahan pelanggan yang hilang untuk setiap 1.100 akun yang dipantau. Daripada kehilangan pelanggan diam-diam atau membuang anggaran promo ke semua orang, tim retensi bisa memfokuskan penawaran ringan (seperti email penawaran perpanjangan) khusus ke pelanggan berisiko tinggi untuk menjaga pendapatan berulang.",
      tradeOffs: [
        "Menangkap lebih banyak pelanggan churn memang meningkatkan alarm palsu (Precision bergeser dari 56.89% ke 50.87%), sehingga model ini paling cocok dipasangkan dengan program retensi berbiaya rendah, bukan diskon besar secara massal.",
      ],
      limitations: [
        "Hasil ini memakai ambang batas standar 0.50; saat masuk produksi, threshold bisa disesuaikan langsung dengan anggaran kampanye retensi dan nilai rata-rata pelanggan (LTV).",
      ],
    },
  },
  {
    ...PROJECTS[1],
    title: "Klasifikasi Gambar Multi-Kelas dengan Custom CNN (75 Spesies)",
    domain: "Computer Vision & Deep Learning",
    cardSummary:
      "Menyortir dan melabeli katalog gambar besar dengan puluhan kategori serupa secara manual memakan waktu, mahal, dan sulit diskalakan. Dengan merancang Custom CNN TensorFlow/Keras dari nol untuk 75 spesies kupu-kupu, akurasi klasifikasi otomatis naik dari 54.00% menjadi 74.92% sambil memangkas ukuran model sebesar 36.6%, sehingga proses katalogisasi jauh lebih cepat dengan biaya server lebih hemat.",
    headlineMetric: {
      value: "74.92%",
      label: "Akurasi validasi 75 kelas",
      context:
        "Naik dari baseline 54.00% dengan 36.6% lebih sedikit parameter (5.39M vs 8.50M)",
    },
    switcherChart: {
      ...PROJECTS[1].switcherChart,
      title: "Perkembangan Custom CNN selama 50 epoch (75 spesies kupu-kupu)",
      subtitle:
        "Akurasi validasi naik +20,92 poin persentase sementara gap train-validasi turun dari 46.0% menjadi 20.4%.",
      baselineLabel: "Baseline (CNN 3-layer)",
      finalLabel: "Final (CNN 8-layer + He Init)",
      bars: [
        { metric: "Akurasi Validasi", baseline: 54.0, final: 74.92 },
        { metric: "Rata-rata 10 Epoch Akhir", baseline: 54.1, final: 73.68 },
        { metric: "Gap Train-Val (makin kecil baik)", baseline: 46.0, final: 20.44 },
        { metric: "Akurasi Training", baseline: 100.0, final: 95.36 },
      ],
    },
    animation: {
      ...PROJECTS[1].animation,
      title: "Ekstraksi fitur Custom CNN berlapis dan audit inisialisasi bobot",
      caption:
        "Menunjukkan pemrosesan gambar 128x128 RGB melalui augmentasi langsung, empat blok konvolusi ganda dengan He initialization dan dropout, hingga prediksi 75 kelas.",
    },
    problem: {
      ...PROJECTS[1].problem,
      businessContext:
        "Organisasi yang mengelola katalog visual berskala besar — seperti pemantauan keanekaragaman hayati, pertanian, maupun inspeksi produk — menghadapi biaya pelabelan manual yang tinggi ketika harus membedakan puluhan kategori yang tampak mirip. Ketika API vision berbayar atau model pretrained berukuran raksasa tidak memungkinkan, tim membutuhkan model klasifikasi yang ringan, mandiri, dan tetap akurat meski jumlah foto per kelas terbatas (~71–131 foto per spesies).",
      primaryMetric:
        "Akurasi Validasi dan Gap Generalisasi Train-Validasi di 75 kelas",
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
        "Membagi seluruh 75 spesies (71–131 foto per kelas) secara stratified 80/20 untuk training dan validasi tanpa file rusak maupun hilang.",
        "Menerapkan augmentasi gambar real-time (flip, rotasi, zoom, kontras) saat training agar model tidak sekadar menghafal foto latihan.",
      ],
    },
    pipeline: {
      ...PROJECTS[1].pipeline,
      stages: [
        {
          stage: "1. Baseline (CNN 3-Layer)",
          method: "3 blok konvolusi, 8.50M parameter, tanpa regularisasi",
          rationale: PROJECTS[1].pipeline.stages[0].rationale,
        },
        {
          stage: "2. Regularisasi 3-Layer",
          method: "Menambah augmentasi real-time, L2 decay, dan dropout",
          rationale: PROJECTS[1].pipeline.stages[1].rationale,
        },
        {
          stage: "3. Diagnosis CNN 8-Layer",
          method: "Inisialisasi Glorot bawaan macet di akurasi 2.0%",
          rationale: PROJECTS[1].pipeline.stages[2].rationale,
        },
        {
          stage: "4. Final CNN 8-Layer",
          method: "He initialization + block dropout (5.39M parameter)",
          rationale: PROJECTS[1].pipeline.stages[3].rationale,
        },
      ],
    },
    baseline: {
      ...PROJECTS[1].baseline,
      findings:
        "Baseline 3-layer tanpa regularisasi menghafal data latih (100% training vs. 54.00% validasi); penambahan regularisasi, pooling lebih dalam, dan He initialization menaikkan akurasi validasi ke 74.92% dengan 36.6% lebih sedikit parameter.",
    },
    experiments: {
      ...PROJECTS[1].experiments,
      columns: [
        { key: "config", label: "Konfigurasi Model", align: "left" },
        { key: "params", label: "Parameter", align: "right" },
        { key: "valAcc", label: "Akurasi Val", align: "right" },
        { key: "avg10", label: "Rata-rata 10 Ep", align: "right" },
        { key: "gap", label: "Gap Train-Val", align: "right" },
        { key: "valLoss", label: "Val Loss", align: "right" },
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
          config: "3-layer + Regularisasi (Aug, L2, Dropout)",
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
          config: "Final 8-layer (He init + Block Dropout)",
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
        { label: "Final (He + Block Drop)", value: 74.92, highlight: true },
      ],
    },
    finalResult: {
      ...PROJECTS[1].finalResult,
      keyNumbers: [
        {
          label: "Akurasi Validasi",
          value: "74.92%",
          delta: "+20.92 pp vs baseline",
        },
        {
          label: "Rata-rata 10 Epoch Akhir",
          value: "73.68%",
          delta: "+19.58 pp vs baseline",
        },
        {
          label: "Gap Train-Val",
          value: "20.44 pp",
          delta: "-25.56 pp vs baseline",
        },
        {
          label: "Total Parameter",
          value: "5.39M",
          delta: "-36.6% vs 8.50M",
        },
      ],
    },
    conclusion: {
      ...PROJECTS[1].conclusion,
      businessImpact:
        "Bagi tim yang mengelola katalog gambar berskala besar (seperti survei ekologi, agrikultur, atau sortir produk), kenaikan akurasi dari 54.00% ke 74.92% secara nyata mengurangi waktu sortir manual sekaligus membuat file model 36.6% lebih ringan (20.55 MB dibanding 32.43 MB). Model vision yang ringkas dan mandiri menekan biaya cloud serta mudah dijalankan di perangkat lapangan tanpa biaya API per gambar.",
      tradeOffs: [
        "Model 8-layer memang menggunakan 36.6% lebih sedikit parameter dan ruang penyimpanan, namun waktu komputasi per gambar sedikit lebih tinggi dibanding baseline 3-layer.",
      ],
      limitations: [
        "Dengan ~70 foto latih per spesies, masih tersisa gap 20,4% antara akurasi training dan validasi; menambah koleksi foto atau menerapkan transfer learning dapat mendorong akurasi di lapangan lebih tinggi lagi.",
      ],
    },
  },
  {
    ...PROJECTS[2],
    title: "Analisis Sentimen Edge dengan LoRA dan ONNX INT8 Quantization",
    domain: "NLP & Edge AI Deployment",
    cardSummary:
      "Memantau ulasan pelanggan dalam skala besar umumnya memerlukan server GPU mahal karena model bahasa standar terlalu berat dan lambat di CPU biasa. Dengan melakukan fine-tuning DistilBERT menggunakan LoRA lalu mengompresinya ke ONNX INT8, ukuran model menyusut 3.98x menjadi 67.4 MB dan berjalan 31.7% lebih cepat di CPU sambil meningkatkan akurasi ke 0.8819 F1, sehingga bisa dijalankan di server hemat biaya maupun perangkat edge.",
    headlineMetric: {
      value: "3.98x",
      label: "Kompresi ukuran model",
      context:
        "Dari 268.0 MB FP32 menjadi 67.4 MB INT8 dengan 0.8819 test F1 dan CPU 31.7% lebih cepat",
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
        { metric: "Ukuran Model (MB)", baseline: 267.8, final: 67.4 },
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
        "Platform umpan balik pelanggan dan sistem moderasi teks membutuhkan klasifikasi sentimen yang akurat tanpa harus menanggung biaya sewa GPU terus-menerus. Melatih ulang seluruh 67 juta parameter Transformer terasa berat saat eksperimen, sementara file PyTorch FP32 mentah (268 MB) terlalu besar dan lambat untuk perangkat edge atau server CPU standar. Tantangannya adalah menjaga akurasi sentimen tetap tinggi sambil memangkas ukuran file dan latensi secara drastis.",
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
        "Membersihkan 295 ulasan duplikat dan 123 data yang bocor antara train dan test sebelum sampling agar hasil pengujian benar-benar jujur.",
        "Menemukan bahwa 89,3% ulasan terpotong di batas 128 token; memperluas konteks ke 256 token memangkas pemotongan hingga separuhnya dan menaikkan test F1 sebesar +4,0 pp.",
      ],
    },
    pipeline: {
      ...PROJECTS[2].pipeline,
      stages: [
        {
          stage: "1. Fine-Tuning LoRA",
          method: "Melatih hanya 1.09% parameter DistilBERT (adapter 3.0 MB)",
          rationale: PROJECTS[2].pipeline.stages[0].rationale,
        },
        {
          stage: "2. Tuning Berbasis Error",
          method: "Menggandakan batas token (128 → 256) atasi ulasan terpotong",
          rationale: PROJECTS[2].pipeline.stages[1].rationale,
        },
        {
          stage: "3. Merge & Ekspor ONNX",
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
        "Model baseline memotong 89,3% ulasan di 128 token (0.8419 test F1) dan berukuran 268 MB; memperpanjang konteks ke 256 token mengangkat test F1 ke 0.8819, dan ONNX INT8 mengecilkan model 3.98x menjadi 67.4 MB.",
    },
    experiments: {
      ...PROJECTS[2].experiments,
      columns: [
        { key: "variant", label: "Eksperimen / Runtime", align: "left" },
        { key: "detail", label: "Perubahan Utama", align: "left" },
        { key: "f1", label: "Macro F1", align: "right" },
        { key: "size", label: "Ukuran File", align: "right" },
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
          variant: "LoRA Diperluas (All Attention, 128 token)",
          detail: "1.31% dilatih (+147k param)",
          f1: "0.8470 val",
          size: "3.6 MB adapter",
          latency: "Train GPU 55 dtk",
        },
        {
          variant: "LoRA Optimal (256 token)",
          detail: "1.09% dilatih, 44.0% terpotong",
          f1: "0.8930 val / 0.8819 test",
          size: "3.0 MB adapter",
          latency: "Train GPU 87 dtk",
        },
        {
          variant: "PyTorch Merged FP32 (CPU)",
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
          variant: "ONNX INT8 Quantized (CPU)",
          detail: "3.98x lebih kecil, 97% cocok PyTorch",
          f1: "0.8897 (97% cocok)",
          size: "67.4 MB",
          latency: "208.6 ms",
        },
      ],
      chartTitle: "Macro F1 Fine-tuning: ukuran adapter vs. panjang ulasan",
      chartSubtitle:
        "Menambah parameter attention hanya menaikkan F1 +0.0001; menggandakan batas token ke 256 menambah +0.0461.",
      chartPoints: [
        { label: "Baseline LoRA (128 token)", value: 0.8469 },
        { label: "LoRA Diperluas (All Attn)", value: 0.847 },
        { label: "LoRA Optimal (256 token, val)", value: 0.893, highlight: true },
        { label: "LoRA Optimal (256 token, test)", value: 0.8819, highlight: true },
      ],
    },
    finalResult: {
      ...PROJECTS[2].finalResult,
      keyNumbers: [
        {
          label: "Ukuran Model (INT8)",
          value: "67.4 MB",
          delta: "3.98x lebih kecil dari 268 MB",
        },
        {
          label: "Latensi CPU (1 thread)",
          value: "208.6 ms",
          delta: "-31.7% vs PyTorch 305.4 ms",
        },
        {
          label: "Macro F1 Data Uji",
          value: "0.8819",
          delta: "+4.00 pp vs baseline",
        },
        {
          label: "Kesamaan Prediksi INT8",
          value: "97.0%",
          delta: "3/100 berubah pada N=100",
        },
      ],
    },
    conclusion: {
      ...PROJECTS[2].conclusion,
      businessImpact:
        "Mengecilkan model dari 268 MB menjadi 67.4 MB dan mempercepat respons CPU sebesar 31.7% memungkinkan perusahaan menjalankan pemantauan ulasan pelanggan di server CPU berbiaya rendah atau langsung di aplikasi perangkat tanpa perlu sewa GPU khusus. Memperbaiki pemotongan teks ulasan juga mencegah tim customer experience salah membaca komplain panjang yang dibuka dengan kalimat sopan namun berakhir kecewa.",
      tradeOffs: [
        "Kompresi INT8 mengubah 3 dari 100 prediksi dibanding model FP32 penuh (97% kesamaan), kompromi kecil yang sangat sepadan untuk ukuran model 4x lebih ringkas dan inferensi 31.7% lebih cepat.",
      ],
      limitations: [
        "Pengujian kecepatan dilakukan pada CPU 1-thread dengan 100 sampel ulasan, sehingga tetap perlu diverifikasi langsung di server produksi atau perangkat target sebelum rilis penuh.",
      ],
    },
  },
  {
    ...PROJECTS[3],
    title: "Asisten Dokumentasi RAG untuk Transformers dengan Evaluasi RAGAS",
    domain: "Generative AI & Evaluasi LLM",
    cardSummary:
      "Asisten AI internal justru menurunkan produktivitas jika sering mengarang jawaban (halusinasi) yang dipercaya begitu saja oleh tim atau developer. Dengan menguji asisten dokumentasi LangChain RAG secara sistematis menggunakan RAGAS serta menggabungkan pencarian konteks lebih luas (top-k 6) dan aturan jawaban berbasis dokumen, tingkat keakuratan fakta (Faithfulness) melonjak dari 0.689 menjadi 0.975 — menghasilkan asisten yang jujur menolak menebak saat informasi tidak ada di dokumen.",
    headlineMetric: {
      value: "0.975",
      label: "Skor Faithfulness",
      context:
        "Naik dari baseline 0.689 (+0.285), dengan Context Recall naik dari 0.440 ke 0.580",
    },
    switcherChart: {
      ...PROJECTS[3].switcherChart,
      title: "Evaluasi RAGAS: Baseline vs. Top-k 6 + Grounded Prompt",
      subtitle:
        "Menggabungkan pencarian lebih luas dan aturan grounding ketat mengangkat Faithfulness ke 0.975 dan Context Recall ke 0.580.",
      baselineLabel: "Baseline (top-k 3, prompt dasar)",
      finalLabel: "Final (top-k 6 + grounded prompt)",
      bars: [
        { metric: "Faithfulness", baseline: 0.689, final: 0.975 },
        { metric: "Context Recall", baseline: 0.44, final: 0.58 },
        { metric: "Answer Relevancy", baseline: 0.783, final: 0.666 },
        { metric: "Rata-rata Keseluruhan", baseline: 0.637, final: 0.74 },
      ],
    },
    animation: {
      ...PROJECTS[3].animation,
      title: "Tuning pencarian RAG, gerbang grounding, dan evaluasi juri RAGAS",
      caption:
        "Menggambarkan perluasan pencarian vektor dari top-k 3 ke 6, pembatasan jawaban hanya dari dokumen yang ditemukan (atau menolak dengan jujur), serta penilaian Faithfulness, Context Recall, dan Relevancy.",
    },
    problem: {
      ...PROJECTS[3].problem,
      businessContext:
        "Chatbot dokumentasi berbasis RAG sering terdengar meyakinkan saat dicoba sekilas, padahal diam-diam mengarang parameter API atau mengambil potongan dokumen yang tidak lengkap untuk pertanyaan teknis bertahap. Bagi asisten developer, jawaban halusinasi jauh lebih merugikan dibanding mengakui dokumen tidak tersedia karena engineer bisa langsung menyalin kode yang salah ke sistem. Tim membutuhkan alur evaluasi terukur yang mampu memisahkan masalah pencarian dokumen dari masalah halusinasi LLM.",
      primaryMetric: "RAGAS Faithfulness, Context Recall, dan Answer Relevancy",
    },
    dataset: {
      ...PROJECTS[3].dataset,
      stats: [
        { label: "Halaman sumber", value: "16 dok" },
        { label: "Potongan bersih", value: "500" },
        { label: "Set uji sintetis", value: "30 Q&A" },
        { label: "Sederhana / Kompleks", value: "10 / 20" },
      ],
      qualitySteps: [
        "Membersihkan 11% noise markup web (blok lisensi dan tag situs) dari 16 dokumentasi resmi Hugging Face sebelum mengindeks 500 chunk.",
        "Meninjau manual seluruh 30 pertanyaan uji RAGAS (10 sederhana, 20 multi-hop kompleks) dan tetap mempertahankan pertanyaan sulit agar skor evaluasi tetap realistis.",
      ],
    },
    pipeline: {
      ...PROJECTS[3].pipeline,
      stages: [
        {
          stage: "1. Audit Baseline",
          method: "top-k 3 + prompt dasar mengungkap celah pencarian",
          rationale: PROJECTS[3].pipeline.stages[0].rationale,
        },
        {
          stage: "2. Perluasan Retrieval",
          method: "Menaikkan top-k dari 3 menjadi 6 potongan per pertanyaan",
          rationale: PROJECTS[3].pipeline.stages[1].rationale,
        },
        {
          stage: "3. Grounding Ketat",
          method: "Mengunci jawaban ke konteks atau menolak dengan aman",
          rationale: PROJECTS[3].pipeline.stages[2].rationale,
        },
        {
          stage: "4. Gabungan & Audit Juri",
          method: "Menggabungkan top-k 6 + grounding & cek stabilitas juri LLM",
          rationale: PROJECTS[3].pipeline.stages[3].rationale,
        },
      ],
    },
    baseline: {
      ...PROJECTS[3].baseline,
      findings:
        "Jawaban baseline terdengar relevan (0.783) tetapi sering keluar dari isi dokumen (Faithfulness 0.689, Recall 0.440); memperluas pencarian ke top-k 6 dengan grounding ketat mengangkat Faithfulness hingga 0.975.",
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
          exp: "Pencarian Lebih Luas (top-k 6, prompt dasar)",
          faith: "0.820",
          recall: "0.563",
          relev: "0.796",
          mean: "0.726",
          refusals: "0 / 30 (0%)",
        },
        {
          exp: "Grounded Prompt (top-k 3)",
          faith: "0.906",
          recall: "0.460",
          relev: "0.623",
          mean: "0.663",
          refusals: "7 / 30 (23.3%)",
        },
        {
          exp: "Gabungan (top-k 6 + Grounded Prompt)",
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
        { label: "Pencarian Luas (top-k 6)", value: 0.82 },
        { label: "Grounded Prompt", value: 0.906 },
        { label: "Gabungan (top-k 6 + Grounding)", value: 0.975, highlight: true },
      ],
    },
    finalResult: {
      ...PROJECTS[3].finalResult,
      keyNumbers: [
        {
          label: "Faithfulness (Semua / Dijawab)",
          value: "0.975 / 0.989",
          delta: "+0.285 vs baseline",
        },
        {
          label: "Context Recall (Semua / Dijawab)",
          value: "0.580 / 0.705",
          delta: "+0.141 vs baseline",
        },
        {
          label: "Rata-rata RAGAS",
          value: "0.740",
          delta: "+0.103 vs baseline",
        },
        {
          label: "Pertanyaan Membaik",
          value: "19 / 30",
          delta: "4 turun, 7 stabil",
        },
      ],
    },
    conclusion: {
      ...PROJECTS[3].conclusion,
      businessImpact:
        "Menaikkan keakuratan faktual dari 0.689 menjadi 0.975 melindungi tim engineering dan support dari instruksi karangan maupun potongan kode yang rusak. Alih-alih merilis chatbot tanpa pengujian yang membuang waktu debugging dan menurunkan kepercayaan pengguna, sistem evaluasi ini memberi standar kualitas yang jelas: jawaban akurat saat dokumentasi tersedia, dan penolakan jujur saat informasinya tidak ditemukan.",
      tradeOffs: [
        "Grounding ketat membuat asisten menolak menjawab 9 dari 30 pertanyaan (30%) ketika dokumen yang diambil kurang lengkap; jika tim lebih memilih jawaban parsial tanpa penolakan, opsi top-k 6 tanpa penolakan ketat bisa menjadi jalan tengah (Faithfulness 0.820, 0% penolakan).",
      ],
      limitations: [
        "Penilai otomatis berbasis LLM menunjukkan pergeseran rata-rata hingga 0.024 antar pengulangan (dan lebih besar pada item tunggal), sehingga di produksi skor RAGAS tetap perlu didampingi pengecekan manual berkala.",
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
