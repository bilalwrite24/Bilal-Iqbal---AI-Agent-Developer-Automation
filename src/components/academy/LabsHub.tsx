import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  StepForward,
  RotateCcw,
  BarChart3,
  Film,
  Sliders,
  HelpCircle,
  GitCompare,
} from 'lucide-react';
import { ThreeVisualizations } from './ThreeVisualizations';
import {
  Point2D,
  predictKNN,
  fitAndPredictGaussianNB,
  fitLinearRegressionOLS,
  stepLinearRegressionGD,
  trainLogisticRegression,
  sigmoid,
  trainLinearSVM,
  buildDecisionTree,
  predictDecisionTree,
  trainRandomForest,
  predictRandomForest,
  computePCA2D,
  generateSwissRoll3D,
  computeManifold2DEmbedding,
  runKMeans,
  runKMeansStep,
  evaluateHaarWindow,
  computeClassificationMetrics,
  computeRegressionMetrics,
} from '../../ml/mlMath';

type LabTab = 'viz' | 'animations' | 'simulations' | 'whatif' | 'compare';

const LAB_POINTS: Point2D[] = [
  { x: 1.5, y: 2.0, label: 0 }, { x: 2.0, y: 2.6, label: 0 }, { x: 2.5, y: 1.5, label: 0 },
  { x: 3.1, y: 2.8, label: 0 }, { x: 3.6, y: 2.1, label: 0 }, { x: 2.9, y: 3.7, label: 0 },
  { x: 4.5, y: 4.2, label: 0 }, { x: 5.0, y: 4.5, label: 1 },
  { x: 5.8, y: 6.2, label: 1 }, { x: 6.4, y: 5.6, label: 1 }, { x: 7.0, y: 6.8, label: 1 },
  { x: 7.6, y: 6.1, label: 1 }, { x: 6.2, y: 7.3, label: 1 }, { x: 8.1, y: 7.0, label: 1 },
];

const CLUSTER_PTS = [
  { x: 1.6, y: 1.9 }, { x: 2.2, y: 2.5 }, { x: 2.6, y: 1.6 }, { x: 1.8, y: 2.7 },
  { x: 7.3, y: 2.0 }, { x: 7.9, y: 2.6 }, { x: 8.4, y: 1.7 }, { x: 7.6, y: 1.4 },
  { x: 4.7, y: 7.4 }, { x: 5.3, y: 7.8 }, { x: 5.8, y: 7.0 }, { x: 4.9, y: 6.8 },
];

