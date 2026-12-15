export interface DatasetRecord {
  id: string;
  name: string;
  source: string;
  license: string;
  sampleSize: string;
  features: string[];
  targetVariable: string;
  preprocessingSummary: string;
  intendedExperiments: string[];
  sampleRows: Array<Record<string, string | number>>;
}

export interface PythonExampleItem {
  id: string;
  number: number;
  title: string;
  topicTag: string;
  executionNotice: string;
  inputSummary: string;
  expectedOutput: string;
  mathInterpretation: string;
  code: string;
}

export const REAL_DATASETS: DatasetRecord[] = [
  {
    id: 'palmer-penguins',
    name: 'Palmer Penguins Morphometrics Dataset',
    source: 'Gorman, Williams & Fraser (2014) — palmerpenguins Open Data / UCI Mirror',
    license: 'CC0 1.0 Public Domain',
    sampleSize: '344 penguins (333 complete after dropping 11 incomplete measurements)',
    features: [
      'bill_length_mm (continuous)',
      'bill_depth_mm (continuous)',
      'flipper_length_mm (continuous)',
      'body_mass_g (continuous)',
      'island (nominal: Biscoe, Dream, Torgersen)',
    ],
    targetVariable: 'species (Adelie, Chinstrap, Gentoo) — Multi-class Classification',
    preprocessingSummary:
      'Drop 11 rows missing morphometric values, one-hot encode island, and standardize continuous millimetric/gram features via StandardScaler inside CV pipeline.',
    intendedExperiments: [
      'kNN distance sensitivity before vs after StandardScaler',
      'Linear SVM margin separation (Gentoo vs Adelie)',
      'PCA 2D projection & explained variance across 4 morphometrics',
      'k-Means unsupervised species recovery (k = 3)',
    ],
    sampleRows: [
      { species: 'Adelie', bill_length_mm: 39.1, bill_depth_mm: 18.7, flipper_length_mm: 181, body_mass_g: 3750 },
      { species: 'Adelie', bill_length_mm: 39.5, bill_depth_mm: 17.4, flipper_length_mm: 186, body_mass_g: 3800 },
      { species: 'Gentoo', bill_length_mm: 46.1, bill_depth_mm: 13.2, flipper_length_mm: 211, body_mass_g: 4500 },
      { species: 'Gentoo', bill_length_mm: 50.0, bill_depth_mm: 16.3, flipper_length_mm: 230, body_mass_g: 5700 },
      { species: 'Chinstrap', bill_length_mm: 46.5, bill_depth_mm: 17.9, flipper_length_mm: 192, body_mass_g: 3500 },
    ],
  },
  {
    id: 'california-housing',
    name: 'California Housing Census Block Subset',
    source: 'Pace & Barry (1997) — StatLib / scikit-learn fetch_california_housing',
    license: 'Public Research Dataset (CC0 / Open Academic)',
    sampleSize: '20,640 block groups (interactive browser preview uses stratified 250-block subset)',
    features: [
      'MedInc (median income in $10k)',
      'HouseAge (median block house age)',
      'AveRooms (average rooms per household)',
      'AveBedrms (average bedrooms)',
      'Population / Latitude / Longitude',
    ],
    targetVariable: 'MedHouseVal ($100k median house value) — Supervised Regression',
    preprocessingSummary:
      'Clip extreme room-count outliers (>15 AveRooms), engineer BedroomRatio = AveBedrms / AveRooms, standardize features, and split 80/20.',
    intendedExperiments: [
      'OLS vs Ridge Linear Regression residual diagnostics (MAE / RMSE / R²)',
      'Decision Tree Regressor vs Random Forest variance reduction',
      'Feature Engineering workbench (interaction & ratio features)',
      'House Price Estimator digital artifact calibration',
    ],
    sampleRows: [
      { MedInc: 8.325, HouseAge: 41, AveRooms: 6.98, Latitude: 37.88, MedHouseVal: 4.526 },
      { MedInc: 7.257, HouseAge: 52, AveRooms: 8.29, Latitude: 37.85, MedHouseVal: 3.521 },
      { MedInc: 3.846, HouseAge: 52, AveRooms: 6.28, Latitude: 37.85, MedHouseVal: 3.422 },
      { MedInc: 2.080, HouseAge: 42, AveRooms: 4.29, Latitude: 37.84, MedHouseVal: 2.267 },
      { MedInc: 1.991, HouseAge: 50, AveRooms: 5.34, Latitude: 37.80, MedHouseVal: 1.469 },
    ],
  },
  {
    id: 'uci-sms-spam',
    name: 'UCI SMS Spam Collection Benchmark',
    source: 'Almeida & Hidalgo (2012) — UCI Machine Learning Repository',
    license: 'Open Academic Benchmark License',
    sampleSize: '5,574 English SMS messages (86.6% Ham, 13.4% Spam)',
    features: [
      'Tokenized unigram/bigram TF-IDF counts',
      'Message character length',
      'Digit & currency symbol presence',
    ],
    targetVariable: 'label (ham = 0, spam = 1) — Imbalanced Binary Text Classification',
    preprocessingSummary:
      'Lowercase normalization, strip punctuation, tokenize via CountVectorizer(stop_words="english"), and evaluate with StratifiedKFold + F1/Precision-Recall due to 13.4% positive class skew.',
    intendedExperiments: [
      'Multinomial Naive Bayes Laplace smoothing log-likelihood inspection',
      'Logistic Regression vs Linear SVM text boundary comparison',
      'Threshold tuning for Spam Precision vs Recall trade-offs',
      'Spam / News Classification digital artifact token inspector',
    ],
    sampleRows: [
      { label: 'ham', char_len: 49, text: 'Go until jurong point, crazy.. Available only in bugis' },
      { label: 'spam', char_len: 155, text: 'Free entry in 2 a wkly comp to win FA Cup final tkts' },
      { label: 'ham', char_len: 37, text: 'U dun say so early hor... U c already then say...' },
      { label: 'spam', char_len: 147, text: 'WINNER!! As a valued network customer you have been selected for cash prize' },
      { label: 'ham', char_len: 61, text: 'Project report review meeting scheduled for 3pm with team' },
    ],
  },
];

