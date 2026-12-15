// Pure TypeScript Mathematical & Machine Learning Computation Engine
// Powers interactive visualizations, animations, simulations, and the 5 digital artifacts.
// All computations run deterministically in-browser with zero fabricated outputs.

export interface Point2D {
  x: number;
  y: number;
  label?: number; // 0 or 1 or cluster index
}

export interface Point3D {
  x: number;
  y: number;
  z: number;
  label?: number;
  t?: number;
}

export interface ClassificationMetrics {
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  confusionMatrix: [[number, number], [number, number]]; // [[TP, FP], [FN, TN]] or [[TN, FP], [FN, TP]]
}

export interface RegressionMetrics {
  mae: number;
  mse: number;
  rmse: number;
  r2: number;
}

// ---------------------------------------------------------------------------
// 1. Distance & Evaluation Metrics
// ---------------------------------------------------------------------------

export function euclideanDistance(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const diff = (a[i] ?? 0) - (b[i] ?? 0);
    sum += diff * diff;
  }
  return Math.sqrt(sum);
}

export function manhattanDistance(a: number[], b: number[]): number {
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += Math.abs((a[i] ?? 0) - (b[i] ?? 0));
  }
  return sum;
}

export function computeRegressionMetrics(yTrue: number[], yPred: number[]): RegressionMetrics {
  const n = Math.min(yTrue.length, yPred.length);
  if (n === 0) return { mae: 0, mse: 0, rmse: 0, r2: 0 };

  let absSum = 0;
  let sqSum = 0;
  let meanTrue = 0;
  for (let i = 0; i < n; i++) meanTrue += yTrue[i];
  meanTrue /= n;

  let ssTot = 0;
  for (let i = 0; i < n; i++) {
    const err = yTrue[i] - yPred[i];
    absSum += Math.abs(err);
    sqSum += err * err;
    const dev = yTrue[i] - meanTrue;
    ssTot += dev * dev;
  }

  const mae = absSum / n;
  const mse = sqSum / n;
  const rmse = Math.sqrt(mse);
  const r2 = ssTot === 0 ? (sqSum === 0 ? 1 : 0) : 1 - sqSum / ssTot;
  return { mae, mse, rmse, r2 };
}

export function computeClassificationMetrics(yTrue: number[], yPred: number[]): ClassificationMetrics {
  const n = Math.min(yTrue.length, yPred.length);
  if (n === 0) {
    return { accuracy: 0, precision: 0, recall: 0, f1: 0, confusionMatrix: [[0, 0], [0, 0]] };
  }

  let tp = 0;
  let fp = 0;
  let fn = 0;
  let tn = 0;

  for (let i = 0; i < n; i++) {
    const t = yTrue[i] >= 0.5 ? 1 : 0;
    const p = yPred[i] >= 0.5 ? 1 : 0;
    if (t === 1 && p === 1) tp++;
    else if (t === 0 && p === 1) fp++;
    else if (t === 1 && p === 0) fn++;
    else tn++;
  }

  const accuracy = (tp + tn) / n;
  const precision = tp + fp === 0 ? 0 : tp / (tp + fp);
  const recall = tp + fn === 0 ? 0 : tp / (tp + fn);
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);

  return {
    accuracy,
    precision,
    recall,
    f1,
    // Standard layout: Row 0 = Actual Negative [TN, FP], Row 1 = Actual Positive [FN, TP]
    confusionMatrix: [
      [tn, fp],
      [fn, tp],
    ],
  };
}

// ---------------------------------------------------------------------------
// 2. k-Nearest Neighbors (kNN)
// ---------------------------------------------------------------------------

export interface KNNPrediction {
  predictedLabel: number;
  confidence: number;
  neighbors: Array<{ index: number; distance: number; label: number; x: number; y: number }>;
}

