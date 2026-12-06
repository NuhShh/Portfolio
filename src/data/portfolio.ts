export interface MetricRow {
  label: string;
  baseline: number;
  final: number;
  unit?: "%" | "score" | "ms" | "MB";
  note?: string;
}

export interface ComparisonColumn {
  key: string;
  label: string;
  align?: "left" | "right";
}

export interface ConfusionMatrixData {
  title: string;
  caption: string;
  labels: [string, string];
  /** [TN, FP, FN, TP] */
  baseline?: [number, number, number, number];
  final: [number, number, number, number];
}

export interface ChartSeriesPoint {
  label: string;
  value: number;
  baselineValue?: number;
  highlight?: boolean;
  detail?: string;
}

export interface ProjectCaseStudy {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  domain: string;
  year: string;
  tools: string[];
  /** Concise business-first summary shown on the landing page */
  cardSummary: string;
  /** Core tool keywords shown on the landing page */
  cardTools: string[];
  /** Expanded business-first summary shown on the detail page */
  businessSummary: string;
  /** Concise outcome figure shown on the landing page index */
  headlineMetric: {
    value: string;
    label: string;
    context: string;
  };
  /** Homepage switcher chart data (always real measured numbers, zero baseline) */
  switcherChart: {
    title: string;
    subtitle: string;
    unit: string;
    maxValue: number;
    baselineLabel: string;
    finalLabel: string;
    bars: {
      metric: string;
      baseline: number;
      final: number;
    }[];
  };
  animation: {
    mp4: string;
    poster: string;
    title: string;
    caption: string;
    durationSec: number;
  };
  problem: {
    businessContext: string;
    primaryMetric: string;
    metricRationale: string;
    supportingMetrics: string[];
  };
  dataset: {
    source: string;
    summary: string;
    stats: { label: string; value: string }[];
    qualitySteps: string[];
  };
  pipeline: {
    overview: string;
    stages: {
      stage: string;
      method: string;
      rationale: string;
    }[];
  };
  baseline: {
    setup: string;
    findings: string;
    keyNumbers: { label: string; value: string }[];
  };
  experiments: {
    summary: string;
    columns: ComparisonColumn[];
    rows: Record<string, string | number>[];
    highlightRowIndex: number;
    chartTitle: string;
    chartSubtitle: string;
    chartUnit: string;
    chartMax: number;
    chartPoints: ChartSeriesPoint[];
    secondaryChart?: {
      title: string;
      subtitle: string;
      unit: string;
      maxValue: number;
      points: ChartSeriesPoint[];
    };
    confusionMatrix?: ConfusionMatrixData;
    errorCases?: {
      caseLabel: string;
      observation: string;
      rootCause: string;
    }[];
  };
  finalResult: {
    selectedConfig: string;
    summary: string;
    keyNumbers: { label: string; value: string; delta: string }[];
  };
  conclusion: {
    businessImpact: string;
    tradeOffs: string[];
    limitations: string[];
    nextSteps: string[];
  };
}

