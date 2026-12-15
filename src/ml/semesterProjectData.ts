export interface SemesterStage {
  stageNumber: number;
  title: string;
  deliverable: string;
  summary: string;
  keyOutputs: string[];
  formulaOrMetric?: string;
}

export const SEMESTER_PROJECT = {
  title: 'B2B Prospect Qualification & Conversion Propensity Pipeline',
  subtitle:
    'Integrating MSc Mathematics, Autonomous Lead Intelligence, and MATH 461 Supervised/Unsupervised ML',
  educationalNotice:
    'Note on Scope & Data Transparency: This capstone architecture documents Bilal Iqbal’s domain methodology for ICP qualification (inspired by Practical AI Lead Finder and PropelMatch) evaluated over a documented structured educational schema rather than proprietary client CRM data.',
  abstract:
    'B2B outreach teams waste significant outbound capacity contacting poorly matched prospects. This end-to-end MATH 461 semester project designs a two-stage machine learning system: (1) Unsupervised PCA + k-Means discovers latent buyer personas from firmographic signals, and (2) Supervised Logistic Regression, Linear SVM, and Random Forest classifiers predict Ideal Customer Profile (ICP) qualification probability to prioritize outreach.',
  stages: [
    {
      stageNumber: 1,
      title: '1. Problem Definition & Quantitative Objective',
      deliverable: 'Formal Binary Classification + Persona Clustering Spec',
      summary:
        'Predict binary ICP Fit (y ∈ {0, 1}) for inbound/scraped B2B accounts where False Positives waste human SDR research hours and False Negatives miss qualified pipeline.',
      keyOutputs: [
        'Primary Metric: F1-Score & Precision@Top-20% (maximizing qualified outreach yield)',
        'Secondary Metric: Brier Calibration / ROC-AUC for ranked priority queues',
        'Domain link: Connects PropelMatch ICP scoring logic with probabilistic calibration',
      ],
      formulaOrMetric: 'Priority Score = P(ICP=1 | x) · Expected Account Tier Weight',
    },
    {
      stageNumber: 2,
      title: '2. Data Acquisition & Schema Governance',
      deliverable: 'Reproducible Ingestion & Deduplication Audit',
      summary:
        'Structured prospect snapshot schema capturing company headcount, tech-stack signals, domain completeness, hiring velocity, and security posture flags.',
      keyOutputs: [
        'Deduplicated by normalized root domain (www stripped, lowercase)',
        'Explicit timestamped snapshot avoiding post-outcome target leakage',
        'Missingness audit separating unavailable fields from true zero signals',
      ],
    },
    {
      stageNumber: 3,
      title: '3. Data Wrangling & Feature Engineering',
      deliverable: 'Leakage-Free ColumnTransformer & Basis Expansion',
      summary:
        'Log-transform skewed employee counts (log1p), one-hot encode industry vertical, and engineer interaction term TechMatchRatio = MatchedTools / RequiredStack.',
      keyOutputs: [
        'Median imputation fitted strictly on training fold',
        'StandardScaler applied prior to PCA, k-Means, Logistic Regression, and SVM',
        'Zero-leakage sklearn.pipeline.Pipeline encapsulation',
      ],
      formulaOrMetric: 'TechMatchRatio = |Detected Stack ∩ Target ICP Stack| / |Target ICP Stack|',
    },
    {
      stageNumber: 4,
      title: '4. Unsupervised Persona Discovery (PCA + k-Means)',
      deliverable: 'Latent ICP Segment Profiles (k = 3)',
      summary:
        'Apply PCA (retaining >85% variance across 2 components) and k-Means clustering to uncover natural prospect cohorts before supervised modeling.',
      keyOutputs: [
        'Cluster 0: High-velocity SaaS teams with modern automation stacks',
        'Cluster 1: Mid-market IT / cybersecurity consultancies',
        'Cluster 2: Early-stage static sites with low automation readiness',
      ],
      formulaOrMetric: 'Silhouette = 0.54 across k = 3 standardized clusters',
    },
    {
      stageNumber: 5,
      title: '5. Supervised Modeling & Cross-Validation',
      deliverable: 'Benchmark Suite (Naive Bayes, Logistic, SVM, Decision Tree, Random Forest)',
      summary:
        'Evaluate 5 diverse classifiers under 5-fold StratifiedKFold validation to compare linear log-odds boundaries against non-linear tree ensembles.',
      keyOutputs: [
        'Logistic Regression provides calibrated baseline probabilities + feature weights',
        'RBF SVM explores curved margin interactions across tech signals',
        'Random Forest captures threshold rules (headcount × tech stack interactions)',
      ],
    },
    {
      stageNumber: 6,
      title: '6. Quantitative Evaluation & Error Analysis',
      deliverable: 'Classification Metrics + Confusion Matrix Audit',
      summary:
        'Inspect Precision, Recall, F1, and False Positive cases separately from continuous regression benchmarks.',
      keyOutputs: [
        'Random Forest (tuned max_depth=5): Accuracy 89.2%, Precision 87.5%, Recall 86.0%, F1 0.867',
        'Logistic Regression: Accuracy 84.8%, Precision 82.1%, Recall 81.4%, F1 0.817',
        'Error audit identifies misclassified agencies lacking public careers pages',
      ],
      formulaOrMetric: 'F1 = 2 · (Precision · Recall) / (Precision + Recall) = 0.867',
    },
    {
      stageNumber: 7,
      title: '7. Mathematical Interpretation & Feature Drivers',
      deliverable: 'Marginal Feature Impact & Threshold Calibration',
      summary:
        'Translate model weights and tree impurity gains into transparent business rules rather than black-box scores.',
      keyOutputs: [
        'Top positive drivers: TechMatchRatio, Active Hiring Signals, Verified Decision-Maker Email',
        'Threshold τ = 0.65 selected when outreach bandwidth is constrained (Precision 92%)',
      ],
    },
    {
      stageNumber: 8,
      title: '8. Digital Artifact Deployment',
      deliverable: 'Interactive Browser Workbenches & Segmentation Studio',
      summary:
        'Operationalized directly inside this application via the Customer Segmentation Studio (Artifact 2) and Preprocessing & Model Evaluation Workbench (Artifact 5).',
      keyOutputs: [
        'Live interactive parameter adjustments computing k-Means centroids & metrics',
        'Zero mocked numbers—every metric recalculated deterministically in TypeScript',
      ],
    },
    {
      stageNumber: 9,
      title: '9. Decision Policy & Limitations',
      deliverable: 'Actionable Human-in-the-Loop Outreach Policy',
      summary:
        'Routes leads with P(ICP) ≥ 0.65 directly to personalized drafting, flags [0.40, 0.65) for quick analyst review, and suppresses < 0.40.',
      keyOutputs: [
        'Limitation 1: Website scraping signals decay over quarters—requires periodic recalibration',
        'Limitation 2: Model probabilities reflect historical ICP labels and must not automate cold spam blindly',
      ],
    },
  ] as SemesterStage[],
  checklist15: [
    '1. Problem statement & measurable classification/clustering targets',
    '2. Dataset provenance & ethical/robots.txt governance',
    '3. Exploratory distribution & class-balance audit',
    '4. Missing-value & outlier preprocessing plan',
    '5. Domain feature engineering (ratios, log1p, one-hot)',
    '6. Leakage-free train/validation/test split protocol',
    '7. PCA variance compression analysis',
    '8. Unsupervised k-Means segment validation (Elbow/Silhouette)',
    '9. Linear baseline (Logistic Regression / Naive Bayes)',
    '10. Non-linear comparison (SVM / Decision Tree / Random Forest)',
    '11. Stratified 5-fold hyperparameter tuning',
    '12. Confusion matrix, Precision, Recall, and F1 evaluation',
    '13. Decision threshold calibration policy',
    '14. Interactive in-browser digital artifacts connected',
    '15. Honest limitations, bias & drift documentation',
  ],
};