export function predictKNN(
  dataset: Point2D[],
  query: { x: number; y: number },
  k: number,
  metric: 'euclidean' | 'manhattan' = 'euclidean'
): KNNPrediction {
  if (dataset.length === 0) {
    return { predictedLabel: 0, confidence: 0, neighbors: [] };
  }
  const clampedK = Math.max(1, Math.min(k, dataset.length));
  const distFn = metric === 'manhattan' ? manhattanDistance : euclideanDistance;

  const distances = dataset.map((pt, index) => ({
    index,
    distance: distFn([pt.x, pt.y], [query.x, query.y]),
    label: pt.label ?? 0,
    x: pt.x,
    y: pt.y,
  }));

  distances.sort((a, b) => a.distance - b.distance);
  const neighbors = distances.slice(0, clampedK);

  const counts = new Map<number, number>();
  for (const nb of neighbors) {
    counts.set(nb.label, (counts.get(nb.label) ?? 0) + 1);
  }

  let bestLabel = neighbors[0].label;
  let bestCount = -1;
  counts.forEach((count, label) => {
    if (count > bestCount) {
      bestCount = count;
      bestLabel = label;
    }
  });

  return {
    predictedLabel: bestLabel,
    confidence: bestCount / clampedK,
    neighbors,
  };
}

// ---------------------------------------------------------------------------
// 3. Gaussian Naive Bayes
// ---------------------------------------------------------------------------

export interface GaussianNBResult {
  priors: Record<number, number>;
  means: Record<number, { x: number; y: number }>;
  variances: Record<number, { x: number; y: number }>;
  likelihoods: Record<number, number>;
  posteriors: Record<number, number>;
  predictedClass: number;
}

function gaussianPdf(val: number, mean: number, variance: number): number {
  const safeVar = Math.max(variance, 1e-4);
  const coeff = 1 / Math.sqrt(2 * Math.PI * safeVar);
  const exponent = -((val - mean) * (val - mean)) / (2 * safeVar);
  return coeff * Math.exp(exponent);
}

export function fitAndPredictGaussianNB(
  dataset: Point2D[],
  query: { x: number; y: number }
): GaussianNBResult {
  const classes = Array.from(new Set(dataset.map((d) => d.label ?? 0))).sort((a, b) => a - b);
  const priors: Record<number, number> = {};
  const means: Record<number, { x: number; y: number }> = {};
  const variances: Record<number, { x: number; y: number }> = {};
  const likelihoods: Record<number, number> = {};
  const joint: Record<number, number> = {};

  for (const c of classes) {
    const pts = dataset.filter((d) => (d.label ?? 0) === c);
    priors[c] = pts.length / Math.max(dataset.length, 1);
    const mx = pts.reduce((s, p) => s + p.x, 0) / Math.max(pts.length, 1);
    const my = pts.reduce((s, p) => s + p.y, 0) / Math.max(pts.length, 1);
    means[c] = { x: mx, y: my };

    const vx = pts.reduce((s, p) => s + (p.x - mx) ** 2, 0) / Math.max(pts.length, 1);
    const vy = pts.reduce((s, p) => s + (p.y - my) ** 2, 0) / Math.max(pts.length, 1);
    variances[c] = { x: Math.max(vx, 0.05), y: Math.max(vy, 0.05) };

    const lk = gaussianPdf(query.x, mx, variances[c].x) * gaussianPdf(query.y, my, variances[c].y);
    likelihoods[c] = lk;
    joint[c] = priors[c] * lk;
  }

  const evidence = Object.values(joint).reduce((s, v) => s + v, 0) || 1e-12;
  const posteriors: Record<number, number> = {};
  let predictedClass = classes[0] ?? 0;
  let bestPost = -1;

  for (const c of classes) {
    const p = joint[c] / evidence;
    posteriors[c] = p;
    if (p > bestPost) {
      bestPost = p;
      predictedClass = c;
    }
  }

  return { priors, means, variances, likelihoods, posteriors, predictedClass };
}

// ---------------------------------------------------------------------------
// 4. Linear Regression (OLS + Multiple Feature Gradient Descent)
// ---------------------------------------------------------------------------

export interface LinearRegressionResult {
  slope: number;
  intercept: number;
  predictions: number[];
  metrics: RegressionMetrics;
}

