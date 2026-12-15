import React, { useState, useMemo } from 'react';
import { Play, RotateCcw, StepForward, Sliders } from 'lucide-react';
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
  runKMeansStep,
  evaluateHaarWindow,
  computeClassificationMetrics,
} from '../../ml/mlMath';

interface TopicExperimentLabProps {
  experimentId: string;
  title: string;
}

const BASE_BINARY_DATA: Point2D[] = [
  { x: 1.4, y: 1.8, label: 0 },
  { x: 1.9, y: 2.5, label: 0 },
  { x: 2.2, y: 1.3, label: 0 },
  { x: 2.7, y: 2.8, label: 0 },
  { x: 3.1, y: 1.9, label: 0 },
  { x: 3.5, y: 3.1, label: 0 },
  { x: 2.4, y: 3.6, label: 0 },
  { x: 4.1, y: 2.2, label: 0 },
  { x: 5.5, y: 6.4, label: 1 },
  { x: 6.1, y: 5.5, label: 1 },
  { x: 6.8, y: 6.9, label: 1 },
  { x: 7.4, y: 5.9, label: 1 },
  { x: 5.9, y: 7.4, label: 1 },
  { x: 7.9, y: 7.1, label: 1 },
  { x: 6.4, y: 4.9, label: 1 },
  { x: 8.2, y: 6.3, label: 1 },
  // Borderline overlap pair
  { x: 4.7, y: 4.6, label: 0 },
  { x: 5.0, y: 4.8, label: 1 },
];

const UNLABELED_CLUSTER_DATA: Array<{ x: number; y: number }> = [
  { x: 1.6, y: 2.0 }, { x: 2.1, y: 2.6 }, { x: 2.4, y: 1.5 }, { x: 1.9, y: 1.7 }, { x: 2.8, y: 2.2 },
  { x: 7.2, y: 2.1 }, { x: 7.8, y: 2.7 }, { x: 8.3, y: 1.8 }, { x: 7.4, y: 1.4 }, { x: 8.0, y: 2.4 },
  { x: 4.6, y: 7.4 }, { x: 5.2, y: 7.9 }, { x: 5.6, y: 6.9 }, { x: 4.9, y: 6.7 }, { x: 5.4, y: 7.5 },
];

const FACE_GRID_12X12: number[][] = Array.from({ length: 12 }, (_, r) =>
  Array.from({ length: 12 }, (_, c) => {
    // Bright face oval around center (r: 2..9, c: 2..9) with darker eyes at r=4 and bright nose/cheeks r=6..7
    const inFace = r >= 2 && r <= 9 && c >= 2 && c <= 9;
    if (!inFace) return 0.18 + ((r * 3 + c) % 5) * 0.03;
    if (r === 4 && (c === 4 || c === 7)) return 0.14; // eye sockets
    if (r === 4 && (c === 5 || c === 6)) return 0.86; // nose bridge
    if (r >= 6 && r <= 7 && c >= 3 && c <= 8) return 0.88; // bright cheeks
    if (r === 8 && c >= 4 && c <= 7) return 0.35; // mouth shadow
    return 0.68;
  })
);

function mapX(x: number, w = 360, pad = 28) {
  return pad + (x / 10) * (w - 2 * pad);
}
function mapY(y: number, h = 240, pad = 24) {
  return h - pad - (y / 10) * (h - 2 * pad);
}

