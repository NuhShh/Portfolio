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
    "I'm an Informatics graduate working in data science and machine learning with Python and SQL. My projects cover statistical analysis, predictive and classification models, recommendation systems, and LLM/RAG workflows. Previously, I interned at RS Panti Wilasa Dr. Cipto, where I validated clinical data and built a web app and KPI dashboard for the hospital. Right now, I produce AI-assisted healthcare content while looking for a Data Scientist role where I can build and deploy models.",
  aboutSummary:
    "Informatics graduate from Telkom University (GPA 3.85/4.00) working on data science, statistical modeling, and machine learning evaluation.",
};

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "customer-churn-prediction",
    index: "01",
    title: "Subscription Churn Prediction with Optuna",
    shortTitle: "Churn",
    domain: "Tabular machine learning",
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
      "Built a churn classifier to flag subscribers likely to cancel before they leave. Balancing training folds with SMOTE and optimizing Random Forest hyperparameters with Optuna lifted churn recall from 55.90% to 71.43% on unseen test customers.",
    businessSummary:
      "Built a churn prediction pipeline to flag at-risk subscribers early. After pruning collinear features with VIF and balancing training folds with SMOTE, tuning Random Forest for Recall across 200 Optuna trials lifted churn recall from 55.90% to 71.18% on validation and held at 71.43% on the unseen test set.",
    headlineMetric: {
      value: "71.43%",
      label: "At-risk subscribers caught",
      context:
        "Catches 44 more canceling customers per ~1,100 accounts (up from 55.90% baseline) so retention teams can intervene early",
    },
    switcherChart: {
      title: "Baseline vs. Optuna-tuned Random Forest (validation set)",
      subtitle: "Recall rose by 15.28 percentage points while F1 moved from 56.39% to 59.33%.",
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
      title: "SMOTE balancing and 200-trial Optuna recall optimization",
      caption:
        "Balances imbalanced churn folds with in-fold SMOTE and runs 200 Optuna trials to lift unseen-test churn recall from 55.90% to 71.43%.",
      durationSec: 12,
    },
    problem: {
      businessContext:
        "Subscription teams lose revenue every time a customer cancels without warning. Because retention budgets are limited, the model needs to catch as many likely churners as possible. Missing a churner (False Negative) costs that customer's lifetime value, while messaging a loyal customer (False Positive) only costs a small outreach.",
      primaryMetric: "Recall on the Churn class",
      metricRationale:
        "False Negatives mean lost customers, so I prioritized Recall over overall Accuracy. Since 73.72% of accounts do not churn, a naive classifier can reach high Accuracy while missing most cancellations.",
      supportingMetrics: [
        "F1-Score to check the balance between Recall and Precision",
        "Precision to track outreach efficiency and False Positive volume",
        "Confusion Matrix to count actual churners caught vs. missed",
      ],
    },
    dataset: {
      source: "Subscription Customer Churn dataset (CSV)",
      summary:
        "The dataset starts with 7,046 subscriber records and 12 columns: tenure, contract length, billing preferences, payment methods, monthly charges, total charges, and churn status.",
      stats: [
        { label: "Raw rows", value: "7,046" },
        { label: "Clean rows", value: "6,879" },
        { label: "Churn rate", value: "26.28%" },
        { label: "Train / Val / Test", value: "4,402 / 1,101 / 1,376" },
      ],
      qualitySteps: [
        "Removed TotalCharges (VIF 10.04) because it duplicated tenure and monthly spend, then locked 1,376 test accounts out of all training steps.",
        "Ran SMOTE only inside training folds to balance the 73.7% vs. 26.3% class split without leaking synthetic rows into validation.",
      ],
    },
    pipeline: {
      overview:
        "Strict train, validation, and test isolation before VIF pruning, in-fold SMOTE, and Optuna tuning.",
      stages: [
        {
          stage: "1. Stratified split",
          method: "64% train, 16% validation, 20% unseen test",
          rationale:
            "Keeps 1,376 unseen test records untouched until final evaluation and reserves 1,101 validation rows for tuning comparison.",
        },
        {
          stage: "2. Feature pruning (VIF)",
          method: "Dropped redundant TotalCharges (VIF 10.04 to < 2.5)",
          rationale:
            "Tenure and TotalCharges had a 0.82 correlation, with TotalCharges VIF at 10.04 and Tenure VIF at 7.59. Dropping TotalCharges lowered Tenure VIF to 2.48 and put all 10 retained features below 2.5.",
        },
        {
          stage: "3. In-fold SMOTE",
          method: "Oversampling runs only inside 5-fold CV training",
          rationale:
            "Running SMOTE before splitting leaks synthetic neighbors into validation folds. Keeping SMOTE inside each CV fold produces honest out-of-fold Recall.",
        },
        {
          stage: "4. Optuna Recall tuning",
          method: "200 Bayesian trials optimizing churn recall",
          rationale:
            "Searched n_estimators (100 to 500), max_depth (5 to 30), min_samples_split, min_samples_leaf, max_features, and criterion; the best setup used shallower regularized trees (max_depth=5, n_estimators=439, max_features=log2).",
        },
      ],
    },
    baseline: {
      setup:
        "Default scikit-learn RandomForestClassifier paired with in-pipeline SMOTE on the 1,101-row validation split.",
      findings:
        "The default Random Forest missed 127 of 288 churners on validation (55.90% recall). Optuna tuning cut missed churners to 83 (71.18% recall), and test recall held at 71.43%.",
      keyNumbers: [
        { label: "Validation recall", value: "55.90%" },
        { label: "Validation precision", value: "56.89%" },
        { label: "Validation F1-Score", value: "56.39%" },
        { label: "False Negatives (missed)", value: "127" },
      ],
    },
    experiments: {
      summary:
        "Comparison of default parameters against the best Optuna configuration (max_depth=5, n_estimators=439, min_samples_split=3, min_samples_leaf=4, max_features=log2, gini) across validation and unseen test splits.",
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
          model: "Optuna-tuned Random Forest + SMOTE (validation)",
          recall: "71.18%",
          precision: "50.87%",
          f1: "59.33%",
          accuracy: "74.48%",
        },
        {
          model: "Optuna-tuned Random Forest + SMOTE (unseen test)",
          recall: "71.43%",
          precision: "49.31%",
          f1: "58.34%",
          accuracy: "74.06%",
        },
      ],
      highlightRowIndex: 2,
      chartTitle: "VIF multicollinearity reduction after dropping TotalCharges",
      chartSubtitle: "All retained predictors dropped below the VIF threshold of 5.0.",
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
        title: "Validation confusion matrix: baseline vs. tuned",
        caption:
          "Tuning cut missed churners (False Negatives) from 127 to 83 on validation (+44 true churners caught). On the unseen test set of 1,376 customers, the model caught 250 of 350 actual churners (100 FN).",
        labels: ["No Churn", "Churn"],
        baseline: [691, 122, 127, 161],
        final: [615, 198, 83, 205],
      },
    },
    finalResult: {
      selectedConfig:
        "RandomForestClassifier (n_estimators=439, max_depth=5, min_samples_split=3, min_samples_leaf=4, max_features=log2, criterion=gini) with in-fold SMOTE",
      summary:
        "Validation and test Recall stayed within 0.25 percentage points (71.18% vs. 71.43%), showing stable generalization without data leakage.",
      keyNumbers: [
        { label: "Unseen test recall", value: "71.43%", delta: "+27.33% rel. on val" },
        { label: "Churners caught (test)", value: "250 / 350", delta: "100 missed" },
        { label: "Validation F1-Score", value: "59.33%", delta: "+2.94 pp vs baseline" },
        { label: "Missed churners (val)", value: "83", delta: "Down from 127" },
      ],
    },
    conclusion: {
      businessImpact:
        "Raising churn recall from 55.90% to 71.43% catches about 44 extra at-risk accounts per 1,100 customers reviewed. Retention teams can send low-cost renewal offers or check-in emails to those accounts before they cancel.",
      tradeOffs: [
        "Catching more churners raises false alarms (Precision moved from 56.89% to 50.87%), so this model fits low-cost outreach like emails better than expensive discounts.",
      ],
      limitations: [
        "These scores use the default 0.50 cutoff. In production, teams can adjust the threshold to match their campaign budget and customer lifetime value.",
      ],
      nextSteps: [
        "Calibrate predicted probabilities and tune the classification threshold against real retention campaign cost and customer LTV.",
      ],
    },
  },
  {
    slug: "butterfly-species-cnn",
    index: "02",
    title: "75-Species Butterfly Classifier with a Custom CNN",
    shortTitle: "Butterfly CNN",
    domain: "Computer vision and deep learning",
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
      "Trained a custom TensorFlow/Keras CNN from scratch to classify 75 butterfly species from 6,499 photos. Adding augmentation, L2 regularization, deeper pooling, and He initialization raised validation accuracy from 54.00% to 74.92% while cutting model parameters by 36.6% (from 8.50M to 5.39M).",
    businessSummary:
      "Built and tested five custom CNN architectures from scratch to classify 75 butterfly species without heavy pretrained models. Adding regularization, online augmentation, deeper pooling, and He initialization lifted validation accuracy from 54.00% to 74.92% while shrinking parameters by 36.6%.",
    headlineMetric: {
      value: "74.92%",
      label: "Accuracy across 75 species",
      context:
        "Cuts manual photo sorting (up from 54.00%) while shrinking model size 36.6% to run offline without cloud API fees",
    },
    switcherChart: {
      title: "Custom CNN progression across 50 epochs (75 butterfly species)",
      subtitle: "Validation accuracy rose +20.92 pp while the train-validation gap dropped from 46.0% to 20.4%.",
      unit: "%",
      maxValue: 100,
      baselineLabel: "Baseline (3-layer CNN)",
      finalLabel: "Final (8-layer CNN + He init)",
      bars: [
        { metric: "Validation accuracy", baseline: 54.0, final: 74.92 },
        { metric: "Avg val acc (last 10 ep)", baseline: 54.1, final: 73.68 },
        { metric: "Train-val gap (lower better)", baseline: 46.0, final: 20.44 },
        { metric: "Train accuracy", baseline: 100.0, final: 95.36 },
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
        "Biodiversity surveys, agriculture, and visual inspection teams often need to sort thousands of photos across dozens of similar classes. When paid cloud vision APIs or large pretrained models are not an option, they need a small standalone classifier that still learns from limited data (71 to 131 photos per species).",
      primaryMetric: "Validation accuracy and train-validation generalization gap across 75 classes",
      metricRationale:
        "Across 75 classes, random guessing scores 1.33% accuracy. Tracking final-epoch accuracy, the 10-epoch trailing mean, and the train-validation gap separates real generalization from single-epoch noise.",
      supportingMetrics: [
        "10-epoch trailing average validation accuracy to verify stability",
        "Validation categorical cross-entropy loss trend",
        "Parameter count (efficiency vs. capacity)",
      ],
    },
    dataset: {
      source: "Kaggle Butterfly Image Classification dataset (phucthaiv02)",
      summary:
        "6,499 labeled JPEG training images across 75 butterfly species, plus 2,786 unlabeled test images. Sanity checks found no missing files and no duplicate labels.",
      stats: [
        { label: "Labeled images", value: "6,499" },
        { label: "Species classes", value: "75" },
        { label: "Train / Val split", value: "5,199 / 1,300" },
        { label: "Input tensor", value: "128x128x3" },
      ],
      qualitySteps: [
        "Checked all 6,499 images for missing files or duplicate labels, then split all 75 species (71 to 131 photos each) into a stratified 80/20 train-validation split.",
        "Added live flip, rotation, zoom, and contrast augmentation during training so the network would stop memorizing the small per-species sets.",
      ],
    },
    pipeline: {
      overview:
        "Five custom Keras CNN architectures trained for 50 epochs and compared in TensorBoard.",
      stages: [
        {
          stage: "1. Baseline (3-layer CNN)",
          method: "3 conv blocks, 8.50M params, no regularization",
          rationale:
            "Sets an unregularized reference point on resized images without augmentation.",
        },
        {
          stage: "2. Regularized 3-layer CNN",
          method: "Added live augmentation, L2 decay, and dropout",
          rationale:
            "Targets the baseline's heavy memorization by adding visual variety and penalizing large weights.",
        },
        {
          stage: "3. Deep 8-layer diagnosis",
          method: "Default Glorot init stalled at 2.0% accuracy",
          rationale:
            "Extra depth and downsampling shrank the flattened feature map (36.6% fewer parameters), but default Glorot initialization stalled training at 2.0% accuracy.",
        },
        {
          stage: "4. Final 8-layer CNN",
          method: "He initialization + block dropout (5.39M params)",
          rationale:
            "He initialization matches ReLU variance, fixing the stall and lifting validation accuracy to 73.08% and 74.92%.",
        },
      ],
    },
    baseline: {
      setup:
        "3-layer baseline CNN (8.50M parameters, 50 epochs, no augmentation or regularization).",
      findings:
        "The 3-layer baseline memorized the training set (100% train vs. 54.00% validation accuracy). Switching to an 8-layer CNN with regularization and He initialization raised validation accuracy to 74.92% using 36.6% fewer parameters.",
      keyNumbers: [
        { label: "Training accuracy", value: "100.00%" },
        { label: "Validation accuracy", value: "54.00%" },
        { label: "Train-val gap", value: "46.00 pp" },
        { label: "Validation loss", value: "5.00" },
      ],
    },
    experiments: {
      summary:
        "All five configurations trained for 50 epochs on the same 5,199 / 1,300 stratified split and logged in TensorBoard.",
      columns: [
        { key: "config", label: "Configuration", align: "left" },
        { key: "params", label: "Params", align: "right" },
        { key: "valAcc", label: "Val acc", align: "right" },
        { key: "avg10", label: "Last 10 ep avg", align: "right" },
        { key: "gap", label: "Train-val gap", align: "right" },
        { key: "valLoss", label: "Val loss", align: "right" },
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
          config: "Deep 8-layer (default Glorot init)",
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
          config: "Final 8-layer (He init + block dropout)",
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
        { label: "Final (He + block drop)", value: 74.92, highlight: true },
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
        "Config3b reached the highest validation accuracy (74.92%, trailing 10-epoch average 73.68%), the smallest generalization gap (20.44 pp), and 36.6% fewer parameters than the 3-layer baseline.",
      keyNumbers: [
        { label: "Validation accuracy", value: "74.92%", delta: "+20.92 pp vs baseline" },
        { label: "Trailing 10-ep avg", value: "73.68%", delta: "+19.58 pp vs baseline" },
        { label: "Train-val gap", value: "20.44 pp", delta: "-25.56 pp vs baseline" },
        { label: "Total parameters", value: "5.39M", delta: "-36.6% vs 8.50M" },
      ],
    },
    conclusion: {
      businessImpact:
        "Lifting accuracy from 54.00% to 74.92% reduces manual photo sorting, and shrinking the model from 32.43 MB to 20.55 MB (-36.6%) lowers storage and hosting costs. Because it is small and self-contained, it can run on field devices without per-image cloud API fees.",
      tradeOffs: [
        "The 8-layer model uses 36.6% fewer parameters and less storage, though each image takes slightly more compute per pass than the 3-layer baseline.",
      ],
      limitations: [
        "With roughly 70 training photos per species, a 20.4% gap remains between training and validation accuracy. Adding more labeled photos or using transfer learning would raise real-world accuracy further.",
      ],
      nextSteps: [
        "Replace Flatten + Dense(256) with GlobalAveragePooling2D and BatchNormalization to shrink parameters further and reduce overfitting.",
      ],
    },
  },
  {
    slug: "edge-sentiment-lora-onnx",
    index: "03",
    title: "CPU Sentiment Classifier with LoRA and ONNX INT8 Quantization",
    shortTitle: "Edge NLP",
    domain: "NLP and edge AI deployment",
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
      "Fine-tuned DistilBERT on IMDb reviews with LoRA (1.09% of weights) and compressed it to ONNX INT8 for CPU deployment. Raising the review limit from 128 to 256 tokens lifted test F1 from 0.8419 to 0.8819, and INT8 quantization shrank the model 3.98x (to 67.4 MB) while cutting CPU latency by 31.7%.",
    businessSummary:
      "Full 268 MB FP32 Transformer checkpoints are too heavy and slow for many CPU servers and edge devices. I fine-tuned DistilBERT with LoRA on 1.09% of its parameters, fixed input truncation to lift test F1 from 0.8419 to 0.8819, and quantized the merged model to ONNX INT8, cutting size 3.98x (to 67.4 MB) and single-thread CPU latency by 31.7%.",
    headlineMetric: {
      value: "3.98x",
      label: "Smaller for standard CPU servers",
      context:
        "Shrank from 268 MB to 67.4 MB and runs 31.7% faster on CPUs (0.8819 F1), cutting hosting costs without a GPU",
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
        { metric: "Model size (MB)", baseline: 267.8, final: 67.4 },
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
        "Customer review platforms and on-device moderation tools need accurate sentiment scoring without paying for continuous GPU servers. Full fine-tuning of a 67M-parameter Transformer is slow to iterate on, and a raw 268 MB PyTorch FP32 model exceeds typical edge memory and CPU latency limits. I aimed to keep accuracy high while cutting both model size and CPU response time.",
      primaryMetric: "Macro F1-Score alongside deployment footprint (MB) and single-thread CPU latency (ms)",
      metricRationale:
        "Macro F1 tracks balanced performance across positive and negative reviews, while model size (MB) and single-thread CPU latency (ms) show whether the classifier fits edge hardware.",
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
        "Removed 295 duplicate reviews and 123 exact train-test overlaps before sampling the 5,000 / 1,000 / 1,000 split so test scores stayed leak-free.",
        "Error checks showed 89.3% of reviews were cut off at 128 tokens. Raising the cap to 256 tokens cut truncation in half and added +4.0 pp to test F1.",
      ],
    },
    pipeline: {
      overview:
        "Edge NLP workflow from LoRA fine-tuning and error analysis to ONNX INT8 compression.",
      stages: [
        {
          stage: "1. LoRA fine-tuning",
          method: "Tuned 1.09% of DistilBERT params (3.0 MB adapter)",
          rationale:
            "Trains only 739,586 parameters (1.09% of 67.69M total), producing a 3.0 MB adapter in roughly 76 to 87 seconds on a Tesla T4 GPU.",
        },
        {
          stage: "2. Error-driven tuning",
          method: "Doubled token limit (128 to 256) to fix cut-offs",
          rationale:
            "All five most-confident errors were 182 to 697 tokens long with sentiment reversals past token 128. Expanding LoRA targets (B_allattn) gave +0.0001 F1, while raising max_length to 256 (C_len256) lifted validation F1 by +4.61 pp.",
        },
        {
          stage: "3. Merge and ONNX export",
          method: "Merged weights to FP32 with 100% PyTorch parity",
          rationale:
            "Checked numerical parity before quantization: max logit diff after merge was 1.9e-6, and ONNX FP32 matched PyTorch on 100% of test predictions (max logit diff 2.5e-6).",
        },
        {
          stage: "4. INT8 quantization",
          method: "Compressed 3.98x to 67.4 MB and sped CPU 31.7%",
          rationale:
            "Compresses linear layer weights from 32-bit float to 8-bit integer without a calibration dataset, shrinking the artifact 3.98x.",
        },
      ],
    },
    baseline: {
      setup:
        "A_baseline: DistilBERT + LoRA on q_lin and v_lin (r=8, alpha=16, lr=2e-4, batch=16, 3 epochs, max_length=128).",
      findings:
        "The 128-token baseline cut off 89.3% of reviews (0.8419 test F1) and weighed 268 MB. Raising the limit to 256 tokens lifted test F1 to 0.8819, and ONNX INT8 shrank the file 3.98x to 67.4 MB.",
      keyNumbers: [
        { label: "Trainable params", value: "1.09%" },
        { label: "Val Macro F1", value: "0.8469" },
        { label: "Test Macro F1", value: "0.8419" },
        { label: "Truncated reviews", value: "89.3%" },
      ],
    },
    experiments: {
      summary:
        "Three fine-tuning runs followed by single-thread CPU benchmarks across PyTorch, ONNX FP32, and ONNX INT8.",
      columns: [
        { key: "variant", label: "Experiment / Runtime", align: "left" },
        { key: "detail", label: "Main change", align: "left" },
        { key: "f1", label: "Macro F1", align: "right" },
        { key: "size", label: "Artifact size", align: "right" },
        { key: "latency", label: "CPU latency", align: "right" },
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
          variant: "Expanded LoRA (all attention, 128 tokens)",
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
          variant: "PyTorch merged FP32 (CPU)",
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
          variant: "ONNX INT8 quantized (CPU)",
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
        { label: "Expanded LoRA (all attn)", value: 0.847 },
        { label: "Tuned LoRA (256 tokens, val)", value: 0.893, highlight: true },
        { label: "Tuned LoRA (256 tokens, test)", value: 0.8819, highlight: true },
      ],
      secondaryChart: {
        title: "Deployment artifact size (MB) before and after INT8 quantization",
        subtitle: "Dynamic INT8 quantization shrinks the merged DistilBERT checkpoint 3.98x.",
        unit: " MB",
        maxValue: 300,
        points: [
          { label: "PyTorch merged FP32", value: 267.8 },
          { label: "ONNX FP32", value: 268.0 },
          { label: "ONNX INT8", value: 67.4, highlight: true },
        ],
      },
      errorCases: [
        {
          caseLabel: "High-confidence FP (0.996 conf, 182 tokens)",
          observation: "Opened praising Victor Jory as an actor before criticizing the film.",
          rootCause: "max_length=128 cut off the negative conclusion, so the model read only the opening praise.",
        },
        {
          caseLabel: "High-confidence FP (0.986 conf, 359 tokens)",
          observation: "Reviewer described excitement before watching; disappointment appeared after token 128.",
          rootCause: "Sentiment reversal occurred past the truncation boundary.",
        },
        {
          caseLabel: "High-confidence FN (0.994 conf, 662 tokens)",
          observation: "Positive review began with skeptical retrospective framing.",
          rootCause: "Long-form reviews need more than 128 tokens of context.",
        },
      ],
    },
    finalResult: {
      selectedConfig:
        "C_len256 merged DistilBERT exported to ONNX opset 14 and dynamically quantized to INT8",
      summary:
        "Fixing input truncation mattered far more than adding LoRA parameters, and INT8 quantization made the CPU runtime 3.98x smaller and 31.7% faster with 97% prediction agreement.",
      keyNumbers: [
        { label: "Model size (INT8)", value: "67.4 MB", delta: "3.98x smaller than 268 MB" },
        { label: "CPU latency (1 thread)", value: "208.6 ms", delta: "-31.7% vs PyTorch 305.4 ms" },
        { label: "Full test Macro F1", value: "0.8819", delta: "+4.00 pp vs baseline" },
        { label: "INT8 prediction parity", value: "97.0%", delta: "3/100 flipped on N=100" },
      ],
    },
    conclusion: {
      businessImpact:
        "Shrinking the model from 268 MB to 67.4 MB and cutting CPU latency by 31.7% lets teams score reviews on regular CPU servers or on-device apps without GPUs. Doubling the token limit also stops the model from misreading long complaints that start politely and turn negative near the end.",
      tradeOffs: [
        "INT8 quantization flipped 3 out of 100 predictions compared with FP32 (97% agreement), in exchange for a 3.98x smaller model and 31.7% faster CPU inference.",
      ],
      limitations: [
        "Latency was measured on one CPU thread across 100 reviews and should be verified on the target server or edge device before rollout.",
      ],
      nextSteps: [
        "Benchmark ONNX INT8 across all 1,000 test examples and measure RAM and power draw on target edge devices.",
      ],
    },
  },
  {
    slug: "rag-evaluation-ragas",
    index: "04",
    title: "RAG Documentation Assistant Evaluated with RAGAS",
    shortTitle: "RAG Eval",
    domain: "Generative AI and LLM evaluation",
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
      "Built a LangChain RAG assistant over 16 Hugging Face Transformers doc pages and tested it on 30 questions with RAGAS. Expanding retrieval from top-k 3 to 6 and enforcing strict context grounding raised Faithfulness from 0.689 to 0.975, so the assistant stops guessing when the docs lack an answer.",
    businessSummary:
      "Built a RAG documentation assistant over 16 Hugging Face Transformers pages and evaluated it on a 30-question RAGAS benchmark. One-variable experiments showed that pairing top-k 6 retrieval with strict context grounding lifted Faithfulness from 0.689 to 0.975 and Context Recall from 0.440 to 0.580, while measuring the exact refusal rate and LLM-judge variance.",
    headlineMetric: {
      value: "0.975",
      label: "Grounded answer accuracy",
      context:
        "Up from 0.689, so the bot stops inventing fake API code and refuses cleanly when docs lack an answer",
    },
    switcherChart: {
      title: "RAGAS evaluation: baseline vs. top-k 6 + grounded prompt",
      subtitle: "Wider retrieval and strict grounding raised Faithfulness to 0.975 and Context Recall to 0.580.",
      unit: "",
      maxValue: 1.0,
      baselineLabel: "Baseline (top-k 3, basic)",
      finalLabel: "Final (top-k 6 + grounded)",
      bars: [
        { metric: "Faithfulness", baseline: 0.689, final: 0.975 },
        { metric: "Context Recall", baseline: 0.44, final: 0.58 },
        { metric: "Answer Relevancy", baseline: 0.783, final: 0.666 },
        { metric: "Overall mean", baseline: 0.637, final: 0.74 },
      ],
    },
    animation: {
      mp4: "/animations/rag-pipeline.mp4",
      poster: "/animations/rag-pipeline-poster.png",
      title: "RAG retrieval tuning, grounding gate, and RAGAS judge evaluation",
      caption:
        "Shows vector retrieval expanding from top-k 3 to 6, generation locked to retrieved context (or a clean refusal), and scoring across Faithfulness, Context Recall, and Relevancy.",
      durationSec: 12,
    },
    problem: {
      businessContext:
        "Documentation bots often look fluent in quick manual checks while inventing API arguments or missing half the answer on multi-step questions. When developers copy those replies straight into code, a wrong answer costs more time than an honest refusal. Before editing prompts or indexes, teams need an evaluation setup that separates retrieval errors from LLM hallucinations.",
      primaryMetric: "RAGAS Faithfulness, Context Recall, and Answer Relevancy",
      metricRationale:
        "Measuring all three metrics together points to the cause: low Context Recall shows retrieval gaps, low Faithfulness shows hallucination beyond retrieved chunks, and Answer Relevancy catches off-topic replies or overly strict refusals.",
      supportingMetrics: [
        "Refusal rate (%) when strict grounding is enabled",
        "Simple (single-hop) vs. complex (multi-hop) metric breakdown",
        "LLM-judge repeat-run drift (mean and max per-question variance)",
      ],
    },
    dataset: {
      source: "16 official Hugging Face Transformers English documentation pages (raw GitHub Markdown)",
      summary:
        "Covered quicktour, pipelines, chat templates, Trainer, tokenizers, generation strategies, PEFT, debugging, quantization, and sequence tasks. Built a 30-question synthetic benchmark via RAGAS Knowledge Graph (90 nodes, 3 developer personas) and reviewed every item by hand.",
      stats: [
        { label: "Source pages", value: "16 docs" },
        { label: "Cleaned chunks", value: "500" },
        { label: "Synthetic test set", value: "30 Q&A" },
        { label: "Simple / Complex", value: "10 / 20" },
      ],
      qualitySteps: [
        "Stripped 11% web markup noise (license blocks and site tags) from 16 Hugging Face doc pages before indexing 500 text chunks.",
        "Reviewed all 30 synthetic RAGAS questions (10 simple, 20 multi-hop) by hand and kept the difficult ones so scores reflected real usage.",
      ],
    },
    pipeline: {
      overview:
        "One-variable-at-a-time RAG experiments plus an LLM-judge repeatability check.",
      stages: [
        {
          stage: "1. Baseline audit",
          method: "top-k 3 + basic prompt exposed retrieval gaps",
          rationale:
            "Showed retrieval as the main bottleneck: 23 of 30 queries scored Context Recall < 0.70, and multi-hop queries dropped from 0.67 to 0.33 Context Recall.",
        },
        {
          stage: "2. Wider retrieval",
          method: "Expanded top-k from 3 to 6 chunks per query",
          rationale:
            "Tested whether giving the generator more retrieved passages improves coverage and factual grounding without forcing refusals.",
        },
        {
          stage: "3. Strict grounding",
          method: "Locked answers to context or safe refusal",
          rationale:
            "Isolated how much prompt grounding cuts hallucination and measured the resulting refusal rate.",
        },
        {
          stage: "4. Combined + judge audit",
          method: "Combined top-k 6 + grounding and checked judge drift",
          rationale:
            "Tested both changes together and checked whether the gains exceeded automated judge noise.",
        },
      ],
    },
    baseline: {
      setup:
        "Baseline RAG (chunk 500/50, top-k 3, basic prompt) evaluated across all 30 RAGAS questions.",
      findings:
        "The top-k 3 baseline sounded relevant (0.783) but often answered outside the docs (0.689 Faithfulness, 0.440 Recall). Expanding retrieval to top-k 6 with strict grounding lifted Faithfulness to 0.975 and Context Recall to 0.580.",
      keyNumbers: [
        { label: "Faithfulness", value: "0.689" },
        { label: "Context Recall", value: "0.440" },
        { label: "Answer Relevancy", value: "0.783" },
        { label: "Queries with Recall < 0.70", value: "23 / 30" },
      ],
    },
    experiments: {
      summary:
        "One-variable experiments with refusal tracking and judge repeatability checks.",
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
          exp: "Wider retrieval (top-k 6, basic prompt)",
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
          exp: "Combined (top-k 6 + grounded prompt)",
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
        { label: "Wider retrieval (top-k 6)", value: 0.82 },
        { label: "Grounded prompt", value: 0.906 },
        { label: "Combined (top-k 6 + grounding)", value: 0.975, highlight: true },
      ],
      secondaryChart: {
        title: "Baseline performance drop: simple vs. complex multi-hop queries",
        subtitle: "Multi-hop queries dropped most sharply on Context Recall (0.67 to 0.33).",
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
          caseLabel: "Q18 (multi-hop NER + batch lists)",
          observation: "Retrieved Pipeline and NER overview chunks, missing list-batching options.",
          rootCause: "Fixed 500-char chunking split related subsections across separate vectors.",
        },
        {
          caseLabel: "Q4 (HF Hub + text-gen Pipeline)",
          observation: "Retriever pulled model-sharing passages instead of text-generation pipeline usage.",
          rootCause: "Dense similarity over-weighted Hub keywords in the query.",
        },
        {
          caseLabel: "LLM-judge noise check (Run 1 vs. Run 2 on E0)",
          observation: "Mean drift stayed under 0.025 (Faithfulness 0.005, Relevancy 0.006, Recall 0.024).",
          rootCause: "Single-question Context Recall varied by up to 0.286 between runs, so small score deltas still need manual checks.",
        },
      ],
    },
    finalResult: {
      selectedConfig: "E3: top-k=6 similarity retrieval + strict grounded system prompt",
      summary:
        "E3 reached the highest average RAGAS score (0.740, +0.103 vs. baseline) and highest Faithfulness (0.975 overall, 0.989 when answering). Across 30 questions, 19 improved (> +0.05), 7 stayed stable, and 4 declined.",
      keyNumbers: [
        { label: "Faithfulness (all / answered)", value: "0.975 / 0.989", delta: "+0.285 vs baseline" },
        { label: "Context Recall (all / answered)", value: "0.580 / 0.705", delta: "+0.141 vs baseline" },
        { label: "Overall RAGAS mean", value: "0.740", delta: "+0.103 vs baseline" },
        { label: "Improved questions", value: "19 / 30", delta: "4 declined, 7 stable" },
      ],
    },
    conclusion: {
      businessImpact:
        "Raising Faithfulness from 0.689 to 0.975 lowers the risk of engineers copying invented flags or broken code snippets. Product owners also get a clear launch rule: answer when the docs cover the question, and refuse when they do not.",
      tradeOffs: [
        "Strict grounding caused the assistant to decline 9 of 30 questions (30%) when retrieved passages were incomplete. Teams that prefer partial answers can use top-k 6 without the refusal rule (0.820 Faithfulness, 0% refusals).",
      ],
      limitations: [
        "Automated LLM judges drifted by up to 0.024 on average across repeat runs (and more on single items), so production rollouts should pair RAGAS scores with periodic human spot checks.",
      ],
      nextSteps: [
        "Switch to heading-aware Markdown chunking and hybrid retrieval with reranking to lift Context Recall on multi-hop questions.",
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
      "Produced 20+ educational videos and carousel posts on obesity and healthcare, covering research, scripts, visuals, and 3D explainers.",
      "Built an AI-assisted workflow with AI agents and Three.js to speed up recurring video and carousel production.",
    ],
  },
  {
    period: "Jul 2025 to Aug 2025",
    role: "IT & Full Stack Developer Intern",
    organization: "Rumah Sakit Panti Wilasa Dr. Cipto",
    locationOrContext: "Semarang, Indonesia",
    highlights: [
      "Standardized and validated 40+ clinical data fields and built a hospital KPI dashboard for real-time reporting.",
      "Built the Medical Check-Up (MCU) web app for 20+ clinical staff, replacing paper forms with digital records backed by 20+ REST API endpoints.",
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
      "Wrote and presented the paper Performance Evaluation of LightGCN for Amazon Product Recommendation. The LightGCN model raised Recall@20 by 116% and NDCG@20 by 101% over Item-Based Collaborative Filtering.",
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