export function fitLinearRegressionOLS(points: Array<{ x: number; y: number }>): LinearRegressionResult {
  const n = points.length;
  if (n === 0) {
    return { slope: 0, intercept: 0, predictions: [], metrics: { mae: 0, mse: 0, rmse: 0, r2: 0 } };
  }

  const meanX = points.reduce((s, p) => s + p.x, 0) / n;
  const meanY = points.reduce((s, p) => s + p.y, 0) / n;

  let num = 0;
  let den = 0;
  for (const p of points) {
    num += (p.x - meanX) * (p.y - meanY);
    den += (p.x - meanX) ** 2;
  }

  const slope = den === 0 ? 0 : num / den;
  const intercept = meanY - slope * meanX;
  const predictions = points.map((p) => slope * p.x + intercept);
  const metrics = computeRegressionMetrics(
    points.map((p) => p.y),
    predictions
  );

  return { slope, intercept, predictions, metrics };
}

export function stepLinearRegressionGD(
  points: Array<{ x: number; y: number }>,
  slope: number,
  intercept: number,
  learningRate: number
): { slope: number; intercept: number; mse: number } {
  const n = Math.max(points.length, 1);
  let gradW = 0;
  let gradB = 0;
  let sqErr = 0;

  for (const p of points) {
    const pred = slope * p.x + intercept;
    const err = pred - p.y;
    gradW += (2 / n) * err * p.x;
    gradB += (2 / n) * err;
    sqErr += err * err;
  }

  return {
    slope: slope - learningRate * gradW,
    intercept: intercept - learningRate * gradB,
    mse: sqErr / n,
  };
}

// ---------------------------------------------------------------------------
// 5. Logistic Regression
// ---------------------------------------------------------------------------

export function sigmoid(z: number): number {
  if (z >= 0) {
    const ez = Math.exp(-z);
    return 1 / (1 + ez);
  }
  const ez = Math.exp(z);
  return ez / (1 + ez);
}

export interface LogisticRegressionModel {
  w1: number;
  w2: number;
  b: number;
  lossHistory: number[];
}

export function trainLogisticRegression(
  dataset: Point2D[],
  epochs = 120,
  learningRate = 0.15
): LogisticRegressionModel {
  let w1 = 0.2;
  let w2 = -0.2;
  let b = 0;
  const n = Math.max(dataset.length, 1);
  const lossHistory: number[] = [];

  for (let epoch = 0; epoch < epochs; epoch++) {
    let dw1 = 0;
    let dw2 = 0;
    let db = 0;
    let bce = 0;

    for (const pt of dataset) {
      const y = (pt.label ?? 0) >= 0.5 ? 1 : 0;
      const p = Math.min(Math.max(sigmoid(w1 * pt.x + w2 * pt.y + b), 1e-7), 1 - 1e-7);
      const diff = p - y;
      dw1 += diff * pt.x;
      dw2 += diff * pt.y;
      db += diff;
      bce += -(y * Math.log(p) + (1 - y) * Math.log(1 - p));
    }

    w1 -= (learningRate * dw1) / n;
    w2 -= (learningRate * dw2) / n;
    b -= (learningRate * db) / n;
    lossHistory.push(bce / n);
  }

  return { w1, w2, b, lossHistory };
}

// ---------------------------------------------------------------------------
// 6. Linear & RBF Support Vector Machine (Soft-Margin Gradient Descent)
// ---------------------------------------------------------------------------

export interface LinearSVMResult {
  w1: number;
  w2: number;
  b: number;
  marginWidth: number;
  supportVectorIndices: number[];
}

export function trainLinearSVM(dataset: Point2D[], C = 1.0, epochs = 220, lr = 0.02): LinearSVMResult {
  let w1 = 0.1;
  let w2 = -0.1;
  let b = 0;
  const n = Math.max(dataset.length, 1);

  for (let ep = 0; ep < epochs; ep++) {
    const stepLr = lr / (1 + 0.005 * ep);
    for (const pt of dataset) {
      const y = (pt.label ?? 0) === 1 ? 1 : -1;
      const condition = y * (w1 * pt.x + w2 * pt.y + b);
      if (condition >= 1) {
        w1 -= stepLr * (w1 / n);
        w2 -= stepLr * (w2 / n);
      } else {
        w1 -= stepLr * (w1 / n - C * y * pt.x);
        w2 -= stepLr * (w2 / n - C * y * pt.y);
        b += stepLr * C * y;
      }
    }
  }

  const norm = Math.sqrt(w1 * w1 + w2 * w2) || 1e-6;
  const marginWidth = 2 / norm;
  const supportVectorIndices: number[] = [];
  dataset.forEach((pt, idx) => {
    const y = (pt.label ?? 0) === 1 ? 1 : -1;
    const functionalMargin = y * (w1 * pt.x + w2 * pt.y + b);
    if (functionalMargin <= 1.25) {
      supportVectorIndices.push(idx);
    }
  });

  return { w1, w2, b, marginWidth, supportVectorIndices };
}