export const PYTHON_SKLEARN_EXAMPLES: PythonExampleItem[] = [
  {
    id: 'py-knn',
    number: 1,
    title: 'Pipeline + StandardScaler + k-Nearest Neighbors',
    topicTag: 'Topic 4 & 9 · kNN',
    executionNotice: 'Reference Python/Scikit-learn code (live interactive math executes in TypeScript engine in Topic 9 & Labs)',
    inputSummary: 'Iris / Penguins 4D numeric feature matrix X (150×4), n_neighbors = 5',
    expectedOutput: '5-Fold CV Accuracy ≈ 0.960 ± 0.025',
    mathInterpretation: 'StandardScaler guarantees equal unit variance before computing Euclidean distance ||x_q - x_i||_2.',
    code: `from sklearn.datasets import load_iris
from sklearn.model_selection import cross_val_score
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)
pipe = make_pipeline(StandardScaler(), KNeighborsClassifier(n_neighbors=5))
scores = cross_val_score(pipe, X, y, cv=5)
print(f"kNN 5-Fold Accuracy: {scores.mean():.3f} +/- {scores.std():.3f}")`,
  },
  {
    id: 'py-nb',
    number: 2,
    title: 'Multinomial Naive Bayes Spam Classifier with Laplace Smoothing',
    topicTag: 'Topic 10 · Naive Bayes',
    executionNotice: 'Reference Python/Scikit-learn code (live Naive Bayes token scorer runs in Artifact 4)',
    inputSummary: 'Raw text documents + binary labels (0=ham, 1=spam), smoothing alpha=1.0',
    expectedOutput: 'Predicted probabilities P(Spam|doc) > 0.90 on promotional texts',
    mathInterpretation: 'Adds α=1 pseudo-count to every vocabulary token to prevent zero conditional probabilities.',
    code: `from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

docs = ["free cash prize offer", "project report meeting review", "win urgent bonus click"]
labels = [1, 0, 1]
clf = make_pipeline(CountVectorizer(), MultinomialNB(alpha=1.0)).fit(docs, labels)
print("Spam prob:", clf.predict_proba(["urgent cash meeting"])[:, 1])`,
  },
  {
    id: 'py-ols-ridge',
    number: 3,
    title: 'Ordinary Least Squares & Ridge Regression Evaluation',
    topicTag: 'Topic 11 · Linear Regression',
    executionNotice: 'Reference Python/Scikit-learn code (live OLS + GD simulator runs in Topic 11 & Labs)',
    inputSummary: 'California Housing numeric features (80/20 split), alpha = 1.0',
    expectedOutput: 'RMSE ≈ 0.72 ($72k), R² ≈ 0.60',
    mathInterpretation: 'Ridge adds λ||w||_2² to stabilize correlated columns (AveRooms vs AveBedrms).',
    code: `from sklearn.datasets import fetch_california_housing
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import Ridge
from sklearn.pipeline import make_pipeline
from sklearn.metrics import root_mean_squared_error, r2_score

X, y = fetch_california_housing(return_X_y=True)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42)
model = make_pipeline(StandardScaler(), Ridge(alpha=1.0)).fit(X_tr, y_tr)
pred = model.predict(X_te)
print("RMSE:", round(root_mean_squared_error(y_te, pred), 3), "R2:", round(r2_score(y_te, pred), 3))`,
  },
  {
    id: 'py-logistic',
    number: 4,
    title: 'Logistic Regression & Custom Probability Threshold Tuning',
    topicTag: 'Topic 12 · Logistic Regression',
    executionNotice: 'Reference Python/Scikit-learn code (live Logistic Boundary simulator runs in Topic 12)',
    inputSummary: 'Binary classification probabilities + custom threshold τ = 0.65',
    expectedOutput: 'Higher Precision with slightly lower Recall vs τ = 0.50',
    mathInterpretation: 'Threshold τ shifts classification boundary along iso-probability contour σ(w^T x + b) = τ.',
    code: `from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_score, recall_score

clf = LogisticRegression(C=1.0).fit(X_train, y_train)
probs = clf.predict_proba(X_test)[:, 1]
preds_65 = (probs >= 0.65).astype(int)
print("Precision @0.65:", precision_score(y_test, preds_65))
print("Recall @0.65:", recall_score(y_test, preds_65))`,
  },
  {
    id: 'py-svm',
    number: 5,
    title: 'Soft-Margin RBF Support Vector Machine & Support Vector Inspection',
    topicTag: 'Topic 13 · SVM',
    executionNotice: 'Reference Python/Scikit-learn code (live 2D & 3D SVM margin explorers run in Labs)',
    inputSummary: 'Scaled 2D/multi-feature dataset, C = 1.0, gamma = "scale"',
    expectedOutput: 'Classifies non-linear arcs while reporting support_vectors_.shape[0]',
    mathInterpretation: 'Only training instances with non-zero dual multipliers α_i > 0 remain support vectors.',
    code: `from sklearn.svm import SVC
from sklearn.preprocessing import StandardScaler

scaler = StandardScaler().fit(X_train)
svm = SVC(kernel="rbf", C=1.0, gamma="scale").fit(scaler.transform(X_train), y_train)
print("Support vectors per class:", svm.n_support_)`,
  },
  {
    id: 'py-tree',
    number: 6,
    title: 'Decision Tree Classifier with Gini Criterion & Rule Export',
    topicTag: 'Topic 14 · Decision Trees',
    executionNotice: 'Reference Python/Scikit-learn code (live Gini/Entropy splitter runs in Topic 14)',
    inputSummary: 'Tabular features, criterion="gini", max_depth=3',
    expectedOutput: 'Readable ASCII IF-ELSE rule tree + feature importances',
    mathInterpretation: 'Greedy threshold selection maximizes weighted Gini impurity drop at each node.',
    code: `from sklearn.tree import DecisionTreeClassifier, export_text

tree = DecisionTreeClassifier(criterion="gini", max_depth=3, random_state=42)
tree.fit(X_train, y_train)
print(export_text(tree, feature_names=feature_names))`,
  },
  {
    id: 'py-rf',
    number: 7,
    title: 'Random Forest Ensemble with Out-of-Bag (OOB) Validation',
    topicTag: 'Topic 15 · Random Forests',
    executionNotice: 'Reference Python/Scikit-learn code (live bootstrap voting ensemble runs in Topic 15)',
    inputSummary: 'n_estimators=100, oob_score=True, max_features="sqrt"',
    expectedOutput: 'OOB Accuracy ≥ single tree accuracy with lower fold variance',
    mathInterpretation: 'Bootstrap subsampling + √d feature selection lowers correlation ρ across ensemble trees.',
    code: `from sklearn.ensemble import RandomForestClassifier

rf = RandomForestClassifier(n_estimators=100, max_depth=6, oob_score=True, random_state=42)
rf.fit(X_train, y_train)
print("OOB Score:", round(rf.oob_score_, 4))`,
  },
  {
    id: 'py-pca',
    number: 8,
    title: 'PCA Covariance Compression & Scree Explained Variance',
    topicTag: 'Topic 16 · PCA',
    executionNotice: 'Reference Python/Scikit-learn code (live 2D & 3D PCA eigen-calculators run in Labs)',
    inputSummary: 'Standardized multi-feature matrix X, target variance retention or n_components=2',
    expectedOutput: 'Cumulative explained variance ratio across top PCs',
    mathInterpretation: 'Eigenvalues λ_j quantify variance retained along each orthogonal principal eigenvector v_j.',
    code: `from sklearn.decomposition import PCA
from sklearn.preprocessing import StandardScaler

X_scaled = StandardScaler().fit_transform(X)
pca = PCA(n_components=2).fit(X_scaled)
print("Explained ratio:", pca.explained_variance_ratio_)
print("Cumulative 2D variance:", pca.explained_variance_ratio_.sum())`,
  },
  {
    id: 'py-manifold',
    number: 9,
    title: 'Swiss Roll Unfolding: MDS vs Isomap vs LLE',
    topicTag: 'Topic 17 · Manifold Learning',
    executionNotice: 'Reference Python/Scikit-learn code (live 3D Swiss Roll + 2D unrolling runs in Three.js Labs)',
    inputSummary: 'Swiss Roll 3D coordinates (1000×3), n_neighbors = 12',
    expectedOutput: 'Isomap & LLE recover smooth 2D ribbon unrolling; MDS flattens Euclidean projection',
    mathInterpretation: 'Geodesic graph distances in Isomap preserve arc length along the curved surface.',
    code: `from sklearn.datasets import make_swiss_roll
from sklearn.manifold import Isomap, LocallyLinearEmbedding

X_3d, t = make_swiss_roll(n_samples=600, noise=0.1, random_state=42)
Z_iso = Isomap(n_neighbors=12, n_components=2).fit_transform(X_3d)
Z_lle = LocallyLinearEmbedding(n_neighbors=12, n_components=2).fit_transform(X_3d)`,
  },
  {
    id: 'py-kmeans',
    number: 10,
    title: 'k-Means Elbow Search & Silhouette Score Evaluation',
    topicTag: 'Topic 18 · k-Means',
    executionNotice: 'Reference Python/Scikit-learn code (live Lloyd step simulator runs in Labs & Artifact 2)',
    inputSummary: 'Standardized customer features, sweep k ∈ {2, 3, 4, 5, 6}',
    expectedOutput: 'Inertia decreases monotonically while Silhouette peaks at true natural cluster count k*',
    mathInterpretation: 'Silhouette compares mean intra-cluster distance a(i) against nearest neighboring cluster b(i).',
    code: `from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

for k in range(2, 7):
    km = KMeans(n_clusters=k, n_init=10, random_state=42).fit(X_scaled)
    sil = silhouette_score(X_scaled, km.labels_)
    print(f"k={k} -> Inertia={km.inertia_:.1f}, Silhouette={sil:.3f}")`,
  },
  {
    id: 'py-face-pipeline',
    number: 11,
    title: 'Sliding Window HOG + LinearSVC Face Patch Pipeline',
    topicTag: 'Topic 19 · Face Detection',
    executionNotice: 'Reference Python/Scikit-learn code (live Haar sliding window detector runs in Topic 19)',
    inputSummary: 'Normalized 64×64 grayscale candidate patches + IoU Non-Maximum Suppression',
    expectedOutput: 'Filtered face bounding boxes above score threshold τ',
    mathInterpretation: 'Combines oriented edge histogram descriptors with maximum-margin SVM scoring and IoU NMS.',
    code: `from skimage.feature import hog
from sklearn.svm import LinearSVC

# Extract 9-bin HOG vectors per patch and train detector
X_hog = [hog(patch, orientations=9, pixels_per_cell=(8, 8)) for patch in patches]
clf = LinearSVC(C=1.0).fit(X_hog, y_is_face)
scores = clf.decision_function(candidate_hog_windows)`,
  },
];