export const PROFILE = {
  name: "Nuh Priyonggo",
  role: "Data Scientist",
  location: "Semarang, Central Java, Indonesia",
  email: "nhp5810@gmail.com",
  phoneDisplay: "+62 858 4290 6427",
  phoneHref: "https://wa.me/6285842906427",
  linkedin: "https://www.linkedin.com/in/nuh-priyonggo/",
  github: "https://github.com/NuhShh",
  portrait: {
    src: "/images/profile-portrait.jpeg",
    width: 1712,
    height: 1893,
    alt: "Portrait of Nuh Priyonggo",
    caption: "Semarang, Central Java, Indonesia. B.CS Informatics, Telkom University (GPA 3.85/4.00).",
  },
  heroHeadline: "Nuh Priyonggo",
  heroSentence:
    "Informatics graduate who builds end-to-end data analytics, machine learning, and LLM solutions in Python and SQL — spanning predictive modeling, computer vision, fine-tuned NLP, and RAG systems. Previously developed clinical web systems and KPI dashboards at RS Panti Wilasa Dr. Cipto, and currently delivers AI-assisted healthcare content workflows.",
  aboutSummary:
    "Informatics graduate from Telkom University (GPA 3.85/4.00) focused on practical data science, statistical modeling, and machine learning evaluation.",
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "customer-churn-prediction",
    index: "01",
    title: "Subscription Churn Detection with Leak-Free SMOTE and Optuna",
    shortTitle: "Churn",
    domain: "Tabular Machine Learning",
    year: "2026",
    tools: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "Optuna",
      "SMOTE",
      "Statsmodels VIF",
      "Pandas",
    ],
    cardTools: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "Optuna",
      "SMOTE",
      "VIF",
    ],
    cardSummary:
      "Acquiring new customers costs far more than keeping existing ones, so retention teams need to spot at-risk subscribers before they cancel. Using Random Forest, SMOTE, and Optuna, this model increased detection of likely churners from 55.90% to 71.43% on unseen customers, giving teams an earlier window to protect recurring revenue.",
    businessSummary:
      "Subscription businesses lose far more acquiring new customers than retaining existing ones, so retention budgets depend on identifying at-risk subscribers early without missing actual churners. By resolving multicollinearity with VIF, isolating SMOTE inside five-fold cross-validation to prevent data leakage, and tuning Random Forest for Recall with Optuna, detection of churning customers rose from 55.90% to 71.18% on validation and held at 71.43% on unseen test data.",
    headlineMetric: {
      value: "71.43%",
      label: "Test set recall",
      context: "Up from 55.90% baseline validation recall (+27.33% relative)",
    },
    switcherChart: {
      title: "Baseline vs. Optuna-tuned Random Forest (validation set)",
      subtitle: "Recall rose by 15.28 percentage points while F1 improved from 0.564 to 0.593.",
      unit: "%",
      maxValue: 100,
      baselineLabel: "Baseline RF + SMOTE",
      finalLabel: "Optuna-tuned RF + SMOTE",
      bars: [
        { metric: "Recall (primary)", baseline: 55.9, final: 71.18 },
        { metric: "F1-Score", baseline: 56.39, final: 59.33 },
        { metric: "Precision", baseline: 56.89, final: 50.87 },
        { metric: "Accuracy", baseline: 77.38, final: 74.48 },
      ],
    },
    animation: {
      mp4: "/animations/churn-pipeline.mp4",
      poster: "/animations/churn-pipeline-poster.png",
      title: "Leak-free five-fold cross-validation and SMOTE tuning pipeline",
      caption:
        "SMOTE oversampling runs strictly inside each training fold during 200 Optuna trials so validation and test metrics stay uncontaminated.",
      durationSec: 12,
    },
    problem: {
      businessContext:
        "Telecom and subscription providers face recurring revenue loss whenever subscribers leave unnoticed. Retention campaigns have finite budgets, so the modeling goal is to flag as many genuinely at-risk customers as possible before cancellation. A missed churner (False Negative) means losing an entire customer lifetime value, whereas contacting a loyal customer (False Positive) costs only a modest retention outreach.",
      primaryMetric: "Recall on the Churn class",
      metricRationale:
        "Because False Negatives directly translate to lost customers, Recall is prioritized over overall Accuracy. With 73.72% of accounts not churning, a naive classifier can score high Accuracy while missing most cancellations.",
      supportingMetrics: [
        "F1-Score to monitor the balance between Recall and Precision",
        "Precision to track outreach efficiency and False Positive volume",
        "Confusion Matrix to count actual churners caught vs. missed",
      ],
    },
    dataset: {
      source: "Subscription Customer Churn dataset (CSV)",
      summary:
        "Started with 7,046 subscriber records across 12 columns capturing tenure, contract length, billing preferences, payment methods, monthly charges, total charges, and churn status.",
      stats: [
        { label: "Raw rows", value: "7,046" },
        { label: "Clean rows", value: "6,879" },
        { label: "Churn rate", value: "26.28%" },
        { label: "Train / Val / Test", value: "4,402 / 1,101 / 1,376" },
      ],
      qualitySteps: [
        "Removed collinear spending features (TotalCharges VIF 10.04) and isolated 1,376 test accounts so retention metrics reflect unseen customers.",
        "Balanced the 73.7% vs. 26.3% class split strictly inside training folds so validation stayed completely leak-free.",
      ],
    },
    pipeline: {
      overview:
        "Strict train/validation/test isolation before feature pruning, in-fold SMOTE, and Optuna tuning.",
      stages: [
        {
          stage: "1. Leak-Free Split",
          method: "64% train, 16% validation, 20% unseen test",
          rationale:
            "Keeps 1,376 unseen test records completely untouched until final evaluation while preserving 1,101 validation rows for tuning comparison.",
        },
        {
          stage: "2. Feature Pruning (VIF)",
          method: "Dropped redundant TotalCharges (VIF 10.04 to < 2.5)",
          rationale:
            "Tenure and TotalCharges showed 0.82 correlation, with TotalCharges VIF at 10.04 and Tenure VIF at 7.59. Dropping TotalCharges lowered Tenure VIF to 2.48 and brought all 10 retained features below 2.5.",
        },
        {
          stage: "3. In-Fold SMOTE",
          method: "Oversampling runs only inside 5-fold CV training",
          rationale:
            "Applying SMOTE before splitting leaks synthetic neighbors into validation folds. Embedding SMOTE inside each CV fold guarantees honest out-of-fold Recall.",
        },
        {
          stage: "4. Optuna Recall Tuning",
          method: "200 Bayesian trials optimizing churn recall",
          rationale:
            "Explored n_estimators (100 to 500), max_depth (5 to 30), min_samples_split, min_samples_leaf, max_features, and criterion; converged on shallower regularized trees (max_depth=5, n_estimators=439, max_features=log2).",
        },
      ],
    },
    baseline: {
      setup:
        "Default scikit-learn RandomForestClassifier paired with in-pipeline SMOTE evaluated on the 1,101-row validation split.",
      findings:
        "The default baseline missed 127 of 288 churning customers on validation (55.90% recall); Optuna tuning cut missed churners down to 83 and held 71.43% recall on unseen test data.",
      keyNumbers: [
        { label: "Validation Recall", value: "55.90%" },
        { label: "Validation Precision", value: "56.89%" },
        { label: "Validation F1-Score", value: "56.39%" },
        { label: "False Negatives (missed)", value: "127" },
      ],
    },
    experiments: {
      summary:
        "Comparing default baseline parameters against the best Optuna configuration (max_depth=5, n_estimators=439, min_samples_split=3, min_samples_leaf=4, max_features=log2, gini) across validation and unseen test splits.",
      columns: [
        { key: "model", label: "Model and split", align: "left" },
        { key: "recall", label: "Recall", align: "right" },
        { key: "precision", label: "Precision", align: "right" },
        { key: "f1", label: "F1-Score", align: "right" },
        { key: "accuracy", label: "Accuracy", align: "right" },
      ],
      rows: [
        {
          model: "Baseline Random Forest + SMOTE (validation)",
          recall: "55.90%",
          precision: "56.89%",
          f1: "56.39%",
          accuracy: "77.38%",
        },
        {
          model: "Optuna-Tuned Random Forest + SMOTE (validation)",
          recall: "71.18%",
          precision: "50.87%",
          f1: "59.33%",
          accuracy: "74.48%",
        },
        {
          model: "Optuna-Tuned Random Forest + SMOTE (unseen test)",
          recall: "71.43%",
          precision: "49.31%",
          f1: "58.34%",
          accuracy: "74.06%",
        },
      ],
      highlightRowIndex: 2,
      chartTitle: "VIF multicollinearity reduction after dropping TotalCharges",
      chartSubtitle: "All retained predictors dropped well below the VIF threshold of 5.0.",
      chartUnit: " VIF",
      chartMax: 11,
      chartPoints: [
        { label: "TotalCharges (dropped)", value: 10.04, detail: "Removed" },
        { label: "Tenure (before)", value: 7.59, detail: "Before selection" },
        { label: "Tenure (after)", value: 2.48, highlight: true, detail: "After drop" },
        { label: "Contract (after)", value: 2.23, highlight: true },
        { label: "Electronic check", value: 1.95, highlight: true },
        { label: "MonthlyCharges", value: 1.48, highlight: true },
      ],
      confusionMatrix: {
        title: "Validation confusion matrix: Baseline vs. Tuned",
        caption:
          "Tuning reduced missed churners (False Negatives) from 127 down to 83 on validation (+44 true churners identified). On the unseen test set of 1,376 customers, the model caught 250 of 350 actual churners (100 FN).",
        labels: ["No Churn", "Churn"],
        baseline: [691, 122, 127, 161],
        final: [615, 198, 83, 205],
      },
    },
    finalResult: {
      selectedConfig:
        "RandomForestClassifier (n_estimators=439, max_depth=5, min_samples_split=3, min_samples_leaf=4, max_features=log2, criterion=gini) with in-fold SMOTE",
      summary:
        "Validation and test metrics aligned within 0.25 percentage points on Recall (71.18% vs. 71.43%), confirming stable generalization with no data leakage.",
      keyNumbers: [
        { label: "Unseen Test Recall", value: "71.43%", delta: "+27.33% rel. on val" },
        { label: "Churners Caught (Test)", value: "250 / 350", delta: "100 missed" },
        { label: "Validation F1-Score", value: "59.33%", delta: "+2.94 pp vs baseline" },
        { label: "Missed Churners (Val)", value: "83", delta: "Down from 127" },
      ],
    },
    conclusion: {
      businessImpact:
        "Catching 71.43% of churning customers instead of 55.90% means the business avoids missing roughly 44 additional cancellations for every 1,100 customers reviewed. Instead of losing subscribers silently or wasting budget on untargeted promotions, retention teams can direct low-cost outreach (such as renewal offers or check-in emails) specifically to high-risk accounts to protect recurring revenue.",
      tradeOffs: [
        "Catching more true churners brings more false alarms (Precision moved from 56.89% to 50.87%), so this model is best paired with low-cost retention outreach rather than expensive blanket discounts.",
      ],
      limitations: [
        "Results use the standard 0.50 cutoff; in production, the threshold can be adjusted directly against retention campaign budget and customer lifetime value.",
      ],
      nextSteps: [
        "Calibrate predicted probabilities and tune the classification threshold against real retention campaign cost and customer LTV.",
      ],
    },
  },
  {
    slug: "butterfly-species-cnn",
    index: "02",
    title: "Multi-Class Image Classification with Custom CNN (75 Species)",
    shortTitle: "Butterfly CNN",
    domain: "Computer Vision and Deep Learning",
    year: "2026",
    tools: [
      "TensorFlow",
      "Keras",
      "Custom CNN",
      "Data Augmentation",
      "L2 Regularization",
      "He Initialization",
      "TensorBoard",
    ],
    cardTools: [
      "TensorFlow",
      "Keras",
      "Custom CNN",
      "Data Augmentation",
      "L2",
      "He Initialization",
    ],
    cardSummary:
      "Manually sorting and labeling large image catalogs across dozens of similar categories is slow, expensive, and hard to scale. Using a custom TensorFlow/Keras CNN trained from scratch across 75 butterfly species, automated classification accuracy grew from 54.00% to 74.92% while cutting model size by 36.6%, enabling faster cataloging with lower server and storage costs.",
    businessSummary:
      "Ecological monitoring programs and natural history collections need automated species identification across dozens of visually similar insects without relying on heavy cloud transfer-learning models. Building and diagnosing five custom CNN architectures layer by layer from scratch showed how regularization, augmentation, and He weight initialization lifted 75-class validation accuracy from 54.00% to 74.92% while cutting model parameters by 36.6%.",
    headlineMetric: {
      value: "74.92%",
      label: "75-class val accuracy",
      context: "Up from 54.00% baseline with 36.6% fewer parameters (5.39M vs 8.50M)",
    },
    switcherChart: {
      title: "Custom CNN progression across 50 epochs (75 butterfly species)",
      subtitle: "Validation accuracy rose +20.92 pp while the train-validation gap dropped from 46.0% to 20.4%.",
      unit: "%",
      maxValue: 100,
      baselineLabel: "Baseline (3-layer CNN)",
      finalLabel: "Final (8-layer CNN + He Init)",
      bars: [
        { metric: "Validation Acc", baseline: 54.0, final: 74.92 },
        { metric: "Avg Val Acc (last 10 ep)", baseline: 54.1, final: 73.68 },
        { metric: "Train-Val Gap (lower better)", baseline: 46.0, final: 20.44 },
        { metric: "Train Acc", baseline: 100.0, final: 95.36 },
      ],
    },
    animation: {
      mp4: "/animations/cnn-pipeline.mp4",
      poster: "/animations/cnn-pipeline-poster.png",
      title: "Layer-by-layer custom CNN feature extraction and initialization audit",
      caption:
        "Tracks a 128x128 RGB specimen through online augmentation, four double-convolution blocks with He initialization and dropout, and the 75-class softmax head.",
      durationSec: 12,
    },
    problem: {
      businessContext:
        "Organizations handling large visual catalogs, such as biodiversity monitoring, agriculture, or visual inspection, face high manual labeling costs when sorting dozens of visually similar items. When paid cloud vision APIs or heavy pretrained models are not an option, teams need a lightweight, self-contained classifier that still generalizes reliably from limited labeled examples (~71 to 131 images per species).",
      primaryMetric: "Validation Accuracy and Train-Validation Generalization Gap across 75 classes",
      metricRationale:
        "With 75 balanced-to-moderately-skewed classes, random guessing yields 1.33% accuracy. Monitoring both final-epoch accuracy, 10-epoch trailing mean validation accuracy, and the train-validation gap separates genuine learning from single-epoch noise.",
      supportingMetrics: [
        "10-epoch trailing average validation accuracy to verify stability",
        "Validation categorical cross-entropy loss trend",
        "Parameter count (efficiency vs. capacity)",
      ],
    },
    dataset: {
      source: "Kaggle Butterfly Image Classification dataset (phucthaiv02)",
      summary:
        "6,499 labeled JPEG training images spanning 75 butterfly species, plus 2,786 unlabeled test images. Zero missing files and zero duplicate labels after sanity checks.",
      stats: [
        { label: "Labeled images", value: "6,499" },
        { label: "Species classes", value: "75" },
        { label: "Train / Val split", value: "5,199 / 1,300" },
        { label: "Input tensor", value: "128x128x3" },
      ],
      qualitySteps: [
        "Stratified all 75 species (71 to 131 images per class) across 80/20 train and validation splits with zero missing files.",
        "Applied live flip, rotation, zoom, and contrast augmentation during training to curb memorization on small per-class counts.",
      ],
    },
    pipeline: {
      overview:
        "Five custom Keras CNN architectures trained layer by layer for 50 epochs and compared in TensorBoard.",
      stages: [
        {
          stage: "1. Baseline (3-Layer CNN)",
          method: "3 conv blocks, 8.50M params, no regularization",
          rationale:
            "Establishes an unregularized reference point on raw resized images without augmentation.",
        },
        {
          stage: "2. Regularized 3-Layer CNN",
          method: "Added live augmentation, L2 decay, and dropout",
          rationale:
            "Targets the severe memorization observed in the baseline by expanding visual diversity and penalizing co-adapted weights.",
        },
        {
          stage: "3. Deep 8-Layer Diagnosis",
          method: "Default Glorot init stalled at 2.0% accuracy",
          rationale:
            "Increased depth and extra downsampling shrank the flattened feature map (reducing total params by 36.6%), but default Glorot caused training to stall at 2.0% accuracy.",
        },
        {
          stage: "4. Final 8-Layer CNN",
          method: "He initialization + block dropout (5.39M params)",
          rationale:
            "He initialization is scaled specifically for ReLU variance, immediately unlocking convergence to 73.08% and 74.92%.",
        },
      ],
    },
    baseline: {
      setup:
        "3-layer baseline CNN (8.50M parameters, 50 epochs, no augmentation or regularization).",
      findings:
        "The unregularized 3-layer baseline memorized training images (100% train vs. 54.00% validation accuracy); regularization, deeper pooling, and He initialization raised validation accuracy to 74.92% with 36.6% fewer parameters.",
      keyNumbers: [
        { label: "Training Accuracy", value: "100.00%" },
        { label: "Validation Accuracy", value: "54.00%" },
        { label: "Train-Val Gap", value: "46.00 pp" },
        { label: "Validation Loss", value: "5.00" },
      ],
    },
    experiments: {
      summary:
        "All five configurations trained for 50 epochs on the identical 5,199 / 1,300 stratified split and logged via TensorBoard.",
      columns: [
        { key: "config", label: "Configuration", align: "left" },
        { key: "params", label: "Params", align: "right" },
        { key: "valAcc", label: "Val Acc", align: "right" },
        { key: "avg10", label: "Last 10 Ep Avg", align: "right" },
        { key: "gap", label: "Train-Val Gap", align: "right" },
        { key: "valLoss", label: "Val Loss", align: "right" },
      ],
      rows: [
        {
          config: "Baseline (3-layer CNN)",
          params: "8.50M",
          valAcc: "54.00%",
          avg10: "54.10%",
          gap: "46.00%",
          valLoss: "5.00",
        },
        {
          config: "Regularized 3-layer (+Aug, L2, Dropout)",
          params: "8.50M",
          valAcc: "70.46%",
          avg10: "70.45%",
          gap: "23.69%",
          valLoss: "1.88",
        },
        {
          config: "Deep 8-layer (Default Glorot init)",
          params: "5.39M",
          valAcc: "2.00%",
          avg10: "Stalled",
          gap: "0.02%",
          valLoss: "4.31",
        },
        {
          config: "Deep 8-layer (He init)",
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
      highlightRowIndex: 4,
      chartTitle: "Validation accuracy across all five CNN experiments",
      chartSubtitle:
        "Switching the 8-layer CNN from default Glorot to He initialization recovered training from 2.00% to 73.08%.",
      chartUnit: "%",
      chartMax: 100,
      chartPoints: [
        { label: "Baseline (3-layer)", value: 54.0 },
        { label: "Regularized (+Aug/L2/Drop)", value: 70.46 },
        { label: "Deep 8-layer (Glorot)", value: 2.0, detail: "Stalled" },
        { label: "Deep 8-layer (He init)", value: 73.08 },
        { label: "Final (He + Block Drop)", value: 74.92, highlight: true },
      ],
      secondaryChart: {
        title: "Model parameter efficiency vs. generalization gap",
        subtitle: "Four pooling stages reduced parameter count by 3.12M compared with Config1 and Config2.",
        unit: "M params",
        maxValue: 10,
        points: [
          { label: "Config1 (54.0% val)", value: 8.5 },
          { label: "Config2 (70.5% val)", value: 8.5 },
          { label: "Config3a (73.1% val)", value: 5.39, highlight: true },
          { label: "Config3b (74.9% val)", value: 5.39, highlight: true },
        ],
      },
    },
    finalResult: {
      selectedConfig:
        "Config3b: 8 convolutional layers (4 double-conv blocks: 32, 64, 128, 256), he_normal init, L2(1e-4), per-block Dropout(0.25), classifier Dropout(0.5), online augmentation",
      summary:
        "Config3b delivered the highest validation accuracy (74.92%, trailing 10-epoch average 73.68%), the smallest generalization gap (20.44 pp), and 36.6% fewer parameters than the 3-layer baseline.",
      keyNumbers: [
        { label: "Validation Accuracy", value: "74.92%", delta: "+20.92 pp vs baseline" },
        { label: "Trailing 10-Ep Avg", value: "73.68%", delta: "+19.58 pp vs baseline" },
        { label: "Train-Val Gap", value: "20.44 pp", delta: "-25.56 pp vs baseline" },
        { label: "Total Parameters", value: "5.39M", delta: "-36.6% vs 8.50M" },
      ],
    },
    conclusion: {
      businessImpact:
        "For organizations managing large visual catalogs (such as ecological surveys, agriculture, or product sorting), lifting accuracy from 54.00% to 74.92% substantially cuts manual sorting time while keeping the model 36.6% smaller (20.55 MB instead of 32.43 MB). A compact, self-contained vision model lowers cloud hosting costs and runs more easily on field devices without paying per-image cloud API fees.",
      tradeOffs: [
        "The deeper 8-layer model uses 36.6% fewer parameters and less storage, though each image takes slightly more compute per pass than the 3-layer baseline.",
      ],
      limitations: [
        "With ~70 training photos per species, a 20.4% gap remains between training and validation accuracy; collecting more photos or adding transfer learning would raise real-world accuracy further.",
      ],
      nextSteps: [
        "Replace Flatten + Dense(256) with GlobalAveragePooling2D and BatchNormalization to further shrink parameters and curb overfitting.",
      ],
    },
  },
  {
    slug: "edge-sentiment-lora-onnx",
    index: "03",
    title: "Edge Sentiment Analysis with LoRA and ONNX INT8 Quantization",
    shortTitle: "Edge NLP",
    domain: "NLP and Edge AI Deployment",
    year: "2026",
    tools: [
      "PyTorch",
      "Transformers",
      "PEFT (LoRA)",
      "DistilBERT",
      "ONNX",
      "ONNX Runtime INT8",
      "Hugging Face Datasets",
    ],
    cardTools: [
      "PyTorch",
      "Transformers",
      "PEFT (LoRA)",
      "DistilBERT",
      "ONNX",
      "INT8 Quantization",
    ],
    cardSummary:
      "Monitoring customer reviews at scale usually requires expensive GPU servers because standard language models are heavy and slow on regular CPUs. By fine-tuning DistilBERT with LoRA and compressing it to ONNX INT8, the model became 3.98x smaller (67.4 MB) and 31.7% faster on CPU while improving accuracy to 0.8819 F1, allowing teams to run review analysis on low-cost servers or edge devices.",
    businessSummary:
      "Deploying Transformer sentiment classifiers on edge devices or CPU servers is blocked by 268 MB FP32 weights and high inference latency. Fine-tuning DistilBERT with LoRA on just 1.09% of parameters, fixing input truncation discovered through error analysis (lifting test F1 from 0.8419 to 0.8819 with zero extra parameters), and applying dynamic INT8 ONNX quantization compressed the model 3.98x to 67.4 MB and cut single-thread CPU latency by 31.7%.",
    headlineMetric: {
      value: "3.98x",
      label: "Model size compression",
      context: "268.0 MB FP32 to 67.4 MB INT8 with 0.8819 test F1 and 31.7% faster CPU inference",
    },
    switcherChart: {
      title: "CPU edge benchmark: PyTorch FP32 vs. ONNX FP32 vs. ONNX INT8",
      subtitle: "Single-thread CPU latency on 100 IMDb test reviews (batch size 1, max_length 256).",
      unit: " ms",
      maxValue: 340,
      baselineLabel: "PyTorch / ONNX FP32",
      finalLabel: "ONNX INT8 (quantized)",
      bars: [
        { metric: "Latency (ms/sample)", baseline: 305.4, final: 208.6 },
        { metric: "Model Size (MB)", baseline: 267.8, final: 67.4 },
      ],
    },
    animation: {
      mp4: "/animations/edge-lora-pipeline.mp4",
      poster: "/animations/edge-lora-pipeline-poster.png",
      title: "LoRA fine-tuning, weight merge, ONNX export, and INT8 compression",
      caption:
        "Shows 98.91% frozen DistilBERT weights paired with 3.0 MB LoRA adapters, merged to 268 MB FP32, then dynamically quantized 3.98x down to 67.4 MB INT8.",
      durationSec: 12,
    },
    problem: {
      businessContext:
        "Customer feedback platforms and on-device moderation tools need accurate sentiment classification without paying continuous GPU hosting costs. Full fine-tuning of a 67M-parameter Transformer is expensive to iterate on, and raw PyTorch FP32 checkpoints (268 MB) exceed typical edge memory and CPU latency budgets. The engineering challenge is delivering strong sentiment accuracy while shrinking deployment size and runtime latency.",
      primaryMetric: "Macro F1-Score alongside deployment footprint (MB) and single-thread CPU latency (ms)",
      metricRationale:
        "Macro F1 ensures balanced performance across positive and negative reviews, while model size (MB) and per-sample CPU latency (ms) determine whether the classifier is viable for edge deployment.",
      supportingMetrics: [
        "Trainable parameter percentage during LoRA fine-tuning",
        "Prediction agreement rate between PyTorch FP32 and ONNX INT8",
        "Maximum logit discrepancy after adapter merge and ONNX export",
      ],
    },
    dataset: {
      source: "Stanford IMDb Movie Reviews (stanfordnlp/imdb via Hugging Face)",
      summary:
        "50,000 labeled reviews (25k train, 25k test) audited for duplicates and cross-split leakage before sampling a clean, balanced 5,000 / 1,000 / 1,000 split.",
      stats: [
        { label: "Duplicates purged", value: "295" },
        { label: "Cross-split leaks removed", value: "123" },
        { label: "Train / Val / Test", value: "5,000 / 1,000 / 1,000" },
        { label: "Median review length", value: "230 tokens" },
      ],
      qualitySteps: [
        "Removed 295 duplicate reviews and 123 exact train-test overlaps before sampling so test metrics stayed leak-free.",
        "Discovered that 89.3% of reviews were truncated at 128 tokens; expanding to 256 tokens cut truncation in half and raised test F1 by +4.0 pp.",
      ],
    },
    pipeline: {
      overview:
        "End-to-end edge NLP workflow from LoRA fine-tuning and error-driven tuning to ONNX INT8 compression.",
      stages: [
        {
          stage: "1. LoRA Fine-Tuning",
          method: "Tuned 1.09% of DistilBERT params (3.0 MB adapter)",
          rationale:
            "Trains only 739,586 parameters (1.09% of 67.69M total), producing a 3.0 MB adapter in ~76 to 87 seconds on a Tesla T4 GPU.",
        },
        {
          stage: "2. Error-Driven Tuning",
          method: "Doubled token limit (128 to 256) to fix cut-offs",
          rationale:
            "All five most-confident errors were 182 to 697 tokens long with sentiment reversals past token 128. Expanding LoRA targets (B_allattn) gave +0.0001 F1, whereas raising max_length to 256 (C_len256) lifted validation F1 by +4.61 pp.",
        },
        {
          stage: "3. Merge & ONNX Export",
          method: "Merged weights to FP32 with 100% PyTorch parity",
          rationale:
            "Verified numerical parity before quantization: max logit diff after merge was 1.9e-6, and ONNX FP32 matched PyTorch on 100% of test predictions (max logit diff 2.5e-6).",
        },
        {
          stage: "4. INT8 Quantization",
          method: "Compressed 3.98x to 67.4 MB and sped CPU 31.7%",
          rationale:
            "Compresses linear layer weights from 32-bit float to 8-bit integer without requiring a calibration dataset, shrinking the artifact 3.98x.",
        },
      ],
    },
    baseline: {
      setup:
        "A_baseline: DistilBERT + LoRA on q_lin and v_lin (r=8, alpha=16, lr=2e-4, batch=16, 3 epochs, max_length=128).",
      findings:
        "The baseline cut off 89.3% of reviews at 128 tokens (0.8419 test F1) and weighed 268 MB; extending context to 256 tokens lifted test F1 to 0.8819, and ONNX INT8 compressed the model 3.98x to 67.4 MB.",
      keyNumbers: [
        { label: "Trainable Params", value: "1.09%" },
        { label: "Val Macro F1", value: "0.8469" },
        { label: "Test Macro F1", value: "0.8419" },
        { label: "Truncated Reviews", value: "89.3%" },
      ],
    },
    experiments: {
      summary:
        "Three controlled fine-tuning configurations followed by single-thread CPU deployment benchmarks across PyTorch, ONNX FP32, and ONNX INT8.",
      columns: [
        { key: "variant", label: "Experiment / Runtime", align: "left" },
        { key: "detail", label: "Key Change", align: "left" },
        { key: "f1", label: "Macro F1", align: "right" },
        { key: "size", label: "Artifact Size", align: "right" },
        { key: "latency", label: "CPU Latency", align: "right" },
      ],
      rows: [
        {
          variant: "Baseline LoRA (128 tokens)",
          detail: "1.09% trainable, 89.3% truncated",
          f1: "0.8469 val / 0.8419 test",
          size: "3.0 MB adapter",
          latency: "GPU train 76 s",
        },
        {
          variant: "Expanded LoRA (All Attention, 128 tokens)",
          detail: "1.31% trainable (+147k params)",
          f1: "0.8470 val",
          size: "3.6 MB adapter",
          latency: "GPU train 55 s",
        },
        {
          variant: "Tuned LoRA (256 tokens)",
          detail: "1.09% trainable, 44.0% truncated",
          f1: "0.8930 val / 0.8819 test",
          size: "3.0 MB adapter",
          latency: "GPU train 87 s",
        },
        {
          variant: "PyTorch Merged FP32 (CPU)",
          detail: "Full precision, 1-thread CPU",
          f1: "0.8798 (100% ref)",
          size: "267.8 MB",
          latency: "305.4 ms",
        },
        {
          variant: "ONNX FP32 (CPU)",
          detail: "Opset 14, 100% PyTorch match",
          f1: "0.8798 (100% match)",
          size: "268.0 MB",
          latency: "283.9 ms",
        },
        {
          variant: "ONNX INT8 Quantized (CPU)",
          detail: "3.98x smaller, 97% PyTorch match",
          f1: "0.8897 (97% match)",
          size: "67.4 MB",
          latency: "208.6 ms",
        },
      ],
      highlightRowIndex: 5,
      chartTitle: "Fine-tuning Macro F1: adapter size vs. review length",
      chartSubtitle:
        "Adding attention adapters changed F1 by +0.0001; doubling review length to 256 tokens added +0.0461.",
      chartUnit: " F1",
      chartMax: 1.0,
      chartPoints: [
        { label: "Baseline LoRA (128 tokens)", value: 0.8469 },
        { label: "Expanded LoRA (All Attn)", value: 0.847 },
        { label: "Tuned LoRA (256 tokens, val)", value: 0.893, highlight: true },
        { label: "Tuned LoRA (256 tokens, test)", value: 0.8819, highlight: true },
      ],
      secondaryChart: {
        title: "Deployment artifact size (MB) before and after INT8 quantization",
        subtitle: "Dynamic INT8 quantization shrinks the merged DistilBERT checkpoint 3.98x.",
        unit: " MB",
        maxValue: 300,
        points: [
          { label: "PyTorch Merged FP32", value: 267.8 },
          { label: "ONNX FP32", value: 268.0 },
          { label: "ONNX INT8", value: 67.4, highlight: true },
        ],
      },
      errorCases: [
        {
          caseLabel: "High-confidence FP (0.996 conf, 182 tokens)",
          observation: "Opened praising Victor Jory as an excellent actor before criticizing the film.",
          rootCause: "max_length=128 cut off the negative conclusion; model read only opening praise.",
        },
        {
          caseLabel: "High-confidence FP (0.986 conf, 359 tokens)",
          observation: "Reviewer described excitement before watching; disappointment appeared after token 128.",
          rootCause: "Sentiment reversal occurred past the truncation boundary.",
        },
        {
          caseLabel: "High-confidence FN (0.994 conf, 662 tokens)",
          observation: "Positive review began with skeptical retrospective framing.",
          rootCause: "Long-form review structure requires wider context than 128 tokens.",
        },
      ],
    },
    finalResult: {
      selectedConfig:
        "C_len256 merged DistilBERT exported to ONNX opset 14 and dynamically quantized to INT8",
      summary:
        "Understanding the data truncation bottleneck outperformed adding adapter parameters, and INT8 quantization delivered a 3.98x smaller, 31.7% faster CPU runtime with 97% prediction parity.",
      keyNumbers: [
        { label: "Model Size (INT8)", value: "67.4 MB", delta: "3.98x smaller than 268 MB" },
        { label: "CPU Latency (1 thread)", value: "208.6 ms", delta: "-31.7% vs PyTorch 305.4 ms" },
        { label: "Full Test Macro F1", value: "0.8819", delta: "+4.00 pp vs baseline" },
        { label: "INT8 Prediction Parity", value: "97.0%", delta: "3/100 flipped on N=100" },
      ],
    },
    conclusion: {
      businessImpact:
        "Shrinking the model from 268 MB down to 67.4 MB and cutting CPU inference time by 31.7% allows a company to deploy automated review monitoring on standard low-cost CPU servers or on-device apps instead of paying for dedicated GPU hosting. Fixing truncated reviews also prevents customer-experience teams from misclassifying long complaints that start politely and end negatively.",
      tradeOffs: [
        "INT8 compression changed 3 out of 100 predictions relative to the full FP32 model (97% agreement), a small accuracy trade-off in exchange for a 4x smaller footprint and 31.7% faster response time.",
      ],
      limitations: [
        "Speed benchmarks were measured on a single CPU thread across 100 reviews and should be verified directly on the target production server or edge hardware before rollout.",
      ],
      nextSteps: [
        "Benchmark ONNX INT8 across all 1,000 test examples and measure RAM and power draw on target edge devices.",
      ],
    },
  },
  {
    slug: "rag-evaluation-ragas",
    index: "04",
    title: "RAG Documentation Assistant for Transformers Evaluated with RAGAS",
    shortTitle: "RAG Eval",
    domain: "Generative AI and LLM Evaluation",
    year: "2026",
    tools: [
      "LangChain",
      "RAGAS",
      "Sentence-Transformers",
      "InMemoryVectorStore",
      "Python",
      "LLM-as-a-Judge",
    ],
    cardTools: [
      "LangChain",
      "RAGAS",
      "Sentence-Transformers",
      "InMemoryVectorStore",
      "Python",
    ],
    cardSummary:
      "Internal AI assistants hurt productivity when they invent wrong answers that employees or developers trust blindly. By systematically testing a LangChain RAG assistant with RAGAS and pairing wider document retrieval (top-k 6) with strict context grounding, factual reliability (Faithfulness) jumped from 0.689 to 0.975, giving teams a dependable assistant that refuses to guess when documentation is missing.",
    businessSummary:
      "Developer documentation assistants that hallucinate API arguments waste engineering time when users copy broken code directly into production. By building a clean 16-page Hugging Face documentation index, generating a 30-question RAGAS knowledge-graph benchmark, and running controlled one-variable experiments, Faithfulness climbed from 0.689 to 0.975 and Context Recall rose from 0.440 to 0.580 while documenting the exact refusal trade-off and LLM-judge variance.",
    headlineMetric: {
      value: "0.975",
      label: "Faithfulness score",
      context: "Up from 0.689 baseline (+0.285), with Context Recall up from 0.440 to 0.580",
    },
    switcherChart: {
      title: "RAGAS evaluation: Baseline vs. Top-k 6 + Grounded Prompt",
      subtitle: "Combining wider retrieval and strict grounding raised Faithfulness to 0.975 and Context Recall to 0.580.",
      unit: "",
      maxValue: 1.0,
      baselineLabel: "Baseline (top-k 3, basic)",
      finalLabel: "Final (top-k 6 + grounded)",
      bars: [
        { metric: "Faithfulness", baseline: 0.689, final: 0.975 },
        { metric: "Context Recall", baseline: 0.44, final: 0.58 },
        { metric: "Answer Relevancy", baseline: 0.783, final: 0.666 },
        { metric: "Overall Mean", baseline: 0.637, final: 0.74 },
      ],
    },
    animation: {
      mp4: "/animations/rag-pipeline.mp4",
      poster: "/animations/rag-pipeline-poster.png",
      title: "RAG retrieval tuning, grounding gate, and RAGAS judge evaluation",
      caption:
        "Illustrates expanding vector retrieval from top-k 3 to 6, gating generation to retrieved context (or clean refusal), and scoring Faithfulness, Context Recall, and Relevancy.",
      durationSec: 12,
    },
    problem: {
      businessContext:
        "Internal and developer-facing RAG chatbots often look fluent on manual spot checks while silently inventing API flags or pulling incomplete passages on multi-step technical questions. For a documentation assistant, an unsupported hallucinated answer is worse than admitting missing context because engineers copy responses straight into code. Teams need an evaluation pipeline that separates retrieval defects from generation defects before changing prompts or indexes.",
      primaryMetric: "RAGAS Faithfulness, Context Recall, and Answer Relevancy",
      metricRationale:
        "Evaluating all three metrics together isolates root causes: low Context Recall points to retrieval gaps, low Faithfulness points to LLM hallucination beyond retrieved chunks, and Answer Relevancy exposes off-topic answers or over-conservative refusals.",
      supportingMetrics: [
        "Refusal rate (%) when strict grounding is enabled",
        "Simple (single-hop) vs. complex (multi-hop) metric breakdown",
        "LLM-judge repeat-run drift (mean and max per-question variance)",
      ],
    },
    dataset: {
      source: "16 official Hugging Face Transformers English documentation pages (raw GitHub Markdown)",
      summary:
        "Covered quicktour, pipelines, chat templates, Trainer, tokenizers, generation strategies, PEFT, debugging, quantization, and sequence tasks. Built a custom 30-question synthetic benchmark via RAGAS Knowledge Graph (90 nodes, 3 developer personas) and manually reviewed every item.",
      stats: [
        { label: "Source pages", value: "16 docs" },
        { label: "Cleaned chunks", value: "500" },
        { label: "Synthetic test set", value: "30 Q&A" },
        { label: "Simple / Complex", value: "10 / 20" },
      ],
      qualitySteps: [
        "Stripped 11% web markup noise (license blocks and site tags) from 16 Hugging Face docs before indexing 500 chunks.",
        "Manually reviewed all 30 synthetic RAGAS questions (10 simple, 20 multi-hop) and retained difficult items so evaluation scores stayed honest.",
      ],
    },
    pipeline: {
      overview:
        "Controlled one-variable-at-a-time RAG experiments plus LLM-judge stability auditing.",
      stages: [
        {
          stage: "1. Baseline Audit",
          method: "top-k 3 + basic prompt exposed retrieval gaps",
          rationale:
            "Revealed retrieval as the primary bottleneck: 23 of 30 queries scored Context Recall < 0.70, and multi-hop complex queries collapsed from 0.67 down to 0.33 Context Recall.",
        },
        {
          stage: "2. Wider Retrieval",
          method: "Expanded top-k from 3 to 6 chunks per query",
          rationale:
            "Tested whether giving the generator broader context improves both retrieval coverage and factual grounding without forcing refusals.",
        },
        {
          stage: "3. Strict Grounding",
          method: "Locked answers strictly to context or safe refusal",
          rationale:
            "Isolated the effect of prompt grounding on hallucination suppression and quantified the exact refusal trade-off.",
        },
        {
          stage: "4. Combined + Judge Audit",
          method: "Combined top-k 6 + grounding and verified judge drift",
          rationale:
            "Tested both levers together and verified whether observed experiment gains exceeded automated judge noise.",
        },
      ],
    },
    baseline: {
      setup:
        "Baseline RAG (chunk 500/50, top-k 3, basic prompt) evaluated across all 30 RAGAS questions.",
      findings:
        "Baseline answers sounded relevant (0.783) but often went beyond retrieved docs (0.689 Faithfulness, 0.440 Recall); expanding retrieval to top-k 6 with strict grounding lifted Faithfulness to 0.975.",
      keyNumbers: [
        { label: "Faithfulness", value: "0.689" },
        { label: "Context Recall", value: "0.440" },
        { label: "Answer Relevancy", value: "0.783" },
        { label: "Queries with Recall < 0.70", value: "23 / 30" },
      ],
    },
    experiments: {
      summary:
        "One-variable-at-a-time experiments plus refusal diagnostics and judge repeatability testing.",
      columns: [
        { key: "exp", label: "Experiment", align: "left" },
        { key: "faith", label: "Faithfulness", align: "right" },
        { key: "recall", label: "Context Recall", align: "right" },
        { key: "relev", label: "Relevancy", align: "right" },
        { key: "mean", label: "Mean", align: "right" },
        { key: "refusals", label: "Refusals", align: "right" },
      ],
      rows: [
        {
          exp: "Baseline (top-k 3, basic prompt)",
          faith: "0.689",
          recall: "0.440",
          relev: "0.783",
          mean: "0.637",
          refusals: "0 / 30 (0%)",
        },
        {
          exp: "Wider Retrieval (top-k 6, basic prompt)",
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
          exp: "Combined (top-k 6 + Grounded Prompt)",
          faith: "0.975",
          recall: "0.580",
          relev: "0.666",
          mean: "0.740",
          refusals: "9 / 30 (30.0%)",
        },
      ],
      highlightRowIndex: 3,
      chartTitle: "Faithfulness progression across RAG experiments",
      chartSubtitle:
        "Combining top-k 6 and strict grounding pushed Faithfulness to 0.975 overall (0.989 on answered questions).",
      chartUnit: "",
      chartMax: 1.0,
      chartPoints: [
        { label: "Baseline (top-k 3)", value: 0.689 },
        { label: "Wider Retrieval (top-k 6)", value: 0.82 },
        { label: "Grounded Prompt", value: 0.906 },
        { label: "Combined (top-k 6 + Grounding)", value: 0.975, highlight: true },
      ],
      secondaryChart: {
        title: "Baseline performance drop: simple vs. complex multi-hop queries",
        subtitle: "Multi-hop queries exposed retrieval weakness most sharply on Context Recall (0.67 to 0.33).",
        unit: "",
        maxValue: 1.0,
        points: [
          { label: "Simple: Faithfulness", value: 0.84, highlight: true },
          { label: "Complex: Faithfulness", value: 0.61 },
          { label: "Simple: Context Recall", value: 0.67, highlight: true },
          { label: "Complex: Context Recall", value: 0.33 },
        ],
      },
      errorCases: [
        {
          caseLabel: "Q18 (Multi-hop NER + batch lists)",
          observation: "Retrieved Pipeline and NER overview chunks, missing list-batching options.",
          rootCause: "Fixed 500-char chunking split related sub-sections across separate vectors.",
        },
        {
          caseLabel: "Q4 (HF Hub + text-gen Pipeline)",
          observation: "Retriever pulled model-sharing passages instead of text-generation pipeline usage.",
          rootCause: "Dense similarity over-weighted Hub keywords in the query.",
        },
        {
          caseLabel: "LLM-Judge Noise Check (Run 1 vs. Run 2 on E0)",
          observation: "Mean drift stayed under 0.025 (Faithfulness 0.005, Relevancy 0.006, Recall 0.024).",
          rootCause: "Single-question Context Recall varied up to 0.286 between runs, proving small deltas need manual verification.",
        },
      ],
    },
    finalResult: {
      selectedConfig: "E3: top-k=6 similarity retrieval + strict grounded system prompt",
      summary:
        "E3 achieved the highest average RAGAS score (0.740, +0.103 vs. baseline) and highest Faithfulness (0.975 overall, 0.989 when answering). Across 30 questions, 19 improved (> +0.05), 7 stayed stable, and 4 declined.",
      keyNumbers: [
        { label: "Faithfulness (All / Answered)", value: "0.975 / 0.989", delta: "+0.285 vs baseline" },
        { label: "Context Recall (All / Answered)", value: "0.580 / 0.705", delta: "+0.141 vs baseline" },
        { label: "Overall RAGAS Mean", value: "0.740", delta: "+0.103 vs baseline" },
        { label: "Improved Questions", value: "19 / 30", delta: "4 declined, 7 stable" },
      ],
    },
    conclusion: {
      businessImpact:
        "Raising factual reliability from 0.689 to 0.975 protects engineering and support teams from acting on fabricated instructions or broken code snippets. Instead of shipping an unverified chatbot that wastes debugging time and erodes trust, this evaluation setup gives product owners a measurable safety bar: accurate answers when documentation covers the topic, and clear refusals when it does not.",
      tradeOffs: [
        "Strict grounding caused the assistant to decline 9 of 30 questions (30%) when retrieved passages were incomplete; if a team prefers partial answers over refusals, top-k 6 without strict refusal offers a middle ground (0.820 Faithfulness, 0% refusals).",
      ],
      limitations: [
        "Automated LLM judges showed up to 0.024 average drift across repeat runs (and larger swings on single items), so production rollouts should pair automated RAGAS scores with periodic human spot checks.",
      ],
      nextSteps: [
        "Move to heading-aware Markdown chunking and hybrid retrieval with reranking to lift Context Recall on multi-hop questions.",
      ],
    },
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  locationOrContext: string;
  highlights: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    period: "Nov 2026 to Present",
    role: "Freelance AI Content Producer",
    organization: "Private Client (Doctor)",
    locationOrContext:
      "Content published for Klinik Pratama Prima Medika and RS Panti Wilasa Dr. Cipto",
    highlights: [
      "Produced 20+ educational videos and carousel posts on obesity and healthcare, managing research, scriptwriting, and visual delivery including 3D animated explainers.",
      "Built a reusable AI-assisted production workflow using AI agents and Three.js to support repeatable content delivery.",
    ],
  },
  {
    period: "Jul 2025 to Aug 2025",
    role: "IT & Full Stack Developer Intern",
    organization: "Rumah Sakit Panti Wilasa Dr. Cipto",
    locationOrContext: "Semarang, Indonesia",
    highlights: [
      "Standardized and validated 40+ clinical data fields and designed an operational KPI analytics dashboard to improve hospital reporting accuracy and real-time tracking.",
      "Built the Medical Check-Up (MCU) web platform used by 20+ clinical staff, replacing manual clinical records with structured digital workflows backed by 20+ RESTful API endpoints.",
    ],
  },
];

export interface EducationItem {
  period: string;
  program: string;
  institution: string;
  detail: string;
}

export const EDUCATION: EducationItem[] = [
  {
    period: "Jun 2026 to Present",
    program: "Bootcamp Data Science & Machine Learning",
    institution: "Dibimbing.id",
    detail:
      "Data preprocessing, EDA, statistical analysis, feature engineering, SQL, supervised and unsupervised learning, ensemble learning, deep learning, and time series forecasting.",
  },
  {
    period: "Sep 2022 to Jan 2026",
    program: "Bachelor of Computer Science (Informatics)",
    institution: "Universitas Telkom, Bandung",
    detail:
      "GPA 3.85 / 4.00. Relevant coursework: Data Analysis, Machine Learning, Data Mining, Artificial Intelligence, Database Systems, Statistics for Data Science. Final project: Performance Evaluation of LightGCN for Amazon Product Recommendation.",
  },
];

export interface HonorItem {
  period: string;
  title: string;
  organization: string;
  detail: string;
}

export const HONORS: HonorItem[] = [
  {
    period: "Dec 2025",
    title: "Paper Author and Presenter",
    organization: "BTS Informatics International Conference (IEEE Indonesia Section)",
    detail:
      "Authored and presented the research paper Performance Evaluation of LightGCN for Amazon Product Recommendation, improving Recall@20 by 116% and NDCG@20 by 101% over Item-Based Collaborative Filtering.",
  },
];

export interface CertificationItem {
  year: string;
  title: string;
  issuer: string;
  verifyUrl: string;
}

export const CERTIFICATIONS: CertificationItem[] = [
  {
    year: "2026",
    title: "Data Analysis and Visualization Foundations Specialization",
    issuer: "IBM via Coursera",
    verifyUrl:
      "https://drive.google.com/file/d/1YHTxOeMfJGY5AOB9-giCCleWzYZkiimr/view?usp=sharing",
  },
  {
    year: "2026",
    title: "AI Professional Certificate",
    issuer: "Google via Coursera",
    verifyUrl:
      "https://drive.google.com/file/d/1l_eAXNsTEvG429ZDhXKvQt0LEr1IL48p/view?usp=sharing",
  },
  {
    year: "2026",
    title: "Data Analysis and Visualization with Microsoft Excel",
    issuer: "Logical Operation via Coursera",
    verifyUrl:
      "https://drive.google.com/file/d/1GjXY3b1e1u68u8Qv-8N-Dd2sQ2o1GnbU/view?usp=drive_link",
  },
  {
    year: "2026",
    title: "SQL Fundamentals for Data Analysts",
    issuer: "Corporate Finance Institute via Coursera",
    verifyUrl:
      "https://drive.google.com/file/d/1WJHod8OYYyV-ZRkOoPbL-GLNcpPOhVhY/view?usp=drive_link",
  },
  {
    year: "2026",
    title: "Power BI Masterclass",
    issuer: "Packt via Coursera",
    verifyUrl:
      "https://drive.google.com/file/d/1Toh9nlL5q6v11TeWhd1ivhzBhNtmeCjN/view?usp=drive_link",
  },
  {
    year: "2025",
    title: "Azure AI Fundamentals",
    issuer: "Microsoft Certification",
    verifyUrl:
      "https://drive.google.com/file/d/158hbJg0wsIAUwh9_ZXAeEgAHT8AV7csj/view?usp=drive_link",
  },
];

export interface SkillGroup {
  category: string;
  items: string;
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Programming & Data Analytics",
    items: "Python, SQL, Pandas, NumPy, Data Cleaning, EDA, Statistical Analysis",
  },
  {
    category: "Machine Learning & Deep Learning",
    items:
      "Scikit-learn, PyTorch, TensorFlow, Keras, Optuna, SMOTE, Ensemble Learning, CNNs, LoRA, ONNX Runtime",
  },
  {
    category: "Generative AI",
    items:
      "LLMs, LangChain, LangGraph, Retrieval-Augmented Generation (RAG), RAGAS, Vector Databases, Prompt Engineering",
  },
  {
    category: "Data Visualization & Databases",
    items:
      "Power BI, Tableau, Microsoft Excel, Matplotlib, Seaborn, SQL Server, MySQL, SSMS",
  },
  {
    category: "Tools & Languages",
    items:
      "Git, GitHub, Streamlit, Google Sheets. Indonesian (Native), English (B2, Telkom Language Center EPrT Certification)",
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