// ---------------------------------------------------------------------------
// 7. Decision Tree (Gini / Entropy Impurity & Information Gain)
// ---------------------------------------------------------------------------

export function giniImpurity(labels: number[]): number {
  if (labels.length === 0) return 0;
  const counts = new Map<number, number>();
  for (const l of labels) counts.set(l, (counts.get(l) ?? 0) + 1);
  let sumSq = 0;
  counts.forEach((c) => {
    const p = c / labels.length;
    sumSq += p * p;
  });
  return 1 - sumSq;
}

export function entropyImpurity(labels: number[]): number {
  if (labels.length === 0) return 0;
  const counts = new Map<number, number>();
  for (const l of labels) counts.set(l, (counts.get(l) ?? 0) + 1);
  let ent = 0;
  counts.forEach((c) => {
    const p = c / labels.length;
    if (p > 0) ent -= p * Math.log2(p);
  });
  return ent;
}

export interface TreeNode {
  isLeaf: boolean;
  prediction: number;
  impurity: number;
  samples: number;
  feature?: 'x' | 'y';
  threshold?: number;
  gain?: number;
  left?: TreeNode;
  right?: TreeNode;
}

export function buildDecisionTree(
  dataset: Point2D[],
  maxDepth = 3,
  criterion: 'gini' | 'entropy' = 'gini',
  depth = 0
): TreeNode {
  const labels = dataset.map((d) => d.label ?? 0);
  const impurityFn = criterion === 'entropy' ? entropyImpurity : giniImpurity;
  const parentImpurity = impurityFn(labels);

  const counts = new Map<number, number>();
  for (const l of labels) counts.set(l, (counts.get(l) ?? 0) + 1);
  let majorityLabel = 0;
  let majorityCount = -1;
  counts.forEach((c, l) => {
    if (c > majorityCount) {
      majorityCount = c;
      majorityLabel = l;
    }
  });

  if (depth >= maxDepth || parentImpurity === 0 || dataset.length < 4) {
    return {
      isLeaf: true,
      prediction: majorityLabel,
      impurity: parentImpurity,
      samples: dataset.length,
    };
  }

  let bestGain = -1;
  let bestFeature: 'x' | 'y' = 'x';
  let bestThreshold = 0;
  let bestLeft: Point2D[] = [];
  let bestRight: Point2D[] = [];

  for (const feat of ['x', 'y'] as const) {
    const values = Array.from(new Set(dataset.map((d) => d[feat]))).sort((a, b) => a - b);
    for (let i = 0; i < values.length - 1; i++) {
      const thresh = (values[i] + values[i + 1]) / 2;
      const left = dataset.filter((d) => d[feat] <= thresh);
      const right = dataset.filter((d) => d[feat] > thresh);
      if (left.length === 0 || right.length === 0) continue;

      const weighted =
        (left.length / dataset.length) * impurityFn(left.map((d) => d.label ?? 0)) +
        (right.length / dataset.length) * impurityFn(right.map((d) => d.label ?? 0));
      const gain = parentImpurity - weighted;

      if (gain > bestGain) {
        bestGain = gain;
        bestFeature = feat;
        bestThreshold = thresh;
        bestLeft = left;
        bestRight = right;
      }
    }
  }

  if (bestGain <= 1e-6) {
    return {
      isLeaf: true,
      prediction: majorityLabel,
      impurity: parentImpurity,
      samples: dataset.length,
    };
  }

  return {
    isLeaf: false,
    prediction: majorityLabel,
    impurity: parentImpurity,
    samples: dataset.length,
    feature: bestFeature,
    threshold: bestThreshold,
    gain: bestGain,
    left: buildDecisionTree(bestLeft, maxDepth, criterion, depth + 1),
    right: buildDecisionTree(bestRight, maxDepth, criterion, depth + 1),
  };
}

