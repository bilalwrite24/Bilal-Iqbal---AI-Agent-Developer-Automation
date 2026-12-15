export type SyllabusUnit =
  | 'Foundations'
  | 'Supervised Learning'
  | 'Unsupervised Learning'
  | 'Integrated Application';

export interface TopicQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SyllabusTopic {
  id: string;
  number: number;
  title: string;
  unit: SyllabusUnit;
  shortDesc: string;
  // 19 Pedagogical Elements:
  what: string;
  why: string;
  how: string;
  where: string;
  when: string;
  formulaLatex: string; // clean readable mathematical formulation
  variables: Array<{ symbol: string; meaning: string }>;
  workedExample: {
    title: string;
    given: string;
    steps: string[];
    result: string;
  };
  algorithmWalkthrough: string[];
  experimentId: string;
  experimentTitle: string;
  pythonCode: string;
  sklearnCode: string;
  evaluationMetrics: string[];
  resultInterpretation: string;
  limitations: string[];
  assessmentQuestions: TopicQuestion[];
}

export const SYLLABUS_TOPICS: SyllabusTopic[] = [
  // =========================================================================
  // PART A — FOUNDATIONS (1–8)
  // =========================================================================
  {
    id: 'intro-to-ml',
    number: 1,
    title: 'Introduction to Machine Learning',
    unit: 'Foundations',
    shortDesc: 'Empirical risk minimization, supervised vs unsupervised paradigms, and inductive bias.',
    what: 'Machine Learning (ML) constructs parameterized functions f_θ : X → Y that generalize patterns from finite training data D = {(x_i, y_i)} to unseen samples without hard-coded rule trees.',
    why: 'Explicit software heuristics fail when decision boundaries depend on high-dimensional correlations, noisy observations, or non-linear interactions.',
    how: 'Define a hypothesis space H, choose a loss function L(y, f_θ(x)), and minimize empirical risk R_emp(θ) = (1/n) Σ L(y_i, f_θ(x_i)) plus regularization.',
    where: 'Email spam filtering, B2B lead scoring, credit risk assessment, medical triage, and recommendation engines.',
    when: 'Use ML when patterns exist in measurable historical data, rules are too complex to hand-code, and ground-truth labels or structure exist.',
    formulaLatex: 'θ* = argmin_θ [ (1/n) Σ_{i=1..n} L(y_i, f_θ(x_i)) + λ Ω(θ) ]',
    variables: [
      { symbol: 'θ', meaning: 'Learnable model parameters (weights and biases)' },
      { symbol: 'L(y, ŷ)', meaning: 'Loss function measuring prediction discrepancy' },
      { symbol: 'λ Ω(θ)', meaning: 'Regularization penalty controlling hypothesis complexity' },
      { symbol: 'n', meaning: 'Number of training examples in dataset D' },
    ],
    workedExample: {
      title: 'Empirical Risk on a 3-Sample Linear Hypothesis',
      given: 'Samples (x, y): (1, 2.2), (2, 4.1), (3, 5.8). Candidate f(x) = 2x.',
      steps: [
        'Compute predictions: f(1)=2.0, f(2)=4.0, f(3)=6.0.',
        'Compute squared errors: (2.2-2.0)² = 0.04, (4.1-4.0)² = 0.01, (5.8-6.0)² = 0.04.',
        'Average across n = 3 samples: MSE = (0.04 + 0.01 + 0.04) / 3.',
      ],
      result: 'Empirical MSE = 0.030 (RMSE ≈ 0.173).',
    },
    algorithmWalkthrough: [
      'Formulate task type: Supervised (Regression / Classification) or Unsupervised (Clustering / Dimensionality Reduction).',
      'Collect representative labeled or unlabeled observations D.',
      'Partition D into disjoint training, validation, and held-out test splits.',
      'Fit candidate model f_θ on training split by minimizing loss L.',
      'Evaluate generalization error strictly on the held-out test split.',
    ],
    experimentId: 'foundations-paradigm',
    experimentTitle: 'Interactive Bias–Variance & Polynomial Complexity Explorer',
    pythonCode: `import numpy as np

# Empirical MSE calculation from scratch
y_true = np.array([2.2, 4.1, 5.8])
x = np.array([1.0, 2.0, 3.0])
y_pred = 2.0 * x
mse = np.mean((y_true - y_pred) ** 2)
print(f"Empirical MSE: {mse:.4f}")`,
    sklearnCode: `from sklearn.model_selection import train_test_split
from sklearn.linear_model import Ridge
from sklearn.metrics import mean_squared_error

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
model = Ridge(alpha=1.0).fit(X_train, y_train)
print("Test MSE:", mean_squared_error(y_test, model.predict(X_test)))`,
    evaluationMetrics: ['Generalization Gap (Train vs Test Loss)', 'MSE / RMSE', 'Accuracy / F1'],
    resultInterpretation:
      'Low training loss paired with high test loss signals overfitting (excess variance); high loss on both signals underfitting (excess bias).',
    limitations: [
      'Cannot extrapolate reliably beyond the support of the training distribution.',
      'Garbage-in, garbage-out: biased or mislabeled historical records propagate directly into predictions.',
    ],
    assessmentQuestions: [
      {
        question: 'Which paradigm applies when historical examples carry continuous numeric targets y ∈ ℝ?',
        options: ['Unsupervised clustering', 'Supervised regression', 'Manifold embedding', 'Dimensionality reduction'],
        correctIndex: 1,
        explanation: 'Continuous numeric targets y ∈ ℝ define supervised regression.',
      },
      {
        question: 'Adding a complexity penalty λ Ω(θ) primarily guards against which failure mode?',
        options: ['Overfitting to training noise', 'Missing feature column names', 'Infinite dataset size', 'Slow test-split parsing'],
        correctIndex: 0,
        explanation: 'Regularization constrains parameter norms to reduce variance and prevent overfitting.',
      },
    ],
  },
  {
    id: 'math-foundations',
    number: 2,
    title: 'Mathematical Foundations (Linear Algebra, Calculus & Probability)',
    unit: 'Foundations',
    shortDesc: 'Vectors, matrix norms, gradients, eigenvalues, and Bayes theorem powering ML.',
    what: 'The rigorous mathematical language of ML: inner products and eigendecomposition (Linear Algebra), directional gradients and Hessians (Multivariable Calculus), and conditional probability distributions (Probability Theory).',
    why: 'Every optimization step, projection, and probabilistic classifier reduces directly to matrix multiplications, gradient descent updates, and Bayes rule.',
    how: 'Represent datasets as matrices X ∈ ℝ^{n×d}, differentiate scalar loss functions L(w) with respect to weight vector w via ∇_w L, and update parameters opposite the gradient.',
    where: 'Underpins OLS closed-form normal equations, PCA covariance diagonalization, Naive Bayes posteriors, and SVM dual norms.',
    when: 'Essential whenever tuning learning rates, diagnosing ill-conditioned covariance matrices, or interpreting regularization penalties.',
    formulaLatex: 'w_{t+1} = w_t - η ∇_w L(w_t)   |   P(A|B) = [P(B|A) P(A)] / P(B)',
    variables: [
      { symbol: 'η', meaning: 'Learning rate step size (> 0)' },
      { symbol: '∇_w L', meaning: 'Gradient vector of partial derivatives [∂L/∂w_1, ..., ∂L/∂w_d]^T' },
      { symbol: '||w||_2', meaning: 'Euclidean L2 norm √(Σ w_j²)' },
      { symbol: 'P(A|B)', meaning: 'Posterior probability of event A given observed evidence B' },
    ],
    workedExample: {
      title: 'One Gradient Descent Step on f(w) = (w - 3)²',
      given: 'Start at w_0 = 0.5, learning rate η = 0.25.',
      steps: [
        'Derivative f\'(w) = 2(w - 3).',
        'At w_0 = 0.5: f\'(0.5) = 2(0.5 - 3) = -5.0.',
        'Update: w_1 = 0.5 - 0.25 × (-5.0) = 0.5 + 1.25.',
      ],
      result: 'w_1 = 1.75 (closer to optimal w* = 3.0; loss dropped from 6.25 to 1.5625).',
    },
    algorithmWalkthrough: [
      'Encode observations as n × d design matrix X and target vector y.',
      'Verify matrix conditioning and feature scaling before inversion or gradient steps.',
      'Compute loss gradient ∇_w L analytically or via automatic differentiation.',
      'Step parameters w ← w - η ∇_w L until ||∇_w L||_2 < ε.',
    ],
    experimentId: 'math-gradient-step',
    experimentTitle: 'Interactive Learning Rate & Convex Gradient Step Lab',
    pythonCode: `import numpy as np

w = 0.5
eta = 0.25
for step in range(5):
    grad = 2 * (w - 3.0)
    w = w - eta * grad
    print(f"Step {step+1}: w={w:.4f}, loss={(w-3.0)**2:.4f}")`,
    sklearnCode: `import numpy as np
from numpy.linalg import eig

# Covariance eigendecomposition
cov = np.cov(X_centered, rowvar=False)
eigenvalues, eigenvectors = eig(cov)
print("Top eigenvalues:", np.sort(eigenvalues)[::-1])`,
    evaluationMetrics: ['Gradient Norm ||∇L||', 'Condition Number κ(X^T X)', 'Loss Convergence Rate'],
    resultInterpretation:
      'If η is too large, updates overshoot the minimum and oscillate or diverge; if η is too small, convergence stalls.',
    limitations: [
      'First-order gradients alone can get trapped in saddle points on non-convex surfaces.',
      'Normal equation (X^T X)^{-1} fails or explodes when columns are collinear (det ≈ 0).',
    ],
    assessmentQuestions: [
      {
        question: 'If w = 1 and L(w) = (w - 4)², what is one gradient descent update with η = 0.1?',
        options: ['1.6', '0.4', '2.2', '3.0'],
        correctIndex: 0,
        explanation: 'dL/dw = 2(1 - 4) = -6. Thus w_new = 1 - 0.1(-6) = 1.6.',
      },
      {
        question: 'Which matrix factorization guarantees orthogonal principal axes for symmetric covariance matrices?',
        options: ['Random hashing', 'Spectral eigendecomposition', 'Min-max normalization', 'One-hot encoding'],
        correctIndex: 1,
        explanation: 'Real symmetric matrices like covariance matrices have real eigenvalues and orthogonal eigenvectors.',
      },
    ],
  },
  {
    id: 'data-representation',
    number: 3,
    title: 'Data Representation & Feature Matrices',
    unit: 'Foundations',
    shortDesc: 'Samples-by-features tensors, categorical encodings, and vector spaces.',
    what: 'Mapping heterogeneous real-world objects (documents, leads, houses, images) into structured numeric matrices X ∈ ℝ^{n×d} where rows are observations and columns are measurable features.',
    why: 'Algorithms operate on inner products and distances in ℝ^d; raw text, dates, or categories must be faithfully encoded without introducing false ordinality.',
    how: 'Use numeric arrays for continuous measures, one-hot binary indicators for nominal categories, and Bag-of-Words / TF-IDF counts for text tokens.',
    where: 'Tabular CRM records, pixel grids for vision, tokenized email spam corpora, and sensor time windows.',
    when: 'Performed immediately after raw ingestion before feeding any Scikit-learn estimator.',
    formulaLatex: 'X ∈ ℝ^{n×d},  x^{(i)} = [x_1^{(i)}, x_2^{(i)}, ..., x_d^{(i)}]^T',
    variables: [
      { symbol: 'n', meaning: 'Number of rows (observations / instances)' },
      { symbol: 'd', meaning: 'Number of columns (feature dimensionality)' },
      { symbol: 'x^{(i)}', meaning: 'd-dimensional feature vector for the i-th sample' },
      { symbol: 'y ∈ ℝ^n', meaning: 'Target vector aligned row-by-row with X' },
    ],
    workedExample: {
      title: 'One-Hot Encoding a Categorical Tier Column',
      given: 'Property location tiers: ["Urban", "Suburban", "Rural"].',
      steps: [
        'Assign binary indicator column per unique category.',
        '"Urban" → [1, 0, 0]; "Suburban" → [0, 1, 0]; "Rural" → [0, 0, 1].',
        'Observe pairwise Euclidean distance between any two distinct tiers is √2 (symmetric, no false ranking).',
      ],
      result: '3-column sparse indicator matrix avoiding false integer order.',
    },
    algorithmWalkthrough: [
      'Inspect schema types: continuous, ordinal, nominal categorical, text, or image.',
      'Separate target vector y strictly from feature matrix X to avoid target leakage.',
      'Apply One-Hot or CountVectorizer transforms to non-numeric columns.',
      'Verify resulting shape (n_samples, n_features) and absence of NaN/Inf.',
    ],
    experimentId: 'data-representation-scale',
    experimentTitle: 'Feature Geometry & Distance Matrix Impact Demo',
    pythonCode: `import numpy as np

# 3 samples x 2 numeric features + 1 hot-encoded tier
X = np.array([
    [1800, 3, 1, 0],  # Urban
    [1450, 2, 0, 1],  # Suburban
])
print("Feature matrix shape:", X.shape)`,
    sklearnCode: `from sklearn.preprocessing import OneHotEncoder
from sklearn.feature_extraction.text import CountVectorizer

enc = OneHotEncoder(sparse_output=False)
X_cat = enc.fit_transform([["Urban"], ["Suburban"], ["Rural"]])
vec = CountVectorizer()
X_text = vec.fit_transform(["free prize offer", "project review meeting"])`,
    evaluationMetrics: ['Matrix Rank', 'Sparsity Ratio', 'Feature Dimensionality d'],
    resultInterpretation:
      'High-dimensional sparse encodings (like 10,000-token Bag-of-Words) benefit from regularized linear models or Naive Bayes rather than unscaled kNN.',
    limitations: [
      'Curse of dimensionality: high-cardinality one-hot columns explode d and dilute Euclidean distances.',
      'Unseen categories at inference time must be handled safely (handle_unknown="ignore").',
    ],
    assessmentQuestions: [
      {
        question: 'Why is mapping ["Urban", "Suburban", "Rural"] to [1, 2, 3] problematic for Linear Regression?',
        options: [
          'It imposes an artificial equal-interval numeric ordering between categories',
          'Linear Regression cannot read integers',
          'It deletes rows from the matrix',
          'It doubles the sample count n',
        ],
        correctIndex: 0,
        explanation: 'Integer encoding forces the model to treat Rural - Suburban == Suburban - Urban linearly.',
      },
    ],
  },
  {
    id: 'scikit-learn-intro',
    number: 4,
    title: 'Scikit-Learn Estimator API & Pipelines',
    unit: 'Foundations',
    shortDesc: 'Consistent fit / predict / transform contract and leakage-free Pipelines.',
    what: 'Scikit-Learn standardizes ML engineering around three interfaces: Estimators (.fit), Predictors (.predict/.score), and Transformers (.transform), composable via Pipeline.',
    why: 'Uniform interfaces allow swapping kNN, Logistic Regression, or Random Forests with one line while preventing preprocessing leakage during cross-validation.',
    how: 'Chain StandardScaler and Classifier inside Pipeline([...]) so fold statistics (mean/std) are computed exclusively on each training fold.',
    where: 'Production tabular ML services, automated hyperparameter grid search, and reproducible research baselines.',
    when: 'Default software architecture for tabular supervised and unsupervised workflows in Python.',
    formulaLatex: 'Pipeline(T_1 → T_2 → Estimator):  ŷ = M( T_2( T_1(x) ) )',
    variables: [
      { symbol: 'T_k.fit_transform', meaning: 'Learns parameters on X_train and transforms it' },
      { symbol: 'T_k.transform', meaning: 'Applies stored training parameters to X_test without refitting' },
      { symbol: 'M.predict', meaning: 'Generates target predictions using fitted model M' },
    ],
    workedExample: {
      title: 'Why Pipeline Prevents Test Leakage',
      given: 'Training feature mean = 50, Test outlier sample = 500.',
      steps: [
        'Incorrect: Fitting StandardScaler on full X shifts training mean upward using test outlier.',
        'Correct: Pipeline calls scaler.fit_transform(X_train) then scaler.transform(X_test).',
        'Test set distribution never contaminates training scale.',
      ],
      result: 'Unbiased cross-validation scores reflecting true deployment conditions.',
    },
    algorithmWalkthrough: [
      'Instantiate preprocessing transformers inside ColumnTransformer.',
      'Combine preprocessing and estimator inside sklearn.pipeline.Pipeline.',
      'Pass full Pipeline to cross_val_score or GridSearchCV.',
      'Inspect best_params_ and evaluate final pipeline on held-out test data.',
    ],
    experimentId: 'pipeline-leakage',
    experimentTitle: 'Leakage-Free Scaling & Train/Test Split Simulator',
    pythonCode: `# Conceptual Estimator lifecycle
class MeanBaseline:
    def fit(self, X, y):
        self.mean_ = sum(y) / len(y)
        return self
    def predict(self, X):
        return [self.mean_] * len(X)`,
    sklearnCode: `from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import cross_val_score

pipe = make_pipeline(StandardScaler(), LogisticRegression(C=1.0))
scores = cross_val_score(pipe, X, y, cv=5, scoring="f1")
print("5-Fold Mean F1:", scores.mean())`,
    evaluationMetrics: ['Cross-Validation Mean ± Std', 'Pipeline Execution Time'],
    resultInterpretation:
      'Consistent CV scores with low fold-to-fold variance indicate stable pipeline generalization.',
    limitations: [
      'In-memory NumPy/SciPy assumptions can bottleneck datasets exceeding RAM without out-of-core partial_fit.',
    ],
    assessmentQuestions: [
      {
        question: 'Which method must be called on X_test after a scaler has already been fitted on X_train?',
        options: ['fit_transform()', 'transform()', 'fit()', 'reset()'],
        correctIndex: 1,
        explanation: 'Calling fit() or fit_transform() on X_test leaks test distribution statistics.',
      },
    ],
  },
  {
    id: 'data-acquisition',
    number: 5,
    title: 'Data Acquisition & Web Scraping Workflows',
    unit: 'Foundations',
    shortDesc: 'API ingestion, HTML DOM extraction, rate limiting, and data provenance.',
    what: 'Systematic collection of structured and semi-structured datasets from open repositories, REST APIs, and public HTML pages while respecting robots.txt and rate limits.',
    why: 'Real-world AI systems (such as B2B lead research and market pricing tools) rarely begin with clean CSV files.',
    how: 'Fetch documents over HTTP with backoff retries, parse structured tags via CSS selectors or JSON schemas, deduplicate keys, and log collection timestamps.',
    where: 'Company enrichment pipelines, housing listing aggregators, academic benchmark curation, and news corpus indexing.',
    when: 'At Stage 1–2 of an end-to-end ML project before exploratory analysis and labeling.',
    formulaLatex: 'Valid Yield = (Parsed Clean Records) / (Total Crawled Endpoints)',
    variables: [
      { symbol: 'Schema', meaning: 'Explicit typed field contract (URL, timestamp, numeric fields)' },
      { symbol: 'Provenance', meaning: 'Source URL, license, and retrieval date metadata' },
    ],
    workedExample: {
      title: 'Structured Record Parsing & Deduplication',
      given: '120 raw company pages scraped; 14 return HTTP 404, 6 are duplicate domains.',
      steps: [
        'Filter out HTTP != 200 status responses: 120 - 14 = 106.',
        'Normalize domain strings (strip www.) and deduplicate: 106 - 6 = 100 unique clean records.',
      ],
      result: 'Net clean dataset yield = 100 / 120 = 83.3%.',
    },
    algorithmWalkthrough: [
      'Check site robots.txt, terms of service, and dataset license.',
      'Request endpoints with polite concurrency and User-Agent identification.',
      'Parse fields deterministically and coerce missing tags to explicit null.',
      'Deduplicate primary keys and save immutable raw snapshot before cleaning.',
    ],
    experimentId: 'data-acquisition-quality',
    experimentTitle: 'Ingestion Yield & Missingness Audit Visualizer',
    pythonCode: `import requests
from bs4 import BeautifulSoup

# Polite scraping pattern with timeout
resp = requests.get("https://example.org", timeout=10)
resp.raise_for_status()
soup = BeautifulSoup(resp.text, "html.parser")
titles = [h.get_text(strip=True) for h in soup.select("h2")]`,
    sklearnCode: `import pandas as pd

# Loading structured dataset & logging provenance
df = pd.read_csv("raw_leads.csv").drop_duplicates(subset=["domain"])
print(df.info())`,
    evaluationMetrics: ['Schema Completeness %', 'Duplicate Rate', 'HTTP Success Rate'],
    resultInterpretation:
      'High missingness concentrated in one target segment reveals sampling bias rather than random noise.',
    limitations: [
      'HTML DOM structures change frequently, requiring schema validation tests before downstream model training.',
    ],
    assessmentQuestions: [
      {
        question: 'Why should raw acquired snapshots be preserved separately from cleaned feature tables?',
        options: [
          'To ensure reproducibility and auditability if cleaning rules change',
          'To double disk usage intentionally',
          'Because Scikit-learn requires two files',
          'To bypass train/test splitting',
        ],
        correctIndex: 0,
        explanation: 'Immutable raw snapshots allow re-running cleaning pipelines without re-scraping.',
      },
    ],
  },
  {
    id: 'data-wrangling',
    number: 6,
    title: 'Data Wrangling & Preprocessing',
    unit: 'Foundations',
    shortDesc: 'Imputation, outlier handling, standardization (Z-score), and Min-Max scaling.',
    what: 'Transforming messy raw tables into numerically stable distributions via missing-value imputation, outlier clipping, and feature scaling.',
    why: 'Distance-based models (kNN, SVM, k-Means, PCA) become dominated by whichever feature happens to have larger numerical units (e.g., $500k salary vs 3 bedrooms).',
    how: 'Apply median/mode imputation for missing cells, then StandardScaler z = (x - μ)/σ or MinMaxScaler (x - min)/(max - min).',
    where: 'Mandatory preprocessing step prior to distance-based, margin-based, or gradient-descent estimators.',
    when: 'Whenever features differ in scale by >10× or contain null entries.',
    formulaLatex: 'z = (x - μ_train) / σ_train   |   x_norm = (x - x_min) / (x_max - x_min)',
    variables: [
      { symbol: 'μ_train', meaning: 'Sample mean computed exclusively on training split' },
      { symbol: 'σ_train', meaning: 'Sample standard deviation computed on training split' },
      { symbol: 'z', meaning: 'Zero-mean, unit-variance standardized feature value' },
    ],
    workedExample: {
      title: 'Standardizing House Area [1000, 1500, 2000] sq ft',
      given: 'Training values x = [1000, 1500, 2000].',
      steps: [
        'Mean μ = (1000 + 1500 + 2000) / 3 = 1500.',
        'Population std σ = √[((−500)² + 0² + 500²) / 3] ≈ 408.25.',
        'Transform x = 2000: z = (2000 - 1500) / 408.25 = +1.225.',
      ],
      result: 'Scaled vector ≈ [-1.225, 0.000, +1.225].',
    },
    algorithmWalkthrough: [
      'Audit missing values per column (MCAR vs systematic missingness).',
      'Fit SimpleImputer(strategy="median") on training split.',
      'Fit StandardScaler or RobustScaler on training split.',
      'Transform both training and test splits identically.',
    ],
    experimentId: 'scaling-comparison',
    experimentTitle: 'Interactive Z-Score Standardization vs Raw Scale Lab',
    pythonCode: `import numpy as np

x = np.array([1000.0, 1500.0, 2000.0])
z = (x - x.mean()) / x.std()
print("Standardized:", np.round(z, 3))`,
    sklearnCode: `from sklearn.impute import SimpleImputer
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

prep = make_pipeline(SimpleImputer(strategy="median"), StandardScaler())
X_train_clean = prep.fit_transform(X_train)
X_test_clean = prep.transform(X_test)`,
    evaluationMetrics: ['Post-Scaling Mean ≈ 0 & Std ≈ 1', 'Missing Value Count = 0'],
    resultInterpretation:
      'After standardization, equal numeric differences represent equal standard-deviation shifts across every feature.',
    limitations: [
      'Mean/Std scaling remains sensitive to extreme outliers; RobustScaler (IQR) is preferred under heavy skew.',
    ],
    assessmentQuestions: [
      {
        question: 'Which family of algorithms is largely invariant to monotonic feature scaling?',
        options: ['Decision Trees & Random Forests', 'k-Nearest Neighbors', 'Linear SVM', 'Principal Component Analysis'],
        correctIndex: 0,
        explanation: 'Tree splits test single-feature order thresholds (x_j ≤ t), which are invariant to positive scaling.',
      },
    ],
  },
  {
    id: 'feature-engineering',
    number: 7,
    title: 'Feature Engineering & Basis Expansion',
    unit: 'Foundations',
    shortDesc: 'Polynomial features, interaction terms, log transforms, and text vectorization.',
    what: 'Constructing domain-informed derived features φ(x) so simpler linear models can capture curved relationships and multiplicative interactions.',
    why: 'Often a well-engineered feature (e.g., price per sqft, log(income), or x₁·x₂ interaction) unlocks larger accuracy gains than switching classifiers.',
    how: 'Apply non-linear mappings φ(x) = [1, x₁, x₂, x₁², x₁x₂, x₂²] or domain ratios before fitting regularized linear predictors.',
    where: 'Real estate valuation, B2B ICP scoring ratios, NLP n-gram pipelines, and seasonal time-series.',
    when: 'When residual diagnostics show systematic curvature under a linear fit.',
    formulaLatex: 'φ_deg2(x₁, x₂) = [1, x₁, x₂, x₁², x₁x₂, x₂²]^T',
    variables: [
      { symbol: 'φ(x)', meaning: 'Feature basis map projecting ℝ^d into higher-dimensional space ℝ^p' },
      { symbol: 'x₁x₂', meaning: 'Multiplicative interaction capturing joint effect of x₁ and x₂' },
    ],
    workedExample: {
      title: 'Separating Concentric Rings via Radial Feature r² = x₁² + x₂²',
      given: 'Inner circle points satisfy x₁² + x₂² ≤ 1; outer ring satisfies x₁² + x₂² ≥ 4.',
      steps: [
        'No straight line in (x₁, x₂) separates the inner disk from the outer ring.',
        'Engineer feature z = x₁² + x₂².',
        'In 1D z-space, threshold z ≤ 2.5 achieves 100% linear separation.',
      ],
      result: 'Non-linear problem becomes linearly separable via basis map φ(x).',
    },
    algorithmWalkthrough: [
      'Plot residuals vs individual features to detect non-linear shapes.',
      'Engineer domain ratios, log transforms (for skewed prices), and interactions.',
      'Verify via cross-validation that added features reduce validation error.',
      'Prune redundant collinear features using Ridge/Lasso.',
    ],
    experimentId: 'feature-polynomial',
    experimentTitle: 'Interactive Polynomial Basis & Interaction Fitting Lab',
    pythonCode: `import numpy as np

x1, x2 = 2.0, 3.0
phi = np.array([1.0, x1, x2, x1**2, x1*x2, x2**2])
print("Degree-2 Basis:", phi)`,
    sklearnCode: `from sklearn.preprocessing import PolynomialFeatures
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline

model = make_pipeline(PolynomialFeatures(degree=2, include_bias=False), Ridge(alpha=1.0))
model.fit(X_train, y_train)`,
    evaluationMetrics: ['Validation R² Gain', 'AIC / BIC Complexity Trade-off'],
    resultInterpretation:
      'Degree-2 or log transforms that cut validation RMSE without inflating train-test gap indicate genuine signal discovery.',
    limitations: [
      'Polynomial expansion grows combinatorially O(d^p), quickly causing overfitting without regularization.',
    ],
    assessmentQuestions: [
      {
        question: 'How many polynomial terms (excluding bias) does PolynomialFeatures(degree=2) generate from 2 raw features x₁, x₂?',
        options: ['5 terms: x₁, x₂, x₁², x₁x₂, x₂²', '2 terms', '8 terms', '10 terms'],
        correctIndex: 0,
        explanation: 'Two linear terms plus two squares plus one cross-product equals 5 features.',
      },
    ],
  },
  {
    id: 'model-validation',
    number: 8,
    title: 'Model Training, Validation & Bias–Variance Trade-Off',
    unit: 'Foundations',
    shortDesc: 'Holdout splits, k-fold cross-validation, grid search, and overfitting control.',
    what: 'Rigorous empirical protocol for selecting hyperparameters and estimating out-of-sample generalization error using k-fold cross-validation and nested test splits.',
    why: 'Evaluating a model on its own training set rewards memorization; hyperparameters tuned directly on the test set overfit the test set.',
    how: 'Partition data into Training + Validation (via k-fold CV) for model selection, reserving Test for a single final unbiased check.',
    where: 'Every rigorous ML workflow and competition benchmark.',
    when: 'Always—whenever comparing algorithms or tuning regularization/depth/k.',
    formulaLatex: 'CV_k = (1/k) Σ_{j=1..k} L( Val_j, f_{θ^{-j}} )   |   MSE = Bias² + Variance + σ_ε²',
    variables: [
      { symbol: 'k', meaning: 'Number of cross-validation folds (commonly 5 or 10)' },
      { symbol: 'Bias²', meaning: 'Error from overly rigid model assumptions' },
      { symbol: 'Variance', meaning: 'Sensitivity of fitted model to training sample fluctuations' },
    ],
    workedExample: {
      title: 'Computing 5-Fold Cross-Validation Mean & Std',
      given: 'Fold accuracies: [0.88, 0.90, 0.86, 0.91, 0.85].',
      steps: [
        'Mean CV = (0.88 + 0.90 + 0.86 + 0.91 + 0.85) / 5 = 0.880 (88.0%).',
        'Deviations: [0, +0.02, -0.02, +0.03, -0.03]. Variance = 0.0026 / 5 = 0.00052.',
        'Std ≈ √0.00052 ≈ 0.0228.',
      ],
      result: 'CV Accuracy = 88.0% ± 2.3%.',
    },
    algorithmWalkthrough: [
      'Hold out 15–20% stratified test split before any inspection.',
      'Run k-Fold (or StratifiedKFold for classification) across candidate hyperparameters.',
      'Inspect validation curve: locate sweet spot before train-val gap widens.',
      'Refit best hyperparameter config on full Train+Val and score once on Test.',
    ],
    experimentId: 'bias-variance-cv',
    experimentTitle: 'Interactive Train vs Validation Curve & Overfitting Lab',
    pythonCode: `import numpy as np

fold_scores = np.array([0.88, 0.90, 0.86, 0.91, 0.85])
print(f"CV Accuracy: {fold_scores.mean():.3f} +/- {fold_scores.std():.3f}")`,
    sklearnCode: `from sklearn.model_selection import StratifiedKFold, GridSearchCV
from sklearn.ensemble import RandomForestClassifier

cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
grid = GridSearchCV(RandomForestClassifier(random_state=42), {"max_depth": [3, 5, 8]}, cv=cv)
grid.fit(X_train, y_train)`,
    evaluationMetrics: ['Train vs Validation Gap', 'Cross-Validation Std', 'Learning Curve Slope'],
    resultInterpretation:
      'Converging high train/val error indicates high bias (need richer features); large gap indicates high variance (need regularization or more data).',
    limitations: [
      'Standard k-fold breaks temporal ordering on time-series data—use TimeSeriesSplit instead.',
    ],
    assessmentQuestions: [
      {
        question: 'In a 5-fold cross-validation on 1,000 samples, how many samples are in each validation fold?',
        options: ['200', '500', '100', '800'],
        correctIndex: 0,
        explanation: 'Each fold holds out 1/5 of 1,000 = 200 samples while training on 800.',
      },
    ],
  },

  // =========================================================================
  // PART B — SUPERVISED LEARNING (9–15)
  // =========================================================================
  {
    id: 'knn',
    number: 9,
    title: 'k-Nearest Neighbors (kNN)',
    unit: 'Supervised Learning',
    shortDesc: 'Non-parametric instance-based classification & regression via distance metrics.',
    what: 'A lazy, non-parametric algorithm that classifies a query point x_q by majority vote (or averages targets) among its k closest training neighbors in ℝ^d.',
    why: 'Makes zero parametric assumptions about decision boundary geometry, effortlessly modeling highly non-linear clusters when features are properly scaled.',
    how: 'Compute distance d(x_q, x_i) to every training point, sort ascending, take top k indices N_k(x_q), and aggregate labels.',
    where: 'Baseline benchmark classification, localized similarity matching, recommender candidate retrieval, and anomaly neighbor checks.',
    when: 'Small-to-medium low-dimensional datasets with meaningful metric geometry and clean scaling.',
    formulaLatex: 'd_2(x, z) = √(Σ (x_j - z_j)²)   |   ŷ(x_q) = mode{ y_i : i ∈ N_k(x_q) }',
    variables: [
      { symbol: 'k', meaning: 'Neighborhood count (small k = jagged boundary, large k = smooth)' },
      { symbol: 'd(x, z)', meaning: 'Euclidean (L2) or Manhattan (L1) distance metric' },
      { symbol: 'N_k(x_q)', meaning: 'Indices of the k nearest training points to x_q' },
    ],
    workedExample: {
      title: 'Classifying Query (2, 2) with k = 3',
      given: 'A=(1,1, Class 0), B=(2,3, Class 1), C=(3,2, Class 1), D=(5,5, Class 0).',
      steps: [
        'Distances to (2,2): d(A)=√2≈1.41, d(B)=1.00, d(C)=1.00, d(D)=√18≈4.24.',
        'Nearest 3 neighbors: B (1.00, Class 1), C (1.00, Class 1), A (1.41, Class 0).',
        'Majority vote: 2 votes for Class 1 vs 1 vote for Class 0.',
      ],
      result: 'Predicted Class = 1 (Confidence = 2/3 ≈ 66.7%).',
    },
    algorithmWalkthrough: [
      'Scale all numeric features via StandardScaler so no coordinate dominates distances.',
      'Store training set X_train, y_train (zero training gradient steps).',
      'For query x_q, compute pairwise distances to all training points.',
      'Select k smallest distances and return majority class or mean target.',
    ],
    experimentId: 'knn-interactive',
    experimentTitle: 'Interactive kNN Boundary, Metric & Query Point Explorer',
    pythonCode: `import numpy as np

def knn_predict(X, y, q, k=3):
    dists = np.linalg.norm(X - q, axis=1)
    idx = np.argsort(dists)[:k]
    vals, counts = np.unique(y[idx], return_counts=True)
    return vals[np.argmax(counts)]`,
    sklearnCode: `from sklearn.neighbors import KNeighborsClassifier
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

clf = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5, metric="euclidean"))
clf.fit(X_train, y_train)`,
    evaluationMetrics: ['Accuracy', 'Precision / Recall / F1', 'Confusion Matrix'],
    resultInterpretation:
      'k = 1 yields 100% training accuracy but memorizes noise; odd k values avoid tie-breaking ambiguity in binary tasks.',
    limitations: [
      'O(n·d) prediction cost scales linearly with dataset size unless accelerated with KD-trees.',
      'Suffers severely from the curse of dimensionality when d > 30.',
    ],
    assessmentQuestions: [
      {
        question: 'What happens to the decision boundary of kNN as k increases from 1 toward n?',
        options: [
          'It becomes smoother and bias increases while variance decreases',
          'It becomes more complex and overfits every single point',
          'Training time increases exponentially',
          'Feature scaling stops mattering',
        ],
        correctIndex: 0,
        explanation: 'Larger k averages over broader neighborhoods, smoothing boundaries (higher bias, lower variance).',
      },
    ],
  },
  {
    id: 'naive-bayes',
    number: 10,
    title: 'Naive Bayes Classifiers',
    unit: 'Supervised Learning',
    shortDesc: 'Probabilistic classification using Bayes theorem & conditional independence.',
    what: 'Generative classifier computing posterior class probability P(y | x) assuming features x₁,...,x_d are conditionally independent given class y.',
    why: 'Extremely fast O(n·d) training, probabilistic outputs, and remarkably strong performance on high-dimensional sparse text like spam detection.',
    how: 'Estimate class priors P(y) and per-feature likelihoods P(x_j | y) (Gaussian PDF for continuous data, Laplace-smoothed counts for text), then pick MAP class in log-space.',
    where: 'Email spam filtering, news topic categorization, real-time document triage, and baseline baselines.',
    when: 'High-dimensional text corpora, small training sets, or when millisecond probability calibration is needed.',
    formulaLatex: 'ŷ = argmax_y [ log P(y) + Σ_{j=1..d} log P(x_j | y) ]',
    variables: [
      { symbol: 'P(y)', meaning: 'Prior probability of class y in training corpus' },
      { symbol: 'P(x_j | y)', meaning: 'Likelihood of feature j conditioned on class y' },
      { symbol: 'α (Laplace)', meaning: 'Additive smoothing avoiding zero log-likelihood for unseen words' },
    ],
    workedExample: {
      title: 'Spam Detection with Log-Posteriors',
      given: 'P(Spam)=0.4, P(Ham)=0.6. Message token "prize": P("prize"|Spam)=0.8, P("prize"|Ham)=0.02.',
      steps: [
        'Joint Spam score ∝ 0.4 × 0.8 = 0.32.',
        'Joint Ham score ∝ 0.6 × 0.02 = 0.012.',
        'Normalize: P(Spam|"prize") = 0.32 / (0.32 + 0.012) = 0.32 / 0.332.',
      ],
      result: 'Posterior P(Spam) = 96.4% → Classified as Spam.',
    },
    algorithmWalkthrough: [
      'Compute empirical class priors P(y = c) from training frequencies.',
      'For each class c and feature j, fit mean/variance (GaussianNB) or smoothed word frequencies (MultinomialNB).',
      'At inference, sum log P(c) + Σ log P(x_j | c) to prevent floating-point underflow.',
      'Normalize exponentials via log-sum-exp to report calibrated posterior percentages.',
    ],
    experimentId: 'nb-interactive',
    experimentTitle: 'Interactive Gaussian Naive Bayes Likelihood & Posterior Simulator',
    pythonCode: `import math

# Binary log-posterior helper
log_spam = math.log(0.4) + math.log(0.8)
log_ham = math.log(0.6) + math.log(0.02)
p_spam = math.exp(log_spam) / (math.exp(log_spam) + math.exp(log_ham))
print(f"Posterior P(Spam): {p_spam:.3f}")`,
    sklearnCode: `from sklearn.naive_bayes import GaussianNB, MultinomialNB

gnb = GaussianNB().fit(X_train, y_train)
probs = gnb.predict_proba(X_test)`,
    evaluationMetrics: ['Precision (avoid false spam flags)', 'Recall', 'Log-Loss / Brier Score'],
    resultInterpretation:
      'Log-space summation reveals exact word/feature evidence pushing posterior confidence toward Spam vs Ham.',
    limitations: [
      'Conditional independence assumption ignores strongly correlated feature pairs.',
      'Without Laplace smoothing, a single unseen word multiplies posterior probability to zero.',
    ],
    assessmentQuestions: [
      {
        question: 'Why are Naive Bayes likelihoods summed in log-space during implementation?',
        options: [
          'Multiplying many small probabilities causes floating-point underflow toward zero',
          'Logarithms make all classes equiprobable',
          'Addition runs slower than multiplication',
          'Log transforms convert classification into k-Means',
        ],
        correctIndex: 0,
        explanation: 'Logarithms convert products of small probabilities into numerically stable sums.',
      },
    ],
  },
  {
    id: 'linear-regression',
    number: 11,
    title: 'Linear Regression (OLS & Gradient Descent)',
    unit: 'Supervised Learning',
    shortDesc: 'Ordinary least squares, normal equations, residuals, and R² variance explained.',
    what: 'Models continuous target y as an affine linear combination of features ŷ = w^T x + b minimizing Sum of Squared Residuals.',
    why: 'Offers closed-form exact optimality (Normal Equation), direct coefficient interpretability (marginal effect per unit change), and strong regularized baselines (Ridge/Lasso).',
    how: 'Solve w* = (X^T X)^{-1} X^T y analytically or iteratively descend ∇MSE = (2/n) X^T(Xw - y).',
    where: 'Real estate valuation, student score forecasting, revenue elasticity, and econometric trends.',
    when: 'Numeric target exhibits approximately additive linear dependence on features.',
    formulaLatex: 'ŷ = w_1 x + b   |   L(w, b) = (1/n) Σ (y_i - ŷ_i)²   |   R² = 1 - SS_res / SS_tot',
    variables: [
      { symbol: 'w_1', meaning: 'Fitted slope (unit change in ŷ per +1 change in x)' },
      { symbol: 'b', meaning: 'Intercept (baseline value when features equal zero)' },
      { symbol: 'R²', meaning: 'Coefficient of determination (proportion of target variance explained)' },
    ],
    workedExample: {
      title: 'OLS Slope & Intercept for Points (1, 3), (2, 5), (3, 7)',
      given: 'Mean x̄ = 2, Mean ȳ = 5.',
      steps: [
        'Numerator Σ(x_i - x̄)(y_i - ȳ) = (-1)(-2) + (0)(0) + (1)(2) = 4.',
        'Denominator Σ(x_i - x̄)² = (-1)² + 0² + 1² = 2.',
        'Slope w = 4 / 2 = 2.0; Intercept b = 5 - 2.0(2) = 1.0.',
      ],
      result: 'Exact OLS equation: ŷ = 2x + 1 (R² = 1.000).',
    },
    algorithmWalkthrough: [
      'Center and optionally standardize features X.',
      'Fit OLS weights via Normal Equation or QR/SVD decomposition (or step Gradient Descent).',
      'Inspect residual plot (y - ŷ vs ŷ) for randomness and homoscedasticity.',
      'Report MAE, MSE, RMSE, and R² on held-out test set.',
    ],
    experimentId: 'linear-reg-interactive',
    experimentTitle: 'Interactive OLS Residuals, Noise & Gradient Descent Lab',
    pythonCode: `import numpy as np

x = np.array([1.0, 2.0, 3.0])
y = np.array([3.0, 5.0, 7.0])
slope = np.sum((x - x.mean()) * (y - y.mean())) / np.sum((x - x.mean())**2)
intercept = y.mean() - slope * x.mean()
print(f"y = {slope:.2f}x + {intercept:.2f}")`,
    sklearnCode: `from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, r2_score

reg = LinearRegression().fit(X_train, y_train)
pred = reg.predict(X_test)
print("MAE:", mean_absolute_error(y_test, pred), "R2:", r2_score(y_test, pred))`,
    evaluationMetrics: ['MAE', 'MSE', 'RMSE', 'R² (Coefficient of Determination)'],
    resultInterpretation:
      'RMSE measures average error in the original target units (e.g. dollars); R² near 1.0 shows strong linear variance capture.',
    limitations: [
      'Squared error amplifies sensitivity to extreme outliers.',
      'Cannot model non-linear curvature without polynomial/spline feature engineering.',
    ],
    assessmentQuestions: [
      {
        question: 'Which evaluation metric is appropriate for Linear Regression (and NEVER Accuracy)?',
        options: ['RMSE and R²', 'Confusion Matrix', 'Gini Impurity', 'Silhouette Score'],
        correctIndex: 0,
        explanation: 'Regression predicts continuous quantities evaluated by MAE, MSE, RMSE, and R².',
      },
    ],
  },
  {
    id: 'logistic-regression',
    number: 12,
    title: 'Logistic Regression',
    unit: 'Supervised Learning',
    shortDesc: 'Sigmoid probability link, log-odds hyperplane, and binary cross-entropy loss.',
    what: 'Despite its name, Logistic Regression is a linear binary (or multinomial) classifier mapping linear logits z = w^T x + b through the logistic sigmoid σ(z) ∈ (0, 1).',
    why: 'Produces calibrated class probabilities alongside interpretable log-odds weights while remaining convex under Binary Cross-Entropy.',
    how: 'Minimize Binary Cross-Entropy via gradient descent or L-BFGS, then apply decision threshold τ (default 0.5) to trade off Precision vs Recall.',
    where: 'Lead conversion propensity, churn warning, medical diagnosis probability, and CTR prediction.',
    when: 'Need calibrated probabilities and fast linear decision boundaries.',
    formulaLatex: 'P(y=1|x) = σ(w^T x + b) = 1 / (1 + e^{-(w^T x + b)})',
    variables: [
      { symbol: 'σ(z)', meaning: 'Logistic sigmoid squashing real logit z into probability (0, 1)' },
      { symbol: 'z = w^T x + b', meaning: 'Log-odds logit; z = 0 corresponds to 50% decision boundary' },
      { symbol: 'τ', meaning: 'Classification probability threshold (tunable for Precision/Recall)' },
    ],
    workedExample: {
      title: 'Computing Probability from Logit z = 1.386',
      given: 'Trained model yields z = w^T x + b = 1.386.',
      steps: [
        'Compute e^{-1.386} ≈ 0.25.',
        'Evaluate σ(1.386) = 1 / (1 + 0.25) = 1 / 1.25.',
      ],
      result: 'P(y = 1 | x) = 0.80 (80.0% positive class probability).',
    },
    algorithmWalkthrough: [
      'Standardize features so L2 penalty applies uniformly.',
      'Initialize weights w = 0, b = 0.',
      'Iterate gradient steps minimizing Binary Cross-Entropy -[y log(p) + (1-y) log(1-p)].',
      'Inspect Precision/Recall across threshold τ ∈ [0.1, 0.9].',
    ],
    experimentId: 'logistic-interactive',
    experimentTitle: 'Interactive Sigmoid Decision Boundary & Threshold Lab',
    pythonCode: `import math

def sigmoid(z):
    return 1.0 / (1.0 + math.exp(-z))

print("P(y=1 | z=1.386):", round(sigmoid(1.386), 3))`,
    sklearnCode: `from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report

clf = LogisticRegression(C=1.0, max_iter=500).fit(X_train, y_train)
print(classification_report(y_test, clf.predict(X_test)))`,
    evaluationMetrics: ['Accuracy', 'Precision & Recall', 'F1 Score', 'Log-Loss / ROC-AUC'],
    resultInterpretation:
      'Raising classification threshold τ from 0.5 to 0.75 increases Precision (fewer false positives) at the cost of lower Recall.',
    limitations: [
      'Linear logit boundary cannot separate XOR or concentric patterns without feature engineering.',
    ],
    assessmentQuestions: [
      {
        question: 'At the exact linear decision boundary w^T x + b = 0, what probability does the sigmoid output?',
        options: ['0.50', '0.00', '1.00', '0.73'],
        correctIndex: 0,
        explanation: 'σ(0) = 1 / (1 + e^0) = 1 / 2 = 0.50.',
      },
    ],
  },
  {
    id: 'svm',
    number: 13,
    title: 'Support Vector Machines (SVM)',
    unit: 'Supervised Learning',
    shortDesc: 'Maximum-margin hyperplane, support vectors, soft margin C, and RBF kernel trick.',
    what: 'Finds the separating hyperplane w^T x + b = 0 that maximizes the geometric street width (margin = 2/||w||) between classes, governed solely by boundary-hugging Support Vectors.',
    why: 'Maximum-margin boundaries yield strong generalization bounds even in high-dimensional spaces, while kernels map non-linear data implicitly.',
    how: 'Balance margin maximization ||w||²/2 against hinge loss slack penalties scaled by C; apply K(x, z) = exp(-γ ||x-z||²) for curved RBF separation.',
    where: 'Text categorization, bioinformatics, face detection windows (HOG+SVM), and compact tabular classification.',
    when: 'Clear margin separation exists or moderate-size datasets exhibit curved boundaries needing RBF kernels.',
    formulaLatex: 'min_{w,b} (1/2)||w||² + C Σ max(0, 1 - y_i(w^T x_i + b))   |   Margin = 2 / ||w||',
    variables: [
      { symbol: 'C', meaning: 'Slack penalty (large C = narrow strict margin; small C = wide soft margin)' },
      { symbol: 'γ (gamma)', meaning: 'RBF kernel inverse width (large γ = tight local islands)' },
      { symbol: 'Support Vectors', meaning: 'Training samples satisfying y_i(w^T x_i + b) ≤ 1' },
    ],
    workedExample: {
      title: 'Computing Geometric Margin from Weight Vector w = [3, 4]',
      given: 'Fitted linear SVM weights w = [3, 4], b = -5.',
      steps: [
        'Compute Euclidean norm ||w||_2 = √(3² + 4²) = √25 = 5.',
        'Evaluate margin width = 2 / ||w||_2 = 2 / 5.',
      ],
      result: 'Total street margin width = 0.40 units (half-margin = 0.20).',
    },
    algorithmWalkthrough: [
      'Standardize features strictly (SVM margin geometry is scale-sensitive).',
      'Choose Linear kernel for high-d sparse features or RBF kernel for curved 2D/low-d clusters.',
      'Tune C (margin hardness) and γ (RBF radius) via cross-validation.',
      'Inspect number of support vectors—too many may indicate underfitting or noisy overlap.',
    ],
    experimentId: 'svm-interactive',
    experimentTitle: 'Interactive SVM Margin, Support Vectors & C Trade-Off Lab',
    pythonCode: `import numpy as np

w = np.array([3.0, 4.0])
margin = 2.0 / np.linalg.norm(w)
print("Margin width:", margin)`,
    sklearnCode: `from sklearn.svm import SVC
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

svm_clf = make_pipeline(StandardScaler(), SVC(kernel="rbf", C=1.0, gamma="scale"))
svm_clf.fit(X_train, y_train)`,
    evaluationMetrics: ['Margin Width 2/||w||', 'Support Vector Count', 'Accuracy / F1'],
    resultInterpretation:
      'Points lying inside or on the dashed margin slabs (±1) actively dictate the hyperplane; moving interior points changes nothing.',
    limitations: [
      'Kernel matrix computation scales O(n²–n³), slowing down beyond ~50k training rows.',
      'Does not natively emit calibrated probabilities without Platt scaling (probability=True).',
    ],
    assessmentQuestions: [
      {
        question: 'If w = [0, 2] in a linear SVM, what is the full margin width between +1 and -1 hyperplanes?',
        options: ['1.0', '2.0', '0.5', '4.0'],
        correctIndex: 0,
        explanation: '||w|| = 2, so full margin width = 2 / ||w|| = 2 / 2 = 1.0.',
      },
    ],
  },
  {
    id: 'decision-trees',
    number: 14,
    title: 'Decision Trees (CART, Gini & Entropy)',
    unit: 'Supervised Learning',
    shortDesc: 'Recursive axis-aligned splitting minimizing Gini impurity or Shannon entropy.',
    what: 'Non-parametric hierarchical model partitioning feature space into axis-aligned boxes via greedy IF-ELSE threshold rules.',
    why: 'Directly readable human decision rules, handles non-linear thresholds naturally, and requires zero feature scaling.',
    how: 'At each node, test candidate feature/threshold splits (x_j ≤ t) and pick the split maximizing Information Gain (reduction in Gini or Entropy).',
    where: 'Credit scoring rules, clinical triage flowcharts, customer eligibility trees, and base learners in ensembles.',
    when: 'Interpretability is paramount or non-linear feature interactions dominate.',
    formulaLatex: 'Gini(S) = 1 - Σ p_c²   |   H(S) = -Σ p_c log₂(p_c)   |   Gain = I(parent) - Σ (|S_k|/|S|) I(S_k)',
    variables: [
      { symbol: 'p_c', meaning: 'Fraction of samples in node S belonging to class c' },
      { symbol: 'max_depth', meaning: 'Maximum tree depth stopping overgrowth & memorization' },
      { symbol: 'Gain', meaning: 'Weighted impurity decrease achieved by splitting on threshold t' },
    ],
    workedExample: {
      title: 'Gini Impurity of a Node with 6 Positives and 4 Negatives',
      given: 'Total samples = 10; p_1 = 0.6, p_0 = 0.4.',
      steps: [
        'Sum of squared probabilities: 0.6² + 0.4² = 0.36 + 0.16 = 0.52.',
        'Gini = 1 - 0.52.',
      ],
      result: 'Gini Impurity = 0.48 (maximum binary Gini is 0.50 at 50/50 split).',
    },
    algorithmWalkthrough: [
      'Start at root node containing all training samples.',
      'If pure or depth == max_depth, emit leaf predicting majority class.',
      'Otherwise scan sorted thresholds per feature to maximize Impurity Gain.',
      'Recurse independently on left (x_j ≤ t) and right (x_j > t) subsets.',
    ],
    experimentId: 'tree-interactive',
    experimentTitle: 'Interactive Gini/Entropy Decision Tree Depth & Splits Lab',
    pythonCode: `def gini(counts):
    total = sum(counts)
    return 1.0 - sum((c / total) ** 2 for c in counts)

print("Gini(6,4):", round(gini([6, 4]), 3))`,
    sklearnCode: `from sklearn.tree import DecisionTreeClassifier, export_text

tree = DecisionTreeClassifier(criterion="gini", max_depth=3, random_state=42).fit(X_train, y_train)
print(export_text(tree))`,
    evaluationMetrics: ['Node Gini / Entropy', 'Tree Depth & Leaf Count', 'Validation Accuracy / F1'],
    resultInterpretation:
      'Unconstrained depth (max_depth=None) carves single-sample leaves achieving 100% train accuracy while shattering test accuracy.',
    limitations: [
      'High variance: tiny perturbations in training rows can flip the root split and alter the entire tree.',
      'Diagonal linear boundaries require staircase approximations with many splits.',
    ],
    assessmentQuestions: [
      {
        question: 'What is the Gini impurity of a completely pure leaf node containing 15 positives and 0 negatives?',
        options: ['0.0', '0.5', '1.0', '0.25'],
        correctIndex: 0,
        explanation: '1 - (1² + 0²) = 0.0 (zero impurity).',
      },
    ],
  },
  {
    id: 'random-forests',
    number: 15,
    title: 'Random Forests (Bagging & Feature Subsampling)',
    unit: 'Supervised Learning',
    shortDesc: 'Bootstrap ensemble averaging uncorrelated decision trees to crush variance.',
    what: 'An ensemble of B decision trees where each tree trains on a bootstrap resample (bagging) and considers only a random subset of features at each split.',
    why: 'Single deep trees have low bias but high variance; averaging B weakly correlated trees reduces variance roughly by ρ·σ² + (1-ρ)σ²/B without raising bias.',
    how: 'Draw B bootstrap datasets of size n with replacement, grow deep trees with √d candidate features per split, and take majority vote (or average).',
    where: 'Tabular B2B lead conversion, fraud detection, medical outcomes, and Kaggle tabular benchmarks.',
    when: 'Default high-accuracy workhorse for mixed tabular features when single trees overfit.',
    formulaLatex: 'Var( (1/B) Σ T_b ) = ρ σ² + ((1 - ρ) / B) σ²   |   ŷ_RF = mode{ T_1(x), ..., T_B(x) }',
    variables: [
      { symbol: 'B (n_estimators)', meaning: 'Number of trees in the forest ensemble' },
      { symbol: 'ρ', meaning: 'Pairwise correlation between trees (lowered by feature subsampling)' },
      { symbol: 'OOB Score', meaning: 'Out-of-bag validation accuracy on ~36.8% samples omitted per bootstrap' },
    ],
    workedExample: {
      title: 'Ensemble Variance Reduction with 10 Trees',
      given: 'Single tree variance σ² = 0.25, inter-tree correlation ρ = 0.20, B = 10.',
      steps: [
        'Correlated term: ρ σ² = 0.20 × 0.25 = 0.050.',
        'Reducible term: (1 - 0.20) / 10 × 0.25 = 0.08 × 0.25 = 0.020.',
        'Total ensemble variance = 0.050 + 0.020.',
      ],
      result: 'Ensemble variance drops from 0.250 → 0.070 (a 72% variance reduction).',
    },
    algorithmWalkthrough: [
      'Sample n points with replacement (bootstrap) for tree b = 1..B.',
      'At each split, randomly draw m ≈ √d features to decorrelate trees.',
      'Grow each tree to max_depth and store.',
      'Aggregate predictions via majority vote and compute permutation feature importance.',
    ],
    experimentId: 'rf-interactive',
    experimentTitle: 'Interactive Random Forest Tree Count & Voting Stability Lab',
    pythonCode: `import numpy as np

tree_votes = np.array([1, 1, 0, 1, 1, 0, 1]) # 7 trees
rf_pred = 1 if tree_votes.mean() >= 0.5 else 0
print(f"Votes positive: {tree_votes.sum()}/7 -> Pred: {rf_pred}")`,
    sklearnCode: `from sklearn.ensemble import RandomForestClassifier

rf = RandomForestClassifier(n_estimators=100, max_depth=5, oob_score=True, random_state=42)
rf.fit(X_train, y_train)
print("OOB Accuracy:", rf.oob_score_)`,
    evaluationMetrics: ['OOB Accuracy', 'Test F1 / ROC-AUC', 'Gini Feature Importances'],
    resultInterpretation:
      'Test accuracy typically climbs rapidly from 1 → 15 trees and then plateaus stably without overfitting as B grows.',
    limitations: [
      'Trades single-tree human readability for ensemble accuracy.',
      'Cannot extrapolate regression predictions beyond min/max y seen in training leaves.',
    ],
    assessmentQuestions: [
      {
        question: 'Approximately what percentage of unique samples are left Out-of-Bag (OOB) in each large bootstrap draw?',
        options: ['~36.8% (e^{-1})', '~50%', '~10%', '0%'],
        correctIndex: 0,
        explanation: '(1 - 1/n)^n → e^{-1} ≈ 0.3679 (36.8% unselected per tree).',
      },
    ],
  },

  // =========================================================================
  // PART C — UNSUPERVISED LEARNING (16–18)
  // =========================================================================
  {
    id: 'pca',
    number: 16,
    title: 'Principal Component Analysis (PCA)',
    unit: 'Unsupervised Learning',
    shortDesc: 'Covariance eigendecomposition, orthogonal variance directions, and compression.',
    what: 'Unsupervised linear projection transforming correlated d-dimensional features into k orthogonal Principal Components (PCs) ranked by captured variance.',
    why: 'Eliminates multicollinearity, compresses high-dimensional data (images, embeddings), denoises measurements, and enables 2D/3D visualization.',
    how: 'Center data X_c = X - μ, compute covariance C = (1/(n-1)) X_c^T X_c, solve C v_j = λ_j v_j, and project Z = X_c V_k.',
    where: 'Eigenfaces image compression, exploratory multi-feature visualization, noise filtering, and pipeline speedups.',
    when: 'Features exhibit strong linear correlation and global variance directions carry primary signal.',
    formulaLatex: 'C v_j = λ_j v_j   |   Explained Ratio_j = λ_j / Σ λ_i   |   Z = (X - μ) V_k',
    variables: [
      { symbol: 'v_j', meaning: 'j-th unit eigenvector (Principal Component direction)' },
      { symbol: 'λ_j', meaning: 'Variance along axis v_j (eigenvalue)' },
      { symbol: 'Z', meaning: 'Compressed k-dimensional representation' },
    ],
    workedExample: {
      title: 'Explained Variance Ratio for Eigenvalues λ = [4.2, 0.8]',
      given: '2D covariance matrix yields λ₁ = 4.2, λ₂ = 0.8.',
      steps: [
        'Total variance = 4.2 + 0.8 = 5.0.',
        'PC1 explained ratio = 4.2 / 5.0 = 0.84 (84.0%).',
        'PC2 explained ratio = 0.8 / 5.0 = 0.16 (16.0%).',
      ],
      result: 'Dropping PC2 compresses 2D → 1D while retaining 84.0% of total variance.',
    },
    algorithmWalkthrough: [
      'Standardize features if units differ (e.g., meters vs dollars).',
      'Subtract column means to center cloud at origin.',
      'Compute SVD / covariance eigendecomposition and sort eigenvalues descending.',
      'Project data onto top k eigenvectors V_k matching desired cumulative variance (e.g. 95%).',
    ],
    experimentId: 'pca-interactive',
    experimentTitle: 'Interactive 2D PCA Eigenvectors & 1D Reconstruction Lab',
    pythonCode: `import numpy as np

X_c = X - X.mean(axis=0)
cov = np.cov(X_c, rowvar=False)
vals, vecs = np.linalg.eigh(cov)
idx = np.argsort(vals)[::-1]
print("Explained variance ratio:", vals[idx] / vals.sum())`,
    sklearnCode: `from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler
from sklearn.pipeline import make_pipeline

pca_pipe = make_pipeline(StandardScaler(), PCA(n_components=0.95))
Z = pca_pipe.fit_transform(X)`,
    evaluationMetrics: ['Explained Variance Ratio', 'Reconstruction MSE', 'Cumulative Scree %'],
    resultInterpretation:
      'Orthogonal projection lines show minimal perpendicular residual distance onto PC1, maximizing retained spread.',
    limitations: [
      'Strictly linear projections fail to unroll curved non-linear manifolds like the Swiss Roll.',
      'Directions of highest variance are not always aligned with supervised class separation.',
    ],
    assessmentQuestions: [
      {
        question: 'If PCA eigenvalues are [6.0, 3.0, 1.0], what cumulative variance does keeping PC1 and PC2 retain?',
        options: ['90%', '60%', '30%', '100%'],
        correctIndex: 0,
        explanation: '(6 + 3) / (6 + 3 + 1) = 9 / 10 = 90%.',
      },
    ],
  },
  {
    id: 'manifold-learning',
    number: 17,
    title: 'Manifold Learning (MDS, Isomap & LLE)',
    unit: 'Unsupervised Learning',
    shortDesc: 'Non-linear dimensionality reduction: global Euclidean MDS vs geodesic Isomap & local LLE.',
    what: 'Non-linear dimensionality reduction discovering low-dimensional curved surfaces (manifolds) embedded inside high-dimensional ℝ^D space.',
    why: 'Linear PCA flattens curved ribbons like a rolled Swiss Roll by projecting across empty air rather than following the intrinsic surface path.',
    how: 'MDS preserves pairwise Euclidean distances; Isomap builds a k-nearest-neighbor graph and preserves shortest geodesic path distances; LLE reconstructs each point locally from its k neighbors.',
    where: 'High-dimensional embedding visualization, robotics posture spaces, genomics, and face pose manifolds.',
    when: 'Data lies near a smooth non-linear surface where straight Euclidean shortcuts across folds distort true similarity.',
    formulaLatex: 'Isomap: d_G(i,j) = shortest path on k-NN graph   |   LLE: min || x_i - Σ_{j∈N_k(i)} W_{ij} x_j ||²',
    variables: [
      { symbol: 'k (n_neighbors)', meaning: 'Neighborhood size forming the local manifold graph' },
      { symbol: 'd_G(i, j)', meaning: 'Intrinsic geodesic distance traced along the manifold surface' },
      { symbol: 'W_{ij}', meaning: 'Local barycentric reconstruction weights summing to 1' },
    ],
    workedExample: {
      title: 'Why Geodesic Distance Beats Euclidean on a Coiled Spiral',
      given: 'Two points sit 0.5 units apart across adjacent coils, yet 9.4 units apart along the ribbon.',
      steps: [
        'Linear PCA / MDS uses straight Euclidean chord (0.5), collapsing different colors on top of each other.',
        'Isomap connects only local k=8 neighbors along the sheet, summing graph hops ≈ 9.4.',
        'Applying classical MDS to the geodesic distance matrix unrolls the sheet flat.',
      ],
      result: 'Intrinsic ribbon coordinates recovered without coil collisions.',
    },
    algorithmWalkthrough: [
      'Construct neighborhood graph linking each point to its k closest points.',
      'For MDS: compute pairwise Euclidean dissimilarity matrix directly.',
      'For Isomap: run Dijkstra/Floyd-Warshall shortest paths across k-NN graph, then embed.',
      'For LLE: solve local linear weights W_{ij}, then find low-d coordinates minimizing weight reconstruction error.',
    ],
    experimentId: 'manifold-interactive',
    experimentTitle: 'Interactive Swiss Roll MDS vs Isomap vs LLE Explorer',
    pythonCode: `# Conceptual shortest-path graph choice:
# Too small k -> disconnected graph components
# Too large k -> shortcuts across manifold folds ("short-circuiting")
n_neighbors = 10`,
    sklearnCode: `from sklearn.manifold import MDS, Isomap, LocallyLinearEmbedding

Z_mds = MDS(n_components=2, random_state=42).fit_transform(X_3d)
Z_iso = Isomap(n_neighbors=10, n_components=2).fit_transform(X_3d)
Z_lle = LocallyLinearEmbedding(n_neighbors=10, n_components=2).fit_transform(X_3d)`,
    evaluationMetrics: ['Trustworthiness Score', 'Reconstruction / Stress Error', 'k-Neighborhood Continuity'],
    resultInterpretation:
      'Observe how MDS mixes spiral layers from the side while Isomap and LLE cleanly unroll the color gradient left-to-right.',
    limitations: [
      'Short-circuiting occurs if k is set too large, bridging across coiled layers.',
      'Out-of-sample projection for new unseen points is non-trivial compared to linear PCA.',
    ],
    assessmentQuestions: [
      {
        question: 'What distinguishes Isomap from classical MDS when unrolling a Swiss Roll manifold?',
        options: [
          'Isomap replaces straight Euclidean chords with shortest-path geodesic distances on a k-NN graph',
          'Isomap uses class labels y to split trees',
          'Isomap deletes high-variance eigenvalues',
          'Isomap requires k-Means centroids first',
        ],
        correctIndex: 0,
        explanation: 'Isomap preserves geodesic distances measured along the k-NN surface graph rather than straight chords.',
      },
    ],
  },
  {
    id: 'k-means',
    number: 18,
    title: 'k-Means Clustering',
    unit: 'Unsupervised Learning',
    shortDesc: 'Iterative Lloyd centroid assignment/update minimizing within-cluster inertia.',
    what: 'Partition-based unsupervised clustering grouping unlabeled points into k disjoint clusters around moving centroids μ_1, ..., μ_k.',
    why: 'Discovers latent customer segments, color palettes, and compact prototype groups without requiring ground-truth labels.',
    how: 'Initialize k centroids (e.g. k-Means++), then alternate: (1) assign each point to nearest centroid, (2) move each centroid to the mean of its assigned points until convergence.',
    where: 'Customer segmentation studios, vector quantization, lead persona grouping, and visual feature compression.',
    when: 'Clusters are roughly spherical, balanced in scale, and unlabeled.',
    formulaLatex: 'J = Σ_{c=1..k} Σ_{x_i ∈ C_c} || x_i - μ_c ||²   (Inertia / WCSS)',
    variables: [
      { symbol: 'k', meaning: 'User-specified number of cluster centroids' },
      { symbol: 'μ_c', meaning: 'Mean vector (centroid) of all points assigned to cluster c' },
      { symbol: 'J (Inertia)', meaning: 'Within-Cluster Sum of Squares minimized monotonically each step' },
    ],
    workedExample: {
      title: 'One Lloyd Update Step for 2 Centroids',
      given: 'Points: (1,1), (1,2), (5,4), (6,5). Initial centroids: μ₁=(0,0), μ₂=(4,4).',
      steps: [
        'Assign step: (1,1) & (1,2) closer to μ₁; (5,4) & (6,5) closer to μ₂.',
        'Update μ₁ = ((1+1)/2, (1+2)/2) = (1.0, 1.5).',
        'Update μ₂ = ((5+6)/2, (4+5)/2) = (5.5, 4.5).',
      ],
      result: 'Updated centroids (1.0, 1.5) and (5.5, 4.5); inertia drops sharply.',
    },
    algorithmWalkthrough: [
      'Scale features so every axis contributes fairly to Euclidean distance.',
      'Choose k via Elbow curve (inertia) or Silhouette score.',
      'Initialize k centroids with k-Means++ spread seeding.',
      'Alternate Assign → Update Mean until cluster assignments stop changing.',
    ],
    experimentId: 'kmeans-interactive',
    experimentTitle: 'Interactive k-Means Step-by-Step Centroid Convergence Lab',
    pythonCode: `import numpy as np

pts = np.array([[1,1],[1,2],[5,4],[6,5]], dtype=float)
c1, c2 = pts[:2].mean(axis=0), pts[2:].mean(axis=0)
print("Centroids:", c1, c2)`,
    sklearnCode: `from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

km = KMeans(n_clusters=3, init="k-means++", n_init=10, random_state=42)
labels = km.fit_predict(X_scaled)
print("Inertia:", km.inertia_, "Silhouette:", silhouette_score(X_scaled, labels))`,
    evaluationMetrics: ['Within-Cluster Inertia (WCSS)', 'Silhouette Score (-1 to +1)', 'Iterations to Converge'],
    resultInterpretation:
      'Adding more clusters always reduces inertia; the Elbow inflection point reveals where extra clusters merely split noise.',
    limitations: [
      'Requires specifying k in advance and struggles with elongated, crescent, or ring-shaped clusters.',
      'Random bad initialization can settle in suboptimal local minima (mitigated by k-Means++).',
    ],
    assessmentQuestions: [
      {
        question: 'In Lloyd k-Means, what happens to total inertia J after every complete Assign + Mean-Update step?',
        options: [
          'It monotonically decreases or stays equal until convergence',
          'It alternates up and down unpredictably',
          'It doubles on every iteration',
          'It ignores cluster assignments',
        ],
        correctIndex: 0,
        explanation: 'Both assignment (nearest centroid) and update (mean minimizes squared error) strictly non-increase J.',
      },
    ],
  },

  // =========================================================================
  // PART D — INTEGRATED APPLICATION (19)
  // =========================================================================
  {
    id: 'face-detection-pipeline',
    number: 19,
    title: 'Face Detection Pipeline (HOG / Haar + Sliding Window + SVM)',
    unit: 'Integrated Application',
    shortDesc: 'End-to-end computer vision pipeline uniting features, classifiers, and NMS.',
    what: 'An end-to-end classical ML pipeline that scans multi-scale image windows, extracts normalized contrast/gradient descriptors (Haar-like or HOG), scores windows via a trained SVM classifier, and merges overlaps with Non-Maximum Suppression (NMS).',
    why: 'Demonstrates how individual MATH 461 components (Data Representation → Feature Engineering → Supervised Classifier → Evaluation Thresholds) synthesize into a real application.',
    how: 'Slide a w×w patch across grid coordinates (x, y), compute local luminance/gradient contrast score, trigger detection if score ≥ τ, and suppress lower-scoring overlapping boxes.',
    where: 'Camera autofocus framing, privacy redaction, edge-device visual inspection, and historical Viola-Jones / Dalal-Triggs detectors.',
    when: 'Lightweight embedded detection or pedagogical study of sliding-window detection architecture.',
    formulaLatex: 'Score(w) = Contrast(Cheek, Nose) - Contrast(Eye Band)   |   IoU(A, B) = |A ∩ B| / |A ∪ B|',
    variables: [
      { symbol: 'wSize', meaning: 'Sliding window patch width/height (multi-scale pyramid)' },
      { symbol: 'τ (threshold)', meaning: 'Classifier confidence cutoff controlling False Positives vs False Negatives' },
      { symbol: 'IoU', meaning: 'Intersection-over-Union overlap metric used for Non-Maximum Suppression' },
    ],
    workedExample: {
      title: 'Computing IoU Overlap for Non-Maximum Suppression',
      given: 'Box A = [x:0..10, y:0..10] (score 0.92); Box B = [x:2..12, y:0..10] (score 0.81).',
      steps: [
        'Area(A) = 100, Area(B) = 100.',
        'Intersection = [x:2..10, y:0..10] → 8 × 10 = 80.',
        'Union = 100 + 100 - 80 = 120 → IoU = 80 / 120 = 0.667.',
      ],
      result: 'Since IoU (0.67) > 0.50 suppression cutoff, keep higher-scoring Box A and suppress Box B.',
    },
    algorithmWalkthrough: [
      'Normalize grayscale patch luminance to resist lighting shifts.',
      'Slide multi-scale windows across spatial coordinates (x, y).',
      'Extract Haar/HOG structural descriptors and score via trained binary classifier.',
      'Threshold detections by τ and apply Non-Maximum Suppression (IoU) to output clean bounding boxes.',
    ],
    experimentId: 'face-pipeline-interactive',
    experimentTitle: 'Interactive Sliding Window, Feature Contrast & Threshold Detector',
    pythonCode: `def compute_iou(box_a, box_b):
    # box = (x1, y1, x2, y2)
    ix1, iy1 = max(box_a[0], box_b[0]), max(box_a[1], box_b[1])
    ix2, iy2 = min(box_a[2], box_b[2]), min(box_a[3], box_b[3])
    inter = max(0, ix2 - ix1) * max(0, iy2 - iy1)
    union = (box_a[2]-box_a[0])*(box_a[3]-box_a[1]) + (box_b[2]-box_b[0])*(box_b[3]-box_b[1]) - inter
    return inter / max(union, 1e-6)`,
    sklearnCode: `from skimage.feature import hog
from sklearn.svm import LinearSVC

# Classical HOG + LinearSVC patch classifier
features = [hog(patch, orientations=9, pixels_per_cell=(8, 8)) for patch in patches]
detector = LinearSVC(C=1.0).fit(features, labels)`,
    evaluationMetrics: ['Precision-Recall Curve', 'Detection IoU', 'False Positive Rate per Window'],
    resultInterpretation:
      'Lower thresholds capture partial/tilted faces (higher Recall) while firing false bounding boxes on textured backgrounds (lower Precision).',
    limitations: [
      'Hand-crafted Haar/HOG descriptors struggle under heavy occlusion or extreme out-of-plane rotation compared to modern CNN detectors.',
    ],
    assessmentQuestions: [
      {
        question: 'What role does Non-Maximum Suppression (NMS) play at the end of a sliding-window face detector?',
        options: [
          'It merges redundant overlapping positive boxes around the same face using IoU',
          'It increases image brightness contrast',
          'It converts RGB pixels into k-Means centroids',
          'It deletes training labels from disk',
        ],
        correctIndex: 0,
        explanation: 'NMS retains the highest-confidence bounding box and suppresses nearby overlapping duplicates above an IoU threshold.',
      },
    ],
  },
];