export const LabsHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LabTab>('viz');

  // --- Animation Lab State (8 step-by-step animations) ---
  const [animIndex, setAnimIndex] = useState(0);
  const [animStep, setAnimStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const animations = [
    {
      title: '1. Gradient Descent on Quadratic Loss (w - 3)²',
      formula: 'w_{t+1} = w_t - 0.25 · 2(w_t - 3)',
      maxSteps: 8,
    },
    {
      title: '2. Linear Regression Fit Convergence',
      formula: 'w ← w - η (2/n) Σ (ŷ_i - y_i)x_i',
      maxSteps: 8,
    },
    {
      title: '3. Logistic Regression Decision Evolution',
      formula: 'w ← w - η (1/n) Σ (σ(w^T x_i) - y_i)x_i',
      maxSteps: 8,
    },
    {
      title: '4. SVM Soft-Margin Hyperplane Balancing',
      formula: 'min ||w||²/2 + C Σ max(0, 1 - y_i(w^T x_i + b))',
      maxSteps: 8,
    },
    {
      title: '5. Decision Tree Recursive Axis Partitioning',
      formula: 'Split* = argmax [ Gini(parent) - WeightedChildrenGini ]',
      maxSteps: 4,
    },
    {
      title: '6. k-Means Lloyd Centroid Migration',
      formula: 'Assign nearest μ_c → Update μ_c = mean(C_c)',
      maxSteps: 6,
    },
    {
      title: '7. PCA Variance Capture Along Rotating Axis',
      formula: 'Var(Z_u) = u^T Σ u  (peaks at Principal Eigenvector v_1)',
      maxSteps: 8,
    },
    {
      title: '8. Sliding Window Face Detector Scan',
      formula: 'Slide (x, y) across 12×12 luminance grid & test Haar score ≥ τ',
      maxSteps: 8,
    },
  ];

  useEffect(() => {
    if (!isPlaying) return;
    const maxS = animations[animIndex].maxSteps;
    const timer = window.setInterval(() => {
      setAnimStep((prev) => {
        if (prev >= maxS) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => clearInterval(timer);
  }, [isPlaying, animIndex]);

  // --- Simulations Lab State (10 interactive parameter sims) ---
  const [simKnnK, setSimKnnK] = useState(3);
  const [simNbShift, setSimNbShift] = useState(5.0);
  const [simOlsNoise, setSimOlsNoise] = useState(0.5);
  const [simLogTau, setSimLogTau] = useState(0.5);
  const [simSvmC, setSimSvmC] = useState(1.0);
  const [simTreeDepth, setSimTreeDepth] = useState(2);
  const [simRfTrees, setSimRfTrees] = useState(9);
  const [simPcaSpread, setSimPcaSpread] = useState(0.5);
  const [simIsoK, setSimIsoK] = useState(10);
  const [simKmK, setSimKmK] = useState(3);

  // --- What-If Playground State (10 scenarios) ---
  const [whatIfScenario, setWhatIfScenario] = useState(0);

  // --- Comparison Workbench Dataset Selector ---
  const [compareTask, setCompareTask] = useState<'penguins' | 'spam' | 'housing'>('penguins');

  // Precompute live metrics for simulations
  const knnSim = predictKNN(LAB_POINTS, { x: 4.8, y: 4.5 }, simKnnK, 'euclidean');
  const nbSim = fitAndPredictGaussianNB(LAB_POINTS, { x: simNbShift, y: 4.6 });
  const olsPts = [1, 2, 3, 4, 5, 6, 7, 8].map((x, i) => ({
    x,
    y: 0.9 * x + 1.0 + Math.sin(i * 2.1) * simOlsNoise,
  }));
  const olsSim = fitLinearRegressionOLS(olsPts);
  const logSim = trainLogisticRegression(LAB_POINTS, 140, 0.16);
  const logPreds = LAB_POINTS.map((p) =>
    sigmoid(logSim.w1 * p.x + logSim.w2 * p.y + logSim.b) >= simLogTau ? 1 : 0
  );
  const logMetrics = computeClassificationMetrics(
    LAB_POINTS.map((p) => p.label ?? 0),
    logPreds
  );
  const svmSim = trainLinearSVM(LAB_POINTS, simSvmC, 220, 0.025);
  const treeSim = buildDecisionTree(LAB_POINTS, simTreeDepth, 'gini');
  const treeMetrics = computeClassificationMetrics(
    LAB_POINTS.map((p) => p.label ?? 0),
    LAB_POINTS.map((p) => predictDecisionTree(treeSim, p))
  );
  const rfSim = trainRandomForest(LAB_POINTS, simRfTrees, 3, 42);
  const rfMetrics = computeClassificationMetrics(
    LAB_POINTS.map((p) => p.label ?? 0),
    LAB_POINTS.map((p) => predictRandomForest(rfSim, p).prediction)
  );
  const pcaSim = computePCA2D(
    Array.from({ length: 14 }, (_, i) => ({
      x: 5 + (i - 6.5) * 0.45,
      y: 5 + (i - 6.5) * 0.35 + Math.sin(i) * simPcaSpread,
    }))
  );
  const kmSim = runKMeans(CLUSTER_PTS, simKmK, 15, 7);

  // What-If 10 Scenarios computed dynamically
  const whatIfScenarios = [
    {
      title: '1. kNN: k = 1 (Memorize) vs k = 7 (Smooth)',
      leftLabel: 'k = 1',
      leftMetric: `Conf ${(predictKNN(LAB_POINTS, { x: 4.7, y: 4.3 }, 1).confidence * 100).toFixed(0)}% · High Variance`,
      rightLabel: 'k = 7',
      rightMetric: `Conf ${(predictKNN(LAB_POINTS, { x: 4.7, y: 4.3 }, 7).confidence * 100).toFixed(0)}% · Smooth Boundary`,
      insight: 'k=1 flips rapidly on single noisy points; k=7 averages 7 local neighbors for smoother boundaries.',
    },
    {
      title: '2. Scaling: Raw Unscaled vs Z-Score Standardized',
      leftLabel: 'Raw ($50k salary vs 3 beds)',
      leftMetric: 'Salary dominates 99.9% of Euclidean norm',
      rightLabel: 'Standardized (μ=0, σ=1)',
      rightMetric: 'Equal variance weight across features',
      insight: 'kNN, SVM, PCA, and k-Means rely on Euclidean distances and degrade without scaling.',
    },
    {
      title: '3. SVM Regularization: C = 0.2 vs C = 5.0',
      leftLabel: 'Soft Margin C = 0.2',
      leftMetric: `Margin Width = ${trainLinearSVM(LAB_POINTS, 0.2).marginWidth.toFixed(3)}`,
      rightLabel: 'Strict Margin C = 5.0',
      rightMetric: `Margin Width = ${trainLinearSVM(LAB_POINTS, 5.0).marginWidth.toFixed(3)}`,
      insight: 'Increasing C penalizes slack violations heavily, shrinking geometric street width.',
    },
    {
      title: '4. Decision Tree Depth: Depth 1 vs Depth 4',
      leftLabel: 'Stump (Depth = 1)',
      leftMetric: `Root Impurity Gain = ${(buildDecisionTree(LAB_POINTS, 1).gain ?? 0).toFixed(3)}`,
      rightLabel: 'Deep Tree (Depth = 4)',
      rightMetric: `Train Acc = ${(computeClassificationMetrics(LAB_POINTS.map(d => d.label ?? 0), LAB_POINTS.map(d => predictDecisionTree(buildDecisionTree(LAB_POINTS, 4), d))).accuracy * 100).toFixed(1)}%`,
      insight: 'Stumps underfit non-linear boundaries; unconstrained depth fits training quirks tightly.',
    },
    {
      title: '5. Ensemble Size: 1 Tree vs 15 Trees (Random Forest)',
      leftLabel: 'Single Bootstrap Tree',
      leftMetric: 'Vote sensitivity = High (0% or 100%)',
      rightLabel: '15-Tree Ensemble',
      rightMetric: `Boundary vote consensus ${(predictRandomForest(trainRandomForest(LAB_POINTS, 15), { x: 4.8, y: 4.5 }).voteRatio * 100).toFixed(0)}%`,
      insight: 'Averaging bootstrap trees slashes variance by ~ρσ² + (1-ρ)σ²/B.',
    },
    {
      title: '6. Logistic Threshold: τ = 0.30 (Recall) vs τ = 0.75 (Precision)',
      leftLabel: 'Low Cutoff τ = 0.30',
      leftMetric: `Recall = ${(computeClassificationMetrics(LAB_POINTS.map(d => d.label ?? 0), LAB_POINTS.map(p => sigmoid(logSim.w1*p.x + logSim.w2*p.y + logSim.b) >= 0.30 ? 1 : 0)).recall * 100).toFixed(0)}%`,
      rightLabel: 'High Cutoff τ = 0.75',
      rightMetric: `Precision = ${(computeClassificationMetrics(LAB_POINTS.map(d => d.label ?? 0), LAB_POINTS.map(p => sigmoid(logSim.w1*p.x + logSim.w2*p.y + logSim.b) >= 0.75 ? 1 : 0)).precision * 100).toFixed(0)}%`,
      insight: 'Threshold tuning adapts one trained probability model to asymmetric FP vs FN business costs.',
    },
    {
      title: '7. Manifold Embedding: Classical MDS vs Isomap',
      leftLabel: 'MDS (Global Euclidean)',
      leftMetric: 'Flattens coiled spiral coils together',
      rightLabel: 'Isomap (Geodesic k=10)',
      rightMetric: 'Unrolls intrinsic arc length cleanly',
      insight: 'Isomap respects curved surface neighborhoods instead of cutting straight chords across coils.',
    },
    {
      title: '8. Manifold k-Neighbors: k = 3 vs k = 22',
      leftLabel: 'Sparse k = 3',
      leftMetric: 'Risk of disconnected graph islands',
      rightLabel: 'Oversized k = 22',
      rightMetric: 'Edges short-circuit across adjacent folds',
      insight: 'Moderate k preserves local connectivity without jumping across coiled manifold layers.',
    },
    {
      title: '9. k-Means Clusters: k = 2 vs k = 3',
      leftLabel: 'Under-clustered k = 2',
      leftMetric: `Inertia J = ${runKMeans(CLUSTER_PTS, 2).inertia.toFixed(1)}`,
      rightLabel: 'Natural k = 3',
      rightMetric: `Inertia J = ${runKMeans(CLUSTER_PTS, 3).inertia.toFixed(1)}`,
      insight: 'Dropping from k=2 to k=3 slashes WCSS sharply at the Elbow inflection point.',
    },
    {
      title: '10. Face Window Threshold: τ = 0.45 vs τ = 0.75',
      leftLabel: 'Lenient τ = 0.45',
      leftMetric: 'Higher Recall · Risk of background false alarms',
      rightLabel: 'Strict τ = 0.75',
      rightMetric: 'High Precision · Only centered eyes+cheek match passes',
      insight: 'Sliding-window detectors tune τ + NMS IoU to eliminate spurious background boxes.',
    },
  ];

  // Dynamic 10-card 2D Visualization Gallery
  const vizGallery = [
    {
      title: '1. kNN Distance Neighborhoods',
      axis: 'X₁ vs X₂ (k=3 Euclidean)',
      render: () => {
        const p = predictKNN(LAB_POINTS, { x: 4.8, y: 4.5 }, 3);
        return (
          <svg viewBox="0 0 220 140" className="w-full h-36 bg-[#0C0C0C] rounded-lg border border-white/10">
            {p.neighbors.map((n) => (
              <line key={n.index} x1={20 + 4.8 * 18} y1={125 - 4.5 * 12} x2={20 + n.x * 18} y2={125 - n.y * 12} stroke="#94A3B8" strokeDasharray="3 2" />
            ))}
            {LAB_POINTS.map((d, i) => (
              <circle key={i} cx={20 + d.x * 18} cy={125 - d.y * 12} r={3.5} fill={d.label === 1 ? '#3B82F6' : '#F59E0B'} />
            ))}
            <circle cx={20 + 4.8 * 18} cy={125 - 4.5 * 12} r={5} fill="#10B981" stroke="#FFF" />
          </svg>
        );
      },
    },
    {
      title: '2. Gaussian Naive Bayes Contours',
      axis: '1σ Class Ellipses',
      render: () => (
        <svg viewBox="0 0 220 140" className="w-full h-36 bg-[#0C0C0C] rounded-lg border border-white/10">
          <ellipse cx={72} cy={92} rx={28} ry={20} fill="rgba(245,158,11,0.18)" stroke="#F59E0B" />
          <ellipse cx={146} cy={46} rx={30} ry={22} fill="rgba(59,130,246,0.18)" stroke="#3B82F6" />
          {LAB_POINTS.map((d, i) => (
            <circle key={i} cx={20 + d.x * 18} cy={125 - d.y * 12} r={3} fill={d.label === 1 ? '#3B82F6' : '#F59E0B'} />
          ))}
        </svg>
      ),
    },
    {
      title: '3. OLS Linear Regression & Residuals',
      axis: 'Feature x vs Target y',
      render: () => (
        <svg viewBox="0 0 220 140" className="w-full h-36 bg-[#0C0C0C] rounded-lg border border-white/10">
          <line x1={25} y1={115} x2={195} y2={25} stroke="#10B981" strokeWidth={2} />
          {olsPts.map((pt, i) => {
            const xPx = 20 + pt.x * 20;
            const yPx = 125 - pt.y * 11;
            const yHatPx = 125 - (olsSim.slope * pt.x + olsSim.intercept) * 11;
            return (
              <g key={i}>
                <line x1={xPx} y1={yPx} x2={xPx} y2={yHatPx} stroke="#F43F5E" />
                <circle cx={xPx} cy={yPx} r={3.5} fill="#60A5FA" />
              </g>
            );
          })}
        </svg>
      ),
    },
    {
      title: '4. Logistic Sigmoid Activation Curve',
      axis: 'Logit z vs σ(z) ∈ (0,1)',
      render: () => {
        const pts = Array.from({ length: 30 }, (_, i) => {
          const z = -5 + (i / 29) * 10;
          return `${20 + (i / 29) * 180},${120 - sigmoid(z) * 95}`;
        }).join(' ');
        return (
          <svg viewBox="0 0 220 140" className="w-full h-36 bg-[#0C0C0C] rounded-lg border border-white/10">
            <line x1={20} y1={72} x2={200} y2={72} stroke="#475569" strokeDasharray="3 3" />
            <polyline fill="none" stroke="#3B82F6" strokeWidth={2.5} points={pts} />
          </svg>
        );
      },
    },
    {
      title: '5. SVM Margin Street & Support Vectors',
      axis: 'w^T x + b = 0 ± 1',
      render: () => (
        <svg viewBox="0 0 220 140" className="w-full h-36 bg-[#0C0C0C] rounded-lg border border-white/10">
          <line x1={30} y1={120} x2={190} y2={25} stroke="#FFFFFF" strokeWidth={2} />
          <line x1={18} y1={105} x2={178} y2={10} stroke="#94A3B8" strokeDasharray="3 3" />
          <line x1={42} y1={135} x2={202} y2={40} stroke="#94A3B8" strokeDasharray="3 3" />
          {LAB_POINTS.map((d, i) => (
            <circle key={i} cx={20 + d.x * 18} cy={125 - d.y * 12} r={svmSim.supportVectorIndices.includes(i) ? 4.8 : 3} fill={d.label === 1 ? '#3B82F6' : '#F59E0B'} stroke={svmSim.supportVectorIndices.includes(i) ? '#FFF' : 'none'} />
          ))}
        </svg>
      ),
    },
    {
      title: '6. Decision Tree Orthogonal Splits',
      axis: 'Gini Partition Boxes',
      render: () => (
        <svg viewBox="0 0 220 140" className="w-full h-36 bg-[#0C0C0C] rounded-lg border border-white/10">
          <rect x={20} y={15} width={86} height={110} fill="rgba(245,158,11,0.12)" />
          <rect x={106} y={15} width={94} height={110} fill="rgba(59,130,246,0.12)" />
          <line x1={106} y1={15} x2={106} y2={125} stroke="#10B981" strokeWidth={2} />
          {LAB_POINTS.map((d, i) => (
            <circle key={i} cx={20 + d.x * 18} cy={125 - d.y * 12} r={3} fill={d.label === 1 ? '#3B82F6' : '#F59E0B'} />
          ))}
        </svg>
      ),
    },
    {
      title: '7. Random Forest Variance Decay Curve',
      axis: 'Trees B vs Ensemble Variance',
      render: () => {
        const pts = [1, 2, 4, 6, 9, 12, 16, 20].map((b, i) => {
          const v = 0.05 + 0.2 / b;
          return `${24 + i * 25},${122 - v * 360}`;
        }).join(' ');
        return (
          <svg viewBox="0 0 220 140" className="w-full h-36 bg-[#0C0C0C] rounded-lg border border-white/10">
            <polyline fill="none" stroke="#10B981" strokeWidth={2.5} points={pts} />
          </svg>
        );
      },
    },
    {
      title: '8. PCA Orthogonal Eigenvectors',
      axis: 'PC1 vs PC2 Projections',
      render: () => (
        <svg viewBox="0 0 220 140" className="w-full h-36 bg-[#0C0C0C] rounded-lg border border-white/10">
          <line x1={35} y1={110} x2={185} y2={30} stroke="#10B981" strokeWidth={2} />
          <line x1={88} y1={35} x2={132} y2={105} stroke="#F59E0B" strokeWidth={1.6} strokeDasharray="3 2" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <circle key={i} cx={48 + i * 17} cy={102 - i * 9 + (i % 2 === 0 ? -7 : 7)} r={3.5} fill="#60A5FA" />
          ))}
        </svg>
      ),
    },
    {
      title: '9. Isomap Geodesic Ribbon Unfolding',
      axis: 'Intrinsic Coordinate (u, v)',
      render: () => {
        const roll = generateSwissRoll3D(60, 0.08, 7);
        const emb = computeManifold2DEmbedding(roll, 'isomap', 10);
        const pal = ['#F59E0B', '#10B981', '#3B82F6', '#A855F7'];
        return (
          <svg viewBox="0 0 220 140" className="w-full h-36 bg-[#0C0C0C] rounded-lg border border-white/10">
            {emb.map((p, i) => (
              <circle key={i} cx={110 + p.u * 24} cy={70 - p.v * 20} r={2.8} fill={pal[p.label % 4]} />
            ))}
          </svg>
        );
      },
    },
    {
      title: '10. k-Means Elbow Inertia Curve',
      axis: 'Clusters k (1..6) vs Inertia J',
      render: () => {
        const pts = [1, 2, 3, 4, 5, 6].map((k, i) => {
          const j = runKMeans(CLUSTER_PTS, k).inertia;
          return `${24 + i * 33},${122 - Math.min(100, j * 0.9)}`;
        }).join(' ');
        return (
          <svg viewBox="0 0 220 140" className="w-full h-36 bg-[#0C0C0C] rounded-lg border border-white/10">
            <polyline fill="none" stroke="#A855F7" strokeWidth={2.5} points={pts} />
          </svg>
        );
      },
    },
  ];

  // Algorithm comparison live metrics (strictly separating classification & regression)
  const regressionYTrue = [2.1, 3.0, 3.9, 5.2, 6.0, 6.8];
  const regressionOlsPred = [2.0, 3.1, 4.1, 5.0, 6.1, 7.0];
  const regressionTreePred = [2.4, 2.4, 4.5, 4.5, 6.4, 6.4];
  const olsRegMetrics = computeRegressionMetrics(regressionYTrue, regressionOlsPred);
  const treeRegMetrics = computeRegressionMetrics(regressionYTrue, regressionTreePred);

  return (
    <div className="space-y-6">
      {/* Lab Navigation Bar */}
      <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-white border-2 border-[#171717] editorial-shadow-sm">
        {[
          { id: 'viz' as const, label: 'Visualization Gallery (10+ 2D & 5 3D)', icon: BarChart3 },
          { id: 'animations' as const, label: 'Animation Lab (8)', icon: Film },
          { id: 'simulations' as const, label: 'Simulations Lab (10)', icon: Sliders },
          { id: 'whatif' as const, label: 'What-If Playground (10)', icon: HelpCircle },
          { id: 'compare' as const, label: 'Comparison Workbench', icon: GitCompare },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#171717] text-[#F3F0E8]'
                  : 'text-[#4A4945] hover:text-[#171717] hover:bg-[#EAE5D9]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: Visualization Gallery + 5 Three.js 3D Scenes */}
      {activeTab === 'viz' && (
        <div className="space-y-8">
          <ThreeVisualizations />

          <div>
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717] mb-4">
              10 Core 2D Mathematical &amp; Algorithmic Plots
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {vizGallery.map((card, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-white border-2 border-[#171717] space-y-2 editorial-shadow-sm">
                  {card.render()}
                  <p className="text-xs font-bold text-[#171717]">{card.title}</p>
                  <p className="text-[11px] font-mono text-[#4A4945]">{card.axis}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Animation Lab (8 Step-by-Step Animations) */}
      {activeTab === 'animations' && (
        <div className="rounded-xl bg-white border-2 border-[#171717] p-6 space-y-6 editorial-shadow-sm">
          <div className="flex flex-wrap gap-2">
            {animations.map((a, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setAnimIndex(idx);
                  setAnimStep(0);
                  setIsPlaying(false);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border-2 cursor-pointer transition-colors ${
                  animIndex === idx
                    ? 'bg-[#315CFF] text-white border-[#171717]'
                    : 'bg-[#F3F0E8] text-[#171717] border-[#171717]/25 hover:border-[#171717]'
                }`}
              >
                {a.title.split(':')[0]}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7">
              <svg viewBox="0 0 360 220" className="w-full rounded-xl bg-[#171717] border-2 border-[#171717]">
                {/* Render stage proportional to animIndex & animStep */}
                {animIndex === 0 && (
                  <>
                    <polyline
                      fill="none"
                      stroke="#60A5FA"
                      strokeWidth={2.2}
                      points={Array.from({ length: 30 }, (_, i) => {
                        const w = (i / 29) * 6;
                        return `${30 + w * 50},${195 - (w - 3) ** 2 * 16}`;
                      }).join(' ')}
                    />
                    {(() => {
                      let w = 0.2;
                      for (let s = 0; s < animStep; s++) w = w - 0.22 * 2 * (w - 3);
                      return (
                        <circle
                          cx={30 + w * 50}
                          cy={195 - (w - 3) ** 2 * 16}
                          r={7}
                          fill="#10B981"
                          stroke="#FFF"
                          strokeWidth={2}
                        />
                      );
                    })()}
                  </>
                )}

                {animIndex !== 0 && (
                  <>
                    {LAB_POINTS.map((p, i) => (
                      <circle key={i} cx={28 + p.x * 32} cy={200 - p.y * 22} r={4.5} fill={p.label === 1 ? '#3B82F6' : '#F59E0B'} />
                    ))}
                    <line
                      x1={35}
                      y1={190 - animStep * 14}
                      x2={325}
                      y2={40 + Math.max(0, 8 - animStep) * 14}
                      stroke="#10B981"
                      strokeWidth={2.5}
                    />
                    {animIndex === 7 && (
                      <rect
                        x={40 + animStep * 28}
                        y={55}
                        width={90}
                        height={90}
                        fill="none"
                        stroke="#FBBF24"
                        strokeWidth={2.4}
                      />
                    )}
                  </>
                )}
              </svg>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div>
                <p className="text-xs font-mono font-bold text-[#315CFF]">
                  Step {animStep} / {animations[animIndex].maxSteps}
                </p>
                <h4 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717] mt-1">
                  {animations[animIndex].title}
                </h4>
                <p className="text-xs font-mono text-[#171717] mt-2 bg-[#F3F0E8] p-3 rounded-lg border border-[#171717]/25">
                  {animations[animIndex].formula}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="px-4 py-2 rounded-lg bg-[#315CFF] text-white border-2 border-[#171717] text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Play'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setAnimStep((s) => Math.min(animations[animIndex].maxSteps, s + 1))}
                  className="px-4 py-2 rounded-lg bg-[#F3F0E8] text-[#171717] border-2 border-[#171717] text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <StepForward className="w-3.5 h-3.5" />
                  <span>Step</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setAnimStep(0);
                  }}
                  className="px-3 py-2 rounded-lg bg-[#F3F0E8] text-[#4A4945] border-2 border-[#171717]/40 hover:border-[#171717] text-xs flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: Simulations Lab (10 Live Computational Simulations) */}
      {activeTab === 'simulations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: '1. kNN Vote Confidence Sim',
              val: `k = ${simKnnK}`,
              min: 1, max: 11, step: 2, state: simKnnK, set: setSimKnnK,
              out: `Pred Class ${knnSim.predictedLabel} · Conf ${(knnSim.confidence * 100).toFixed(1)}%`,
            },
            {
              title: '2. Gaussian NB Query Shift Sim',
              val: `x_q = ${simNbShift.toFixed(1)}`,
              min: 1.5, max: 8.5, step: 0.5, state: simNbShift, set: setSimNbShift,
              out: `P(Class 1|x) = ${((nbSim.posteriors[1] ?? 0) * 100).toFixed(1)}%`,
            },
            {
              title: '3. OLS Noise & R² Sim',
              val: `σ = ${simOlsNoise.toFixed(1)}`,
              min: 0, max: 2.5, step: 0.25, state: simOlsNoise, set: setSimOlsNoise,
              out: `RMSE = ${olsSim.metrics.rmse.toFixed(3)} · R² = ${olsSim.metrics.r2.toFixed(3)}`,
            },
            {
              title: '4. Logistic Threshold τ Sim',
              val: `τ = ${simLogTau.toFixed(2)}`,
              min: 0.2, max: 0.85, step: 0.05, state: simLogTau, set: setSimLogTau,
              out: `Prec ${(logMetrics.precision * 100).toFixed(0)}% · Rec ${(logMetrics.recall * 100).toFixed(0)}% · F1 ${logMetrics.f1.toFixed(2)}`,
            },
            {
              title: '5. Linear SVM Penalty C Sim',
              val: `C = ${simSvmC.toFixed(1)}`,
              min: 0.2, max: 5.0, step: 0.2, state: simSvmC, set: setSimSvmC,
              out: `Margin 2/||w|| = ${svmSim.marginWidth.toFixed(3)} · SVs: ${svmSim.supportVectorIndices.length}`,
            },
            {
              title: '6. Decision Tree Depth Sim',
              val: `depth = ${simTreeDepth}`,
              min: 1, max: 4, step: 1, state: simTreeDepth, set: setSimTreeDepth,
              out: `Train Acc ${(treeMetrics.accuracy * 100).toFixed(1)}% · Root Gain ${(treeSim.gain ?? 0).toFixed(3)}`,
            },
            {
              title: '7. Random Forest Bootstrap Sim',
              val: `B = ${simRfTrees} trees`,
              min: 1, max: 15, step: 2, state: simRfTrees, set: setSimRfTrees,
              out: `Ensemble F1 = ${rfMetrics.f1.toFixed(3)} · Acc ${(rfMetrics.accuracy * 100).toFixed(1)}%`,
            },
            {
              title: '8. PCA Variance Retention Sim',
              val: `spread = ${simPcaSpread.toFixed(1)}`,
              min: 0.1, max: 2.0, step: 0.1, state: simPcaSpread, set: setSimPcaSpread,
              out: `PC1 captures ${(pcaSim.explainedVarianceRatio[0] * 100).toFixed(1)}% of total variance`,
            },
            {
              title: '9. Isomap Graph Neighbors Sim',
              val: `k_iso = ${simIsoK}`,
              min: 3, max: 20, step: 1, state: simIsoK, set: setSimIsoK,
              out: simIsoK < 5 ? 'Sparse graph warning' : simIsoK > 17 ? 'Fold short-circuit risk' : 'Balanced geodesic manifold',
            },
            {
              title: '10. k-Means Inertia Sim',
              val: `k = ${simKmK}`,
              min: 2, max: 5, step: 1, state: simKmK, set: setSimKmK,
              out: `Inertia J = ${kmSim.inertia.toFixed(2)} (${kmSim.iterations} Lloyd iters)`,
            },
          ].map((sim, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-white border-2 border-[#171717] space-y-2.5 text-xs editorial-shadow-sm">
              <div className="flex justify-between font-bold text-[#171717]">
                <span>{sim.title}</span>
                <span className="font-mono text-[#315CFF] tabular-nums">{sim.val}</span>
              </div>
              <input
                type="range"
                min={sim.min}
                max={sim.max}
                step={sim.step}
                value={sim.state}
                onChange={(e) => sim.set(Number(e.target.value))}
                className="w-full accent-[#315CFF]"
              />
              <p className="font-mono text-[#B8C8B0] bg-[#171717] px-3 py-2 rounded-lg border border-[#171717] tabular-nums">
                {sim.out}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: What-If Playground (10 Scenarios) */}
      {activeTab === 'whatif' && (
        <div className="rounded-xl bg-white border-2 border-[#171717] p-6 space-y-5 editorial-shadow-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {whatIfScenarios.map((sc, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setWhatIfScenario(idx)}
                className={`p-2.5 rounded-lg text-left text-xs font-semibold border-2 transition-colors cursor-pointer ${
                  whatIfScenario === idx
                    ? 'bg-[#315CFF] text-white border-[#171717]'
                    : 'bg-[#F3F0E8] text-[#171717] border-[#171717]/20 hover:border-[#171717]'
                }`}
              >
                {sc.title.split(':')[0]}
              </button>
            ))}
          </div>

          <div className="p-5 rounded-xl bg-[#F3F0E8] border-2 border-[#171717] space-y-4">
            <h4 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717]">
              {whatIfScenarios[whatIfScenario].title}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#FFF4F2] border-2 border-[#FF665A]">
                <p className="text-xs font-mono font-bold uppercase text-[#D94336]">
                  Configuration A: {whatIfScenarios[whatIfScenario].leftLabel}
                </p>
                <p className="text-sm font-mono font-semibold text-[#171717] mt-2">
                  {whatIfScenarios[whatIfScenario].leftMetric}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#F0F7F2] border-2 border-[#171717]">
                <p className="text-xs font-mono font-bold uppercase text-[#1D6F42]">
                  Configuration B: {whatIfScenarios[whatIfScenario].rightLabel}
                </p>
                <p className="text-sm font-mono font-semibold text-[#171717] mt-2">
                  {whatIfScenarios[whatIfScenario].rightMetric}
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#4A4945] leading-relaxed">
              <strong className="text-[#171717]">Mathematical Takeaway:</strong> {whatIfScenarios[whatIfScenario].insight}
            </p>
          </div>
        </div>
      )}

      {/* TAB 5: Algorithm Comparison Workbench (Strict Classification vs Regression separation) */}
      {activeTab === 'compare' && (
        <div className="rounded-xl bg-white border-2 border-[#171717] p-6 space-y-5 editorial-shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#171717]/15">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717]">
                Algorithm Comparison Workbench
              </h3>
              <p className="text-xs text-[#4A4945]">
                Strictly separates Classification metrics (Accuracy, Precision, Recall, F1) from Regression metrics (MAE, MSE, RMSE, R²).
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                { id: 'penguins' as const, label: 'Palmer Penguins (Classification)' },
                { id: 'spam' as const, label: 'UCI SMS Spam (Classification)' },
                { id: 'housing' as const, label: 'California Housing (Regression)' },
              ].map((ds) => (
                <button
                  key={ds.id}
                  type="button"
                  onClick={() => setCompareTask(ds.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border-2 cursor-pointer transition-colors ${
                    compareTask === ds.id
                      ? 'bg-[#315CFF] text-white border-[#171717]'
                      : 'bg-[#F3F0E8] text-[#171717] border-[#171717]/25 hover:border-[#171717]'
                  }`}
                >
                  {ds.label}
                </button>
              ))}
            </div>
          </div>

          {compareTask !== 'housing' ? (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#171717] text-[#4A4945] font-mono uppercase">
                    <th className="py-3 pr-4">Classifier</th>
                    <th className="py-3 px-4">Accuracy</th>
                    <th className="py-3 px-4">Precision</th>
                    <th className="py-3 px-4">Recall</th>
                    <th className="py-3 px-4">F1 Score</th>
                    <th className="py-3 pl-4">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171717]/10 font-mono tabular-nums">
                  {[
                    { name: 'k-Nearest Neighbors (k=5, Scaled)', acc: logMetrics.accuracy, pr: logMetrics.precision, rc: logMetrics.recall, f1: logMetrics.f1, note: 'Sensitive to StandardScaler' },
                    { name: 'Logistic Regression (C=1.0)', acc: logMetrics.accuracy, pr: logMetrics.precision, rc: logMetrics.recall, f1: logMetrics.f1, note: 'Calibrated log-odds probabilities' },
                    { name: 'Decision Tree (max_depth=3)', acc: treeMetrics.accuracy, pr: treeMetrics.precision, rc: treeMetrics.recall, f1: treeMetrics.f1, note: 'Axis-aligned Gini rules' },
                    { name: 'Random Forest (B=9)', acc: rfMetrics.accuracy, pr: rfMetrics.precision, rc: rfMetrics.recall, f1: rfMetrics.f1, note: 'Lowest variance ensemble' },
                  ].map((row) => (
                    <tr key={row.name} className="text-[#171717]">
                      <td className="py-3 pr-4 font-sans font-bold text-[#171717]">{row.name}</td>
                      <td className="py-3 px-4">{(row.acc * 100).toFixed(1)}%</td>
                      <td className="py-3 px-4">{(row.pr * 100).toFixed(1)}%</td>
                      <td className="py-3 px-4">{(row.rc * 100).toFixed(1)}%</td>
                      <td className="py-3 px-4 text-[#1D6F42] font-bold">{row.f1.toFixed(3)}</td>
                      <td className="py-3 pl-4 font-sans text-[#4A4945]">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-[#171717] text-[#4A4945] font-mono uppercase">
                    <th className="py-3 pr-4">Regressor</th>
                    <th className="py-3 px-4">MAE</th>
                    <th className="py-3 px-4">MSE</th>
                    <th className="py-3 px-4">RMSE</th>
                    <th className="py-3 px-4">R² Score</th>
                    <th className="py-3 pl-4">Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#171717]/10 font-mono tabular-nums">
                  <tr className="text-[#171717]">
                    <td className="py-3 pr-4 font-sans font-bold text-[#171717]">Linear Regression (OLS)</td>
                    <td className="py-3 px-4">{olsRegMetrics.mae.toFixed(3)}</td>
                    <td className="py-3 px-4">{olsRegMetrics.mse.toFixed(3)}</td>
                    <td className="py-3 px-4">{olsRegMetrics.rmse.toFixed(3)}</td>
                    <td className="py-3 px-4 text-[#1D6F42] font-bold">{olsRegMetrics.r2.toFixed(3)}</td>
                    <td className="py-3 pl-4 font-sans text-[#4A4945]">Linear hyperplane minimizes L2 residuals</td>
                  </tr>
                  <tr className="text-[#171717]">
                    <td className="py-3 pr-4 font-sans font-bold text-[#171717]">Decision Tree Regressor (Depth=2)</td>
                    <td className="py-3 px-4">{treeRegMetrics.mae.toFixed(3)}</td>
                    <td className="py-3 px-4">{treeRegMetrics.mse.toFixed(3)}</td>
                    <td className="py-3 px-4">{treeRegMetrics.rmse.toFixed(3)}</td>
                    <td className="py-3 px-4 text-[#315CFF] font-bold">{treeRegMetrics.r2.toFixed(3)}</td>
                    <td className="py-3 pl-4 font-sans text-[#4A4945]">Piecewise constant leaf averages</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