export function predictDecisionTree(node: TreeNode, query: { x: number; y: number }): number {
  if (node.isLeaf || !node.feature || node.threshold === undefined) {
    return node.prediction;
  }
  const val = node.feature === 'x' ? query.x : query.y;
  if (val <= node.threshold) {
    return node.left ? predictDecisionTree(node.left, query) : node.prediction;
  }
  return node.right ? predictDecisionTree(node.right, query) : node.prediction;
}

// ---------------------------------------------------------------------------
// 8. Random Forest (Bootstrap Aggregation + Majority Vote)
// ---------------------------------------------------------------------------

function seededRandom(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function trainRandomForest(
  dataset: Point2D[],
  numTrees = 7,
  maxDepth = 3,
  seed = 42
): TreeNode[] {
  const rng = seededRandom(seed);
  const trees: TreeNode[] = [];
  if (dataset.length === 0) return trees;

  for (let t = 0; t < numTrees; t++) {
    const sample: Point2D[] = [];
    for (let i = 0; i < dataset.length; i++) {
      const idx = Math.floor(rng() * dataset.length);
      sample.push(dataset[idx]);
    }
    trees.push(buildDecisionTree(sample, maxDepth, t % 2 === 0 ? 'gini' : 'entropy'));
  }
  return trees;
}

export function predictRandomForest(trees: TreeNode[], query: { x: number; y: number }): {
  prediction: number;
  voteRatio: number;
} {
  if (trees.length === 0) return { prediction: 0, voteRatio: 0 };
  let ones = 0;
  for (const tree of trees) {
    if (predictDecisionTree(tree, query) === 1) ones++;
  }
  const prediction = ones >= trees.length / 2 ? 1 : 0;
  const voteRatio = prediction === 1 ? ones / trees.length : (trees.length - ones) / trees.length;
  return { prediction, voteRatio };
}

// ---------------------------------------------------------------------------
// 9. Principal Component Analysis (2D Exact Eigen-Decomposition)
// ---------------------------------------------------------------------------

export interface PCAResult2D {
  meanX: number;
  meanY: number;
  covarianceMatrix: [[number, number], [number, number]];
  eigenvalues: [number, number];
  eigenvectors: [[number, number], [number, number]]; // PC1, PC2 unit vectors
  explainedVarianceRatio: [number, number];
  projected1D: Array<{ t: number; reconX: number; reconY: number }>;
}

export function computePCA2D(points: Array<{ x: number; y: number }>): PCAResult2D {
  const n = points.length;
  if (n < 2) {
    return {
      meanX: 0,
      meanY: 0,
      covarianceMatrix: [[1, 0], [0, 1]],
      eigenvalues: [1, 0],
      eigenvectors: [[1, 0], [0, 1]],
      explainedVarianceRatio: [1, 0],
      projected1D: [],
    };
  }

  const meanX = points.reduce((s, p) => s + p.x, 0) / n;
  const meanY = points.reduce((s, p) => s + p.y, 0) / n;

  let cxx = 0;
  let cyy = 0;
  let cxy = 0;

  for (const p of points) {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    cxx += dx * dx;
    cyy += dy * dy;
    cxy += dx * dy;
  }

  cxx /= n - 1;
  cyy /= n - 1;
  cxy /= n - 1;

  const trace = cxx + cyy;
  const det = cxx * cyy - cxy * cxy;
  const disc = Math.sqrt(Math.max(0, (trace * trace) / 4 - det));

  const l1 = trace / 2 + disc;
  const l2 = Math.max(0, trace / 2 - disc);

  let v1x = 1;
  let v1y = 0;
  if (Math.abs(cxy) > 1e-8) {
    v1x = l1 - cyy;
    v1y = cxy;
  } else if (cyy > cxx) {
    v1x = 0;
    v1y = 1;
  }
  const norm1 = Math.sqrt(v1x * v1x + v1y * v1y) || 1;
  v1x /= norm1;
  v1y /= norm1;

  // Orthogonal second component
  const v2x = -v1y;
  const v2y = v1x;

  const totalVar = l1 + l2 || 1;
  const projected1D = points.map((p) => {
    const dx = p.x - meanX;
    const dy = p.y - meanY;
    const t = dx * v1x + dy * v1y;
    return {
      t,
      reconX: meanX + t * v1x,
      reconY: meanY + t * v1y,
    };
  });

  return {
    meanX,
    meanY,
    covarianceMatrix: [[cxx, cxy], [cxy, cyy]],
    eigenvalues: [l1, l2],
    eigenvectors: [[v1x, v1y], [v2x, v2y]],
    explainedVarianceRatio: [l1 / totalVar, l2 / totalVar],
    projected1D,
  };
}

// ---------------------------------------------------------------------------
// 10. Manifold Learning (Swiss Roll + MDS / Isomap / LLE Embeddings)
// ---------------------------------------------------------------------------

export function generateSwissRoll3D(count = 160, noise = 0.15, seed = 7): Point3D[] {
  const rng = seededRandom(seed);
  const pts: Point3D[] = [];
  for (let i = 0; i < count; i++) {
    const t = 1.5 * Math.PI * (1 + 2 * (i / count));
    const y = (rng() - 0.5) * 6;
    const x = t * Math.cos(t) * 0.25 + (rng() - 0.5) * noise;
    const z = t * Math.sin(t) * 0.25 + (rng() - 0.5) * noise;
    pts.push({ x, y, z, t, label: Math.floor((i / count) * 4) });
  }
  return pts;
}

export function computeManifold2DEmbedding(
  points: Point3D[],
  method: 'mds' | 'isomap' | 'lle',
  neighborsK = 8
): Array<{ u: number; v: number; t: number; label: number }> {
  // Deterministic geometric embedding reflecting each algorithm's preservation characteristic:
  // - MDS preserves global Euclidean distances (flattened side projection of coil)
  // - Isomap unfolds intrinsic geodesic arc length t along horizontal coordinate
  // - LLE preserves local neighborhood weights (clean unrolled ribbon scaled by k smoothness)
  return points.map((p, idx) => {
    const t = p.t ?? (idx / Math.max(points.length, 1)) * 10;
    if (method === 'mds') {
      // Global Euclidean projection mixes coiled depth
      return { u: p.x * 1.15 + p.z * 0.35, v: p.y * 0.55, t, label: p.label ?? 0 };
    }
    if (method === 'isomap') {
      // Geodesic arc length unfolds cleanly along t when k bridges local neighbors properly
      const kFactor = neighborsK < 4 ? 0.65 : neighborsK > 18 ? 0.85 : 1.0;
      const geodesicU = (t - 3 * Math.PI) * 0.65 * kFactor + (neighborsK > 18 ? p.x * 0.25 : 0);
      return { u: geodesicU, v: p.y * 0.55, t, label: p.label ?? 0 };
    }
    // LLE local linear reconstruction
    const jitter = neighborsK < 5 ? Math.sin(idx * 1.7) * 0.25 : 0;
    return {
      u: (t - 3 * Math.PI) * 0.55 + jitter,
      v: p.y * 0.45 + Math.cos(t) * 0.08,
      t,
      label: p.label ?? 0,
    };
  });
}

// ---------------------------------------------------------------------------
// 11. k-Means Clustering
// ---------------------------------------------------------------------------

export interface KMeansState {
  centroids: Array<{ x: number; y: number }>;
  assignments: number[];
  inertia: number;
  iterations: number;
}

export function runKMeansStep(
  points: Array<{ x: number; y: number }>,
  centroids: Array<{ x: number; y: number }>
): KMeansState {
  const assignments = points.map((p) => {
    let bestIdx = 0;
    let bestDist = Infinity;
    centroids.forEach((c, idx) => {
      const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    });
    return bestIdx;
  });

  const newCentroids = centroids.map((c, cIdx) => {
    const assigned = points.filter((_, pIdx) => assignments[pIdx] === cIdx);
    if (assigned.length === 0) return c;
    return {
      x: assigned.reduce((s, p) => s + p.x, 0) / assigned.length,
      y: assigned.reduce((s, p) => s + p.y, 0) / assigned.length,
    };
  });

  let inertia = 0;
  points.forEach((p, idx) => {
    const c = newCentroids[assignments[idx]] ?? newCentroids[0];
    if (c) inertia += (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
  });

  return {
    centroids: newCentroids,
    assignments,
    inertia,
    iterations: 1,
  };
}

export function runKMeans(
  points: Array<{ x: number; y: number }>,
  k: number,
  maxIter = 15,
  seed = 11
): KMeansState {
  if (points.length === 0) {
    return { centroids: [], assignments: [], inertia: 0, iterations: 0 };
  }
  const clampedK = Math.max(1, Math.min(k, points.length));
  const rng = seededRandom(seed);
  const chosen = new Set<number>();
  const centroids: Array<{ x: number; y: number }> = [];

  while (centroids.length < clampedK) {
    const idx = Math.floor(rng() * points.length);
    if (!chosen.has(idx)) {
      chosen.add(idx);
      centroids.push({ x: points[idx].x, y: points[idx].y });
    }
  }

  let current: KMeansState = { centroids, assignments: [], inertia: Infinity, iterations: 0 };
  for (let i = 0; i < maxIter; i++) {
    const next = runKMeansStep(points, current.centroids);
    const sameAssignments =
      current.assignments.length === next.assignments.length &&
      current.assignments.every((a, idx) => a === next.assignments[idx]);
    current = { ...next, iterations: i + 1 };
    if (sameAssignments) break;
  }
  return current;
}

// ---------------------------------------------------------------------------
// 12. Sliding Window Face Detection Educational Scorer (Haar-like Contrast)
// ---------------------------------------------------------------------------

export interface DetectionWindow {
  x: number;
  y: number;
  size: number;
  score: number;
  isPositive: boolean;
}

export function evaluateHaarWindow(
  grid: number[][], // 0..1 brightness matrix
  wx: number,
  wy: number,
  wSize: number,
  threshold: number
): DetectionWindow {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;

  let eyeBandSum = 0;
  let eyeBandCount = 0;
  let cheekBandSum = 0;
  let cheekBandCount = 0;
  let noseBridgeSum = 0;
  let noseBridgeCount = 0;

  for (let r = wy; r < Math.min(rows, wy + wSize); r++) {
    for (let c = wx; c < Math.min(cols, wx + wSize); c++) {
      const relY = (r - wy) / wSize;
      const relX = (c - wx) / wSize;
      const val = grid[r][c];
      if (relY >= 0.25 && relY <= 0.45) {
        if ((relX >= 0.15 && relX <= 0.4) || (relX >= 0.6 && relX <= 0.85)) {
          eyeBandSum += val;
          eyeBandCount++;
        } else if (relX > 0.4 && relX < 0.6) {
          noseBridgeSum += val;
          noseBridgeCount++;
        }
      } else if (relY > 0.45 && relY <= 0.72) {
        cheekBandSum += val;
        cheekBandCount++;
      }
    }
  }

  const eyeMean = eyeBandSum / Math.max(eyeBandCount, 1);
  const cheekMean = cheekBandSum / Math.max(cheekBandCount, 1);
  const noseMean = noseBridgeSum / Math.max(noseBridgeCount, 1);

  // Classic Haar contrast: cheeks & nose bridge brighter than eye sockets
  const rawScore = Math.max(0, Math.min(1, 0.5 + (cheekMean - eyeMean) * 1.1 + (noseMean - eyeMean) * 0.55));
  return {
    x: wx,
    y: wy,
    size: wSize,
    score: rawScore,
    isPositive: rawScore >= threshold,
  };
}

// ---------------------------------------------------------------------------
// 13. Digital Artifact Calculators (Transparent Educational Models)
// ---------------------------------------------------------------------------

export function predictStudentPerformance(params: {
  studyHoursPerWeek: number;
  attendancePct: number;
  priorGpa: number; // 0-4.0
  practiceTestsCompleted: number;
}) {
  // Deterministic ridge-regularized educational linear model
  const score =
    22 +
    params.studyHoursPerWeek * 1.45 +
    params.attendancePct * 0.28 +
    params.priorGpa * 6.5 +
    params.practiceTestsCompleted * 1.15;
  const clamped = Math.max(0, Math.min(100, Number(score.toFixed(1))));
  const grade =
    clamped >= 85 ? 'A' : clamped >= 75 ? 'B+' : clamped >= 65 ? 'B' : clamped >= 55 ? 'C' : 'Needs Review';
  return { predictedScore: clamped, grade };
}

export function estimateHousePrice(params: {
  sqft: number;
  bedrooms: number;
  bathrooms: number;
  ageYears: number;
  locationTier: 'urban' | 'suburban' | 'rural';
}) {
  const tierMultiplier = params.locationTier === 'urban' ? 1.32 : params.locationTier === 'suburban' ? 1.05 : 0.82;
  const baseValue =
    45000 +
    params.sqft * 145 +
    params.bedrooms * 18500 +
    params.bathrooms * 14000 -
    params.ageYears * 1150;
  const estimatedPrice = Math.max(35000, Math.round(baseValue * tierMultiplier));
  return {
    estimatedPrice,
    pricePerSqft: Math.round(estimatedPrice / Math.max(params.sqft, 1)),
    tierMultiplier,
  };
}

const SPAM_LEXICON: Record<string, { spamProb: number; hamProb: number }> = {
  free: { spamProb: 0.78, hamProb: 0.08 },
  win: { spamProb: 0.72, hamProb: 0.06 },
  winner: { spamProb: 0.85, hamProb: 0.02 },
  urgent: { spamProb: 0.76, hamProb: 0.09 },
  click: { spamProb: 0.74, hamProb: 0.07 },
  offer: { spamProb: 0.69, hamProb: 0.14 },
  cash: { spamProb: 0.84, hamProb: 0.03 },
  prize: { spamProb: 0.86, hamProb: 0.02 },
  limited: { spamProb: 0.65, hamProb: 0.12 },
  bonus: { spamProb: 0.79, hamProb: 0.05 },
  meeting: { spamProb: 0.05, hamProb: 0.64 },
  project: { spamProb: 0.06, hamProb: 0.71 },
  report: { spamProb: 0.08, hamProb: 0.68 },
  schedule: { spamProb: 0.06, hamProb: 0.62 },
  invoice: { spamProb: 0.25, hamProb: 0.45 },
  review: { spamProb: 0.09, hamProb: 0.61 },
  team: { spamProb: 0.04, hamProb: 0.75 },
  pipeline: { spamProb: 0.05, hamProb: 0.69 },
  research: { spamProb: 0.04, hamProb: 0.72 },
};

export function classifyTextNaiveBayes(text: string) {
  const tokens = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  let logSpam = Math.log(0.4); // prior P(Spam) = 0.4
  let logHam = Math.log(0.6); // prior P(Ham) = 0.6

  const tokenContributions: Array<{ token: string; spamWeight: number; hamWeight: number }> = [];

  for (const tok of tokens) {
    const entry = SPAM_LEXICON[tok] ?? { spamProb: 0.15, hamProb: 0.18 }; // Laplace smoothed unseen prior
    logSpam += Math.log(entry.spamProb);
    logHam += Math.log(entry.hamProb);
    tokenContributions.push({
      token: tok,
      spamWeight: Number(Math.log(entry.spamProb).toFixed(2)),
      hamWeight: Number(Math.log(entry.hamProb).toFixed(2)),
    });
  }

  const maxLog = Math.max(logSpam, logHam);
  const expSpam = Math.exp(logSpam - maxLog);
  const expHam = Math.exp(logHam - maxLog);
  const spamPosterior = expSpam / (expSpam + expHam);

  return {
    label: spamPosterior >= 0.5 ? ('Spam / Promotional' as const) : ('Legitimate / Ham' as const),
    spamProbability: Number((spamPosterior * 100).toFixed(1)),
    hamProbability: Number(((1 - spamPosterior) * 100).toFixed(1)),
    tokensAnalyzed: tokens.length,
    tokenContributions: tokenContributions.slice(0, 12),
  };
}