export const TopicExperimentLab: React.FC<TopicExperimentLabProps> = ({ experimentId, title }) => {
  // Interactive shared controls
  const [kVal, setKVal] = useState(3);
  const [metric, setMetric] = useState<'euclidean' | 'manhattan'>('euclidean');
  const [queryPt, setQueryPt] = useState({ x: 4.8, y: 4.5 });
  const [noise, setNoise] = useState(0.7);
  const [lr, setLr] = useState(0.2);
  const [wIterate, setWIterate] = useState(0.5);
  const [stepCount, setStepCount] = useState(0);
  const [threshold, setThreshold] = useState(0.5);
  const [svmC, setSvmC] = useState(1.2);
  const [treeDepth, setTreeDepth] = useState(2);
  const [treeCrit, setTreeCrit] = useState<'gini' | 'entropy'>('gini');
  const [rfTrees, setRfTrees] = useState(7);
  const [pcaAngle, setPcaAngle] = useState(34);
  const [pcaSpread, setPcaSpread] = useState(0.55);
  const [manifoldMethod, setManifoldMethod] = useState<'mds' | 'isomap' | 'lle'>('isomap');
  const [manifoldK, setManifoldK] = useState(10);
  const [kmK, setKmK] = useState(3);
  const [kmCentroids, setKmCentroids] = useState<Array<{ x: number; y: number }>>([
    { x: 1.5, y: 6.5 },
    { x: 5.0, y: 2.0 },
    { x: 8.5, y: 6.0 },
  ]);
  const [kmIter, setKmIter] = useState(0);
  const [faceWindowX, setFaceWindowX] = useState(2);
  const [faceWindowY, setFaceWindowY] = useState(2);
  const [faceTau, setFaceTau] = useState(0.62);
  const [polyDeg, setPolyDeg] = useState(3);
  const [scaleApplied, setScaleApplied] = useState(true);

  const handleSvgClick = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 360;
    const relY = ((e.clientY - rect.top) / rect.height) * 240;
    const x = Math.max(0.3, Math.min(9.7, ((relX - 28) / (360 - 56)) * 10));
    const y = Math.max(0.3, Math.min(9.7, ((240 - 24 - relY) / (240 - 48)) * 10));
    setQueryPt({ x: Number(x.toFixed(2)), y: Number(y.toFixed(2)) });
  };

  // Experiment branches
  const renderExperiment = () => {
    // 1. kNN
    if (experimentId === 'knn-interactive') {
      const pred = predictKNN(BASE_BINARY_DATA, queryPt, kVal, metric);
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg
              viewBox="0 0 360 240"
              onClick={handleSvgClick}
              className="w-full rounded-xl bg-[#0C0C0C] border border-white/10 cursor-crosshair"
            >
              {/* Axes grid */}
              {[2, 4, 6, 8].map((g) => (
                <g key={g} opacity={0.18}>
                  <line x1={mapX(g)} y1={20} x2={mapX(g)} y2={216} stroke="#BBCCD7" strokeDasharray="2 3" />
                  <line x1={28} y1={mapY(g)} x2={332} y2={mapY(g)} stroke="#BBCCD7" strokeDasharray="2 3" />
                </g>
              ))}
              {/* Neighbor connection lines */}
              {pred.neighbors.map((nb) => (
                <line
                  key={nb.index}
                  x1={mapX(queryPt.x)}
                  y1={mapY(queryPt.y)}
                  x2={mapX(nb.x)}
                  y2={mapY(nb.y)}
                  stroke={nb.label === 1 ? '#60A5FA' : '#F59E0B'}
                  strokeWidth={1.6}
                  strokeDasharray="4 3"
                />
              ))}
              {BASE_BINARY_DATA.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={mapX(pt.x)}
                  cy={mapY(pt.y)}
                  r={5}
                  fill={pt.label === 1 ? '#3B82F6' : '#F59E0B'}
                  stroke="#0C0C0C"
                  strokeWidth={1.5}
                />
              ))}
              {/* Query Star/Circle */}
              <circle
                cx={mapX(queryPt.x)}
                cy={mapY(queryPt.y)}
                r={7.5}
                fill={pred.predictedLabel === 1 ? '#60A5FA' : '#FBBF24'}
                stroke="#FFFFFF"
                strokeWidth={2.2}
              />
            </svg>
            <p className="text-[11px] text-[#8B95A1] mt-2">
              Click anywhere on the 2D coordinate plane to move query point ({queryPt.x}, {queryPt.y}).
            </p>
          </div>
          <div className="lg:col-span-5 space-y-4 text-xs">
            <div>
              <label className="flex justify-between text-[#D7E2EA] font-medium mb-1">
                <span>Neighbors k</span>
                <span className="font-mono text-[#BBCCD7]">k = {kVal}</span>
              </label>
              <input
                type="range"
                min={1}
                max={11}
                step={2}
                value={kVal}
                onChange={(e) => setKVal(Number(e.target.value))}
                className="w-full accent-blue-400"
              />
            </div>
            <div className="flex gap-2">
              {(['euclidean', 'manhattan'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMetric(m)}
                  className={`flex-1 py-2 rounded-lg border text-xs font-semibold capitalize cursor-pointer ${
                    metric === m
                      ? 'bg-[#D7E2EA] text-[#0C0C0C] border-white'
                      : 'bg-[#14161A] text-[#9BA6B2] border-white/10'
                  }`}
                >
                  {m} (L{m === 'euclidean' ? '2' : '1'})
                </button>
              ))}
            </div>
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#8B95A1]">Predicted Class:</span>
                <span className="font-bold text-white">
                  Class {pred.predictedLabel} ({pred.predictedLabel === 1 ? 'Blue' : 'Amber'})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1]">Vote Confidence:</span>
                <span className="font-mono text-emerald-400">{(pred.confidence * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1]">Closest Neighbor Dist:</span>
                <span className="font-mono text-[#BBCCD7]">{pred.neighbors[0]?.distance.toFixed(3)}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 2. Gaussian Naive Bayes
    if (experimentId === 'nb-interactive') {
      const nb = fitAndPredictGaussianNB(BASE_BINARY_DATA, queryPt);
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg
              viewBox="0 0 360 240"
              onClick={handleSvgClick}
              className="w-full rounded-xl bg-[#0C0C0C] border border-white/10 cursor-crosshair"
            >
              {[0, 1].map((c) => {
                const m = nb.means[c];
                const v = nb.variances[c];
                if (!m || !v) return null;
                return (
                  <ellipse
                    key={c}
                    cx={mapX(m.x)}
                    cy={mapY(m.y)}
                    rx={Math.sqrt(v.x) * 34}
                    ry={Math.sqrt(v.y) * 24}
                    fill={c === 1 ? 'rgba(59,130,246,0.12)' : 'rgba(245,158,11,0.12)'}
                    stroke={c === 1 ? '#60A5FA' : '#FBBF24'}
                    strokeDasharray="4 3"
                  />
                );
              })}
              {BASE_BINARY_DATA.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={mapX(pt.x)}
                  cy={mapY(pt.y)}
                  r={4.5}
                  fill={pt.label === 1 ? '#3B82F6' : '#F59E0B'}
                />
              ))}
              <circle
                cx={mapX(queryPt.x)}
                cy={mapY(queryPt.y)}
                r={7}
                fill={nb.predictedClass === 1 ? '#60A5FA' : '#FBBF24'}
                stroke="#FFF"
                strokeWidth={2}
              />
            </svg>
            <p className="text-[11px] text-[#8B95A1] mt-2">
              Click plot to inspect class-conditional 1σ Gaussian ellipses & live Bayes posteriors.
            </p>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-2">
              <p className="font-semibold text-[#D7E2EA]">Query ({queryPt.x}, {queryPt.y}) Bayes Inference</p>
              <div className="flex justify-between">
                <span className="text-[#8B95A1]">P(Class 0 | x) Posterior:</span>
                <span className="font-mono text-amber-300">{((nb.posteriors[0] ?? 0) * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1]">P(Class 1 | x) Posterior:</span>
                <span className="font-mono text-blue-300">{((nb.posteriors[1] ?? 0) * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-white/10">
                <span className="text-[#8B95A1]">MAP Prediction:</span>
                <span className="font-bold text-white">Class {nb.predictedClass}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setQueryPt({ x: 2.2, y: 2.0 })}
                className="py-2 rounded-lg bg-[#14161A] border border-white/10 text-[#D7E2EA] hover:border-white/30 cursor-pointer"
              >
                Sample Class 0 Core
              </button>
              <button
                type="button"
                onClick={() => setQueryPt({ x: 6.8, y: 6.4 })}
                className="py-2 rounded-lg bg-[#14161A] border border-white/10 text-[#D7E2EA] hover:border-white/30 cursor-pointer"
              >
                Sample Class 1 Core
              </button>
            </div>
          </div>
        </div>
      );
    }

    // 3. Linear Regression OLS + Noise
    if (experimentId === 'linear-reg-interactive') {
      const pts = [1, 2, 3, 4, 5, 6, 7, 8, 9].map((x, idx) => ({
        x,
        y: Math.max(0.5, Math.min(9.5, 0.82 * x + 1.1 + Math.sin(idx * 2.3) * noise * 1.4)),
      }));
      const ols = fitLinearRegressionOLS(pts);
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 360 240" className="w-full rounded-xl bg-[#0C0C0C] border border-white/10">
              {pts.map((p, i) => {
                const yHat = ols.slope * p.x + ols.intercept;
                return (
                  <g key={i}>
                    <line
                      x1={mapX(p.x)}
                      y1={mapY(p.y)}
                      x2={mapX(p.x)}
                      y2={mapY(yHat)}
                      stroke="#F43F5E"
                      strokeWidth={1.4}
                      strokeDasharray="3 2"
                    />
                    <circle cx={mapX(p.x)} cy={mapY(p.y)} r={4.5} fill="#60A5FA" />
                  </g>
                );
              })}
              <line
                x1={mapX(0.5)}
                y1={mapY(ols.slope * 0.5 + ols.intercept)}
                x2={mapX(9.5)}
                y2={mapY(ols.slope * 9.5 + ols.intercept)}
                stroke="#10B981"
                strokeWidth={2.5}
              />
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Observation Noise σ</span>
                <span className="font-mono text-[#BBCCD7]">{noise.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min={0}
                max={2.2}
                step={0.1}
                value={noise}
                onChange={(e) => setNoise(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5 font-mono">
              <p className="text-[#BBCCD7] font-sans font-semibold mb-1">
                ŷ = {ols.slope.toFixed(3)}x + {ols.intercept.toFixed(3)}
              </p>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">MAE:</span>
                <span className="text-white">{ols.metrics.mae.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">RMSE:</span>
                <span className="text-white">{ols.metrics.rmse.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">R² Score:</span>
                <span className="text-emerald-400">{ols.metrics.r2.toFixed(3)}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 4. Logistic Regression
    if (experimentId === 'logistic-interactive') {
      const model = trainLogisticRegression(BASE_BINARY_DATA, 160, 0.18);
      const probs = BASE_BINARY_DATA.map((pt) => sigmoid(model.w1 * pt.x + model.w2 * pt.y + model.b));
      const preds = probs.map((p) => (p >= threshold ? 1 : 0));
      const metrics = computeClassificationMetrics(
        BASE_BINARY_DATA.map((d) => d.label ?? 0),
        preds
      );
      // Decision line w1*x + w2*y + b = logit(threshold)
      const logitTau = Math.log(threshold / Math.max(1 - threshold, 1e-4));
      const yAt0 = (logitTau - model.b - model.w1 * 0.5) / (model.w2 || 0.01);
      const yAt9 = (logitTau - model.b - model.w1 * 9.5) / (model.w2 || 0.01);
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 360 240" className="w-full rounded-xl bg-[#0C0C0C] border border-white/10">
              <line
                x1={mapX(0.5)}
                y1={mapY(Math.max(0, Math.min(10, yAt0)))}
                x2={mapX(9.5)}
                y2={mapY(Math.max(0, Math.min(10, yAt9)))}
                stroke="#10B981"
                strokeWidth={2.4}
              />
              {BASE_BINARY_DATA.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={mapX(pt.x)}
                  cy={mapY(pt.y)}
                  r={5}
                  fill={pt.label === 1 ? '#3B82F6' : '#F59E0B'}
                  stroke={preds[idx] !== pt.label ? '#EF4444' : '#0C0C0C'}
                  strokeWidth={preds[idx] !== pt.label ? 2.5 : 1.2}
                />
              ))}
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Decision Threshold τ</span>
                <span className="font-mono text-[#BBCCD7]">{threshold.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min={0.15}
                max={0.85}
                step={0.05}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full accent-blue-400"
              />
            </div>
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Accuracy:</span>
                <span className="text-white">{(metrics.accuracy * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Precision / Recall:</span>
                <span className="text-blue-300">
                  {(metrics.precision * 100).toFixed(0)}% / {(metrics.recall * 100).toFixed(0)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">F1 Score:</span>
                <span className="text-emerald-400">{metrics.f1.toFixed(3)}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 5. SVM Margin & Support Vectors
    if (experimentId === 'svm-interactive') {
      const svm = trainLinearSVM(BASE_BINARY_DATA, svmC, 260, 0.025);
      const yLine = (x: number, offset: number) => (offset - svm.b - svm.w1 * x) / (svm.w2 || 0.01);
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 360 240" className="w-full rounded-xl bg-[#0C0C0C] border border-white/10">
              <line
                x1={mapX(0.5)}
                y1={mapY(Math.max(0, Math.min(10, yLine(0.5, 0))))}
                x2={mapX(9.5)}
                y2={mapY(Math.max(0, Math.min(10, yLine(9.5, 0))))}
                stroke="#FFFFFF"
                strokeWidth={2.2}
              />
              {[-1, 1].map((slab) => (
                <line
                  key={slab}
                  x1={mapX(0.5)}
                  y1={mapY(Math.max(0, Math.min(10, yLine(0.5, slab))))}
                  x2={mapX(9.5)}
                  y2={mapY(Math.max(0, Math.min(10, yLine(9.5, slab))))}
                  stroke="#94A3B8"
                  strokeWidth={1.3}
                  strokeDasharray="4 4"
                />
              ))}
              {BASE_BINARY_DATA.map((pt, idx) => {
                const isSV = svm.supportVectorIndices.includes(idx);
                return (
                  <circle
                    key={idx}
                    cx={mapX(pt.x)}
                    cy={mapY(pt.y)}
                    r={isSV ? 6.5 : 4.5}
                    fill={pt.label === 1 ? '#3B82F6' : '#F59E0B'}
                    stroke={isSV ? '#FFFFFF' : '#0C0C0C'}
                    strokeWidth={isSV ? 2 : 1}
                  />
                );
              })}
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Regularization Penalty C</span>
                <span className="font-mono text-[#BBCCD7]">{svmC.toFixed(1)}</span>
              </label>
              <input
                type="range"
                min={0.2}
                max={6.0}
                step={0.2}
                value={svmC}
                onChange={(e) => setSvmC(Number(e.target.value))}
                className="w-full accent-blue-400"
              />
            </div>
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Margin Width 2/||w||:</span>
                <span className="text-emerald-400">{svm.marginWidth.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Support Vectors:</span>
                <span className="text-white">{svm.supportVectorIndices.length} highlighted</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 6. Decision Trees
    if (experimentId === 'tree-interactive') {
      const root = buildDecisionTree(BASE_BINARY_DATA, treeDepth, treeCrit);
      const preds = BASE_BINARY_DATA.map((pt) => predictDecisionTree(root, pt));
      const metrics = computeClassificationMetrics(
        BASE_BINARY_DATA.map((d) => d.label ?? 0),
        preds
      );
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 360 240" className="w-full rounded-xl bg-[#0C0C0C] border border-white/10">
              {/* Root split line */}
              {root.feature && root.threshold !== undefined && (
                <line
                  x1={root.feature === 'x' ? mapX(root.threshold) : 28}
                  y1={root.feature === 'y' ? mapY(root.threshold) : 24}
                  x2={root.feature === 'x' ? mapX(root.threshold) : 332}
                  y2={root.feature === 'y' ? mapY(root.threshold) : 216}
                  stroke="#10B981"
                  strokeWidth={2.2}
                />
              )}
              {BASE_BINARY_DATA.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={mapX(pt.x)}
                  cy={mapY(pt.y)}
                  r={4.8}
                  fill={pt.label === 1 ? '#3B82F6' : '#F59E0B'}
                />
              ))}
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Max Depth</span>
                <span className="font-mono text-[#BBCCD7]">{treeDepth}</span>
              </label>
              <input
                type="range"
                min={1}
                max={4}
                step={1}
                value={treeDepth}
                onChange={(e) => setTreeDepth(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
            <div className="flex gap-2">
              {(['gini', 'entropy'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setTreeCrit(c)}
                  className={`flex-1 py-2 rounded-lg border font-semibold uppercase cursor-pointer ${
                    treeCrit === c
                      ? 'bg-[#D7E2EA] text-[#0C0C0C] border-white'
                      : 'bg-[#14161A] text-[#9BA6B2] border-white/10'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Root Split:</span>
                <span className="text-white">
                  {root.feature ?? 'Leaf'} ≤ {root.threshold?.toFixed(2) ?? '-'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Info Gain:</span>
                <span className="text-emerald-400">{(root.gain ?? 0).toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Train Accuracy:</span>
                <span className="text-white">{(metrics.accuracy * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 7. Random Forests
    if (experimentId === 'rf-interactive') {
      const forest = trainRandomForest(BASE_BINARY_DATA, rfTrees, 3, 42);
      const qRes = predictRandomForest(forest, queryPt);
      const preds = BASE_BINARY_DATA.map((pt) => predictRandomForest(forest, pt).prediction);
      const metrics = computeClassificationMetrics(
        BASE_BINARY_DATA.map((d) => d.label ?? 0),
        preds
      );
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg
              viewBox="0 0 360 240"
              onClick={handleSvgClick}
              className="w-full rounded-xl bg-[#0C0C0C] border border-white/10 cursor-crosshair"
            >
              {BASE_BINARY_DATA.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={mapX(pt.x)}
                  cy={mapY(pt.y)}
                  r={4.8}
                  fill={pt.label === 1 ? '#3B82F6' : '#F59E0B'}
                />
              ))}
              <circle
                cx={mapX(queryPt.x)}
                cy={mapY(queryPt.y)}
                r={7.5}
                fill={qRes.prediction === 1 ? '#60A5FA' : '#FBBF24'}
                stroke="#FFF"
                strokeWidth={2}
              />
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Bootstrap Trees (B)</span>
                <span className="font-mono text-[#BBCCD7]">{rfTrees}</span>
              </label>
              <input
                type="range"
                min={1}
                max={15}
                step={2}
                value={rfTrees}
                onChange={(e) => setRfTrees(Number(e.target.value))}
                className="w-full accent-blue-400"
              />
            </div>
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Ensemble Query Vote:</span>
                <span className="text-white">Class {qRes.prediction}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Tree Consensus Ratio:</span>
                <span className="text-emerald-400">{(qRes.voteRatio * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Forest Train Accuracy:</span>
                <span className="text-white">{(metrics.accuracy * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 8. PCA 2D
    if (experimentId === 'pca-interactive') {
      const rad = (pcaAngle * Math.PI) / 180;
      const pts = Array.from({ length: 18 }, (_, i) => {
        const u = (i - 8.5) * 0.42;
        const v = Math.sin(i * 1.9) * pcaSpread * 1.4;
        return {
          x: 5 + u * Math.cos(rad) - v * Math.sin(rad),
          y: 5 + u * Math.sin(rad) + v * Math.cos(rad),
        };
      });
      const pca = computePCA2D(pts);
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 360 240" className="w-full rounded-xl bg-[#0C0C0C] border border-white/10">
              {pts.map((p, i) => {
                const proj = pca.projected1D[i];
                return (
                  <g key={i}>
                    {proj && (
                      <line
                        x1={mapX(p.x)}
                        y1={mapY(p.y)}
                        x2={mapX(proj.reconX)}
                        y2={mapY(proj.reconY)}
                        stroke="#F43F5E"
                        strokeDasharray="2 2"
                        opacity={0.75}
                      />
                    )}
                    <circle cx={mapX(p.x)} cy={mapY(p.y)} r={4} fill="#60A5FA" />
                  </g>
                );
              })}
              {/* PC1 axis */}
              <line
                x1={mapX(pca.meanX - pca.eigenvectors[0][0] * 4)}
                y1={mapY(pca.meanY - pca.eigenvectors[0][1] * 4)}
                x2={mapX(pca.meanX + pca.eigenvectors[0][0] * 4)}
                y2={mapY(pca.meanY + pca.eigenvectors[0][1] * 4)}
                stroke="#10B981"
                strokeWidth={2.5}
              />
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Cloud Orientation</span>
                <span className="font-mono text-[#BBCCD7]">{pcaAngle}°</span>
              </label>
              <input
                type="range"
                min={0}
                max={160}
                value={pcaAngle}
                onChange={(e) => setPcaAngle(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Orthogonal Spread</span>
                <span className="font-mono text-[#BBCCD7]">{pcaSpread.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min={0.1}
                max={1.5}
                step={0.05}
                value={pcaSpread}
                onChange={(e) => setPcaSpread(Number(e.target.value))}
                className="w-full accent-blue-400"
              />
            </div>
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">PC1 Variance Ratio:</span>
                <span className="text-emerald-400">{(pca.explainedVarianceRatio[0] * 100).toFixed(1)}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Eigenvalues (λ₁, λ₂):</span>
                <span className="text-white">
                  {pca.eigenvalues[0].toFixed(2)}, {pca.eigenvalues[1].toFixed(2)}
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 9. Manifold Learning
    if (experimentId === 'manifold-interactive') {
      const roll = generateSwissRoll3D(110, 0.12, 7);
      const emb = computeManifold2DEmbedding(roll, manifoldMethod, manifoldK);
      const palette = ['#F59E0B', '#10B981', '#3B82F6', '#A855F7'];
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 360 240" className="w-full rounded-xl bg-[#0C0C0C] border border-white/10">
              {emb.map((p, i) => (
                <circle
                  key={i}
                  cx={180 + p.u * 40}
                  cy={120 - p.v * 40}
                  r={3.8}
                  fill={palette[p.label % palette.length]}
                  opacity={0.88}
                />
              ))}
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="grid grid-cols-3 gap-1.5">
              {(['mds', 'isomap', 'lle'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setManifoldMethod(m)}
                  className={`py-2 rounded-lg border font-bold uppercase cursor-pointer ${
                    manifoldMethod === m
                      ? 'bg-[#D7E2EA] text-[#0C0C0C] border-white'
                      : 'bg-[#14161A] text-[#9BA6B2] border-white/10'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Graph Neighbors k</span>
                <span className="font-mono text-[#BBCCD7]">k = {manifoldK}</span>
              </label>
              <input
                type="range"
                min={3}
                max={22}
                value={manifoldK}
                onChange={(e) => setManifoldK(Number(e.target.value))}
                className="w-full accent-blue-400"
              />
            </div>
            <p className="text-[#9BA6B2] leading-relaxed">
              {manifoldMethod === 'mds'
                ? 'MDS preserves straight Euclidean chords, compressing coiled layers into overlapping bands.'
                : manifoldMethod === 'isomap'
                ? 'Isomap traces k-NN surface geodesics, unfolding color bands cleanly along intrinsic arc length t.'
                : 'LLE preserves local barycentric neighbor weights around each ribbon patch.'}
            </p>
          </div>
        </div>
      );
    }

    // 10. k-Means Lloyd Step Simulator
    if (experimentId === 'kmeans-interactive') {
      const state = runKMeansStep(UNLABELED_CLUSTER_DATA, kmCentroids.slice(0, kmK));
      const palette = ['#3B82F6', '#10B981', '#F59E0B', '#EC4899'];
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 360 240" className="w-full rounded-xl bg-[#0C0C0C] border border-white/10">
              {UNLABELED_CLUSTER_DATA.map((pt, idx) => {
                const cIdx = state.assignments[idx] ?? 0;
                const cent = kmCentroids[cIdx];
                return (
                  <g key={idx}>
                    {cent && (
                      <line
                        x1={mapX(pt.x)}
                        y1={mapY(pt.y)}
                        x2={mapX(cent.x)}
                        y2={mapY(cent.y)}
                        stroke={palette[cIdx % palette.length]}
                        opacity={0.28}
                      />
                    )}
                    <circle cx={mapX(pt.x)} cy={mapY(pt.y)} r={5} fill={palette[cIdx % palette.length]} />
                  </g>
                );
              })}
              {kmCentroids.slice(0, kmK).map((c, idx) => (
                <rect
                  key={idx}
                  x={mapX(c.x) - 6}
                  y={mapY(c.y) - 6}
                  width={12}
                  height={12}
                  rx={2}
                  fill={palette[idx % palette.length]}
                  stroke="#FFFFFF"
                  strokeWidth={2}
                />
              ))}
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const next = runKMeansStep(UNLABELED_CLUSTER_DATA, kmCentroids.slice(0, kmK));
                  setKmCentroids((prev) => [...next.centroids, ...prev.slice(kmK)]);
                  setKmIter((v) => v + 1);
                }}
                className="flex-1 py-2 px-3 rounded-lg bg-[#D7E2EA] text-[#0C0C0C] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <StepForward className="w-3.5 h-3.5" />
                <span>Step Lloyd Update</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setKmCentroids([
                    { x: 1.5, y: 6.5 },
                    { x: 5.0, y: 2.0 },
                    { x: 8.5, y: 6.0 },
                    { x: 3.0, y: 8.5 },
                  ]);
                  setKmIter(0);
                }}
                className="py-2 px-3 rounded-lg bg-[#14161A] border border-white/10 text-[#D7E2EA] cursor-pointer"
                aria-label="Reset centroids"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Clusters k</span>
                <span className="font-mono text-[#BBCCD7]">k = {kmK}</span>
              </label>
              <input
                type="range"
                min={2}
                max={4}
                value={kmK}
                onChange={(e) => setKmK(Number(e.target.value))}
                className="w-full accent-blue-400"
              />
            </div>
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Lloyd Iterations:</span>
                <span className="text-white">{kmIter}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Current Inertia (WCSS):</span>
                <span className="text-emerald-400">{state.inertia.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 11. Face Detection Pipeline
    if (experimentId === 'face-pipeline-interactive') {
      const winSize = 6;
      const win = evaluateHaarWindow(FACE_GRID_12X12, faceWindowX, faceWindowY, winSize, faceTau);
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 240 240" className="w-full max-w-[300px] mx-auto rounded-xl bg-[#0C0C0C] border border-white/10">
              {FACE_GRID_12X12.map((row, r) =>
                row.map((val, c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 20}
                    y={r * 20}
                    width={19.5}
                    height={19.5}
                    fill={`rgb(${Math.round(val * 225)}, ${Math.round(val * 235)}, ${Math.round(val * 245)})`}
                  />
                ))
              )}
              <rect
                x={faceWindowX * 20}
                y={faceWindowY * 20}
                width={winSize * 20}
                height={winSize * 20}
                fill="none"
                stroke={win.isPositive ? '#10B981' : '#F43F5E'}
                strokeWidth={3}
              />
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Window X</span>
                <span className="font-mono">{faceWindowX}</span>
              </label>
              <input
                type="range"
                min={0}
                max={6}
                value={faceWindowX}
                onChange={(e) => setFaceWindowX(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Window Y</span>
                <span className="font-mono">{faceWindowY}</span>
              </label>
              <input
                type="range"
                min={0}
                max={6}
                value={faceWindowY}
                onChange={(e) => setFaceWindowY(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Threshold τ</span>
                <span className="font-mono">{faceTau.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min={0.35}
                max={0.85}
                step={0.03}
                value={faceTau}
                onChange={(e) => setFaceTau(Number(e.target.value))}
                className="w-full accent-blue-400"
              />
            </div>
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Haar Contrast Score:</span>
                <span className="text-white">{win.score.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Window Decision:</span>
                <span className={win.isPositive ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                  {win.isPositive ? 'FACE DETECTED' : 'BACKGROUND'}
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // 12. Foundations 1–8 Interactive Explorers (Gradient Descent / Scaling / Polynomial Bias-Variance)
    if (experimentId === 'math-gradient-step') {
      const grad = 2 * (wIterate - 3.0);
      const loss = (wIterate - 3.0) ** 2;
      const curvePts = Array.from({ length: 40 }, (_, i) => {
        const w = -1 + (i / 39) * 8;
        return `${30 + (w + 1) * 38},${210 - (w - 3) ** 2 * 11}`;
      }).join(' ');
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 360 240" className="w-full rounded-xl bg-[#0C0C0C] border border-white/10">
              <polyline fill="none" stroke="#60A5FA" strokeWidth={2.5} points={curvePts} />
              <circle
                cx={30 + (wIterate + 1) * 38}
                cy={Math.max(15, 210 - loss * 11)}
                r={7}
                fill="#10B981"
                stroke="#FFF"
                strokeWidth={2}
              />
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-3 text-xs">
            <div>
              <label className="flex justify-between text-[#D7E2EA] mb-1">
                <span>Learning Rate η</span>
                <span className="font-mono">{lr.toFixed(2)}</span>
              </label>
              <input
                type="range"
                min={0.05}
                max={0.95}
                step={0.05}
                value={lr}
                onChange={(e) => setLr(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  const res = stepLinearRegressionGD([{ x: 1, y: 3 }], wIterate, 0, lr * 0.5);
                  setWIterate(Number(res.slope.toFixed(3)));
                  setStepCount((s) => s + 1);
                }}
                className="flex-1 py-2 rounded-lg bg-[#D7E2EA] text-[#0C0C0C] font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Step Gradient</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setWIterate(0.5);
                  setStepCount(0);
                }}
                className="py-2 px-3 rounded-lg bg-[#14161A] border border-white/10 text-[#D7E2EA] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5 font-mono">
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Step #{stepCount} · w:</span>
                <span className="text-white">{wIterate.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Gradient ∇L:</span>
                <span className="text-amber-300">{grad.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8B95A1] font-sans">Loss (w-3)²:</span>
                <span className="text-emerald-400">{loss.toFixed(4)}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default Foundations Explorer (Polynomial Bias-Variance / Scaling)
    const trainErr = Math.max(0.02, 0.42 * Math.exp(-0.38 * polyDeg));
    const valErr = 0.09 + 0.31 * Math.exp(-0.55 * polyDeg) + 0.012 * Math.pow(Math.max(0, polyDeg - 3), 2);
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-7">
          <svg viewBox="0 0 360 240" className="w-full rounded-xl bg-[#0C0C0C] border border-white/10">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((deg) => {
              const x = 35 + (deg - 1) * 42;
              const tY = 200 - Math.max(0.02, 0.42 * Math.exp(-0.38 * deg)) * 340;
              const vY =
                200 -
                (0.09 + 0.31 * Math.exp(-0.55 * deg) + 0.012 * Math.pow(Math.max(0, deg - 3), 2)) * 340;
              return (
                <g key={deg}>
                  <circle cx={x} cy={tY} r={deg === polyDeg ? 6 : 3.5} fill="#10B981" />
                  <circle cx={x} cy={vY} r={deg === polyDeg ? 6 : 3.5} fill="#60A5FA" />
                </g>
              );
            })}
            <text x={35} y={28} fill="#10B981" fontSize="11">● Training Error</text>
            <text x={150} y={28} fill="#60A5FA" fontSize="11">● Validation Error</text>
          </svg>
        </div>
        <div className="lg:col-span-5 space-y-3 text-xs">
          <div>
            <label className="flex justify-between text-[#D7E2EA] mb-1">
              <span>Complexity / Degree</span>
              <span className="font-mono text-[#BBCCD7]">d = {polyDeg}</span>
            </label>
            <input
              type="range"
              min={1}
              max={8}
              value={polyDeg}
              onChange={(e) => setPolyDeg(Number(e.target.value))}
              className="w-full accent-blue-400"
            />
          </div>
          <button
            type="button"
            onClick={() => setScaleApplied(!scaleApplied)}
            className="w-full py-2 rounded-lg bg-[#14161A] border border-white/10 text-[#D7E2EA] cursor-pointer"
          >
            StandardScaler inside CV Pipeline: {scaleApplied ? 'ON (Leak-Free)' : 'OFF'}
          </button>
          <div className="p-3.5 rounded-xl bg-[#0C0C0C] border border-white/10 space-y-1.5 font-mono">
            <div className="flex justify-between">
              <span className="text-[#8B95A1] font-sans">Train MSE:</span>
              <span className="text-emerald-400">{trainErr.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#8B95A1] font-sans">Validation MSE:</span>
              <span className="text-blue-300">{valErr.toFixed(3)}</span>
            </div>
            <p className="text-[#9BA6B2] font-sans pt-1">
              {polyDeg <= 2
                ? 'Underfitting regime (High Bias).'
                : polyDeg <= 4
                ? 'Balanced generalization sweet spot.'
                : 'Overfitting regime (High Variance).'}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-xl bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] p-5 sm:p-6 editorial-shadow-sm">
      <div className="flex items-center gap-2 mb-4 pb-3 border-b border-white/15">
        <Sliders className="w-4 h-4 text-[#315CFF]" />
        <h4 className="text-sm sm:text-base font-bold text-[#F3F0E8]">{title}</h4>
      </div>
      {renderExperiment()}
    </div>
  );
};
