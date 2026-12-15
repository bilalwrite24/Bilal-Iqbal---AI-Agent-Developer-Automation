import React, { useState } from 'react';
import {
  GraduationCap,
  Users,
  Home,
  ShieldAlert,
  Sliders,
  AlertCircle,
} from 'lucide-react';
import {
  predictStudentPerformance,
  estimateHousePrice,
  classifyTextNaiveBayes,
  runKMeans,
  trainLogisticRegression,
  sigmoid,
  buildDecisionTree,
  predictDecisionTree,
  computeClassificationMetrics,
  Point2D,
} from '../../ml/mlMath';

type ArtifactId = 'student' | 'segmentation' | 'house' | 'spam' | 'workbench';

const DEFAULT_CUSTOMERS = [
  { name: 'Lead A', spend: 2.1, freq: 2.3 },
  { name: 'Lead B', spend: 2.6, freq: 1.8 },
  { name: 'Lead C', spend: 1.7, freq: 2.9 },
  { name: 'Lead D', spend: 7.4, freq: 2.2 },
  { name: 'Lead E', spend: 8.1, freq: 2.8 },
  { name: 'Lead F', spend: 7.7, freq: 1.6 },
  { name: 'Lead G', spend: 4.8, freq: 7.4 },
  { name: 'Lead H', spend: 5.3, freq: 8.0 },
  { name: 'Lead I', spend: 5.7, freq: 6.9 },
];

const BENCH_DATA: Point2D[] = [
  { x: 1.4, y: 2.0, label: 0 }, { x: 2.2, y: 1.7, label: 0 }, { x: 3.1, y: 2.9, label: 0 },
  { x: 4.1, y: 3.5, label: 0 }, { x: 4.8, y: 4.4, label: 0 }, { x: 5.1, y: 4.9, label: 1 },
  { x: 6.2, y: 6.0, label: 1 }, { x: 7.1, y: 6.8, label: 1 }, { x: 8.0, y: 7.2, label: 1 },
];

export const DigitalArtifactsHub: React.FC = () => {
  const [activeArtifact, setActiveArtifact] = useState<ArtifactId>('student');

  // 1. Student Performance
  const [studyHours, setStudyHours] = useState(14);
  const [attendance, setAttendance] = useState(88);
  const [priorGpa, setPriorGpa] = useState(3.4);
  const [practiceTests, setPracticeTests] = useState(5);
  const studentPred = predictStudentPerformance({
    studyHoursPerWeek: studyHours,
    attendancePct: attendance,
    priorGpa,
    practiceTestsCompleted: practiceTests,
  });

  // 2. Customer Segmentation Studio
  const [custK, setCustK] = useState(3);
  const [custSpendShift, setCustSpendShift] = useState(0);
  const shiftedCustomers = DEFAULT_CUSTOMERS.map((c, idx) => ({
    x: idx < 3 ? c.spend + custSpendShift : c.spend,
    y: c.freq,
  }));
  const segResult = runKMeans(shiftedCustomers, custK, 12, 11);

  // 3. House Price Estimator
  const [sqft, setSqft] = useState(2100);
  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [ageYears, setAgeYears] = useState(12);
  const [locTier, setLocTier] = useState<'urban' | 'suburban' | 'rural'>('suburban');
  const houseEst = estimateHousePrice({
    sqft,
    bedrooms,
    bathrooms,
    ageYears,
    locationTier: locTier,
  });

  // 4. Spam / News Classifier
  const [sampleText, setSampleText] = useState(
    'Urgent free bonus prize offer! Click to win cash reward now.'
  );
  const spamResult = classifyTextNaiveBayes(sampleText);

  // 5. Preprocessing & Model Evaluation Workbench
  const [wbAlgo, setWbAlgo] = useState<'logistic' | 'tree'>('logistic');
  const [wbThreshold, setWbThreshold] = useState(0.5);
  const [wbTreeDepth, setWbTreeDepth] = useState(2);
  const [wbApplyScale, setWbApplyScale] = useState(true);

  const wbDataset = wbApplyScale
    ? BENCH_DATA.map((d) => ({ x: (d.x - 4.7) / 2.1, y: (d.y - 4.4) / 2.0, label: d.label }))
    : BENCH_DATA;
  const wbLog = trainLogisticRegression(wbDataset, 120, 0.15);
  const wbTree = buildDecisionTree(wbDataset, wbTreeDepth, 'gini');
  const wbPreds =
    wbAlgo === 'logistic'
      ? wbDataset.map((p) => (sigmoid(wbLog.w1 * p.x + wbLog.w2 * p.y + wbLog.b) >= wbThreshold ? 1 : 0))
      : wbDataset.map((p) => predictDecisionTree(wbTree, p));
  const wbMetrics = computeClassificationMetrics(
    wbDataset.map((d) => d.label ?? 0),
    wbPreds
  );

  const artifacts = [
    { id: 'student' as const, label: '1. Student Performance Predictor', icon: GraduationCap },
    { id: 'segmentation' as const, label: '2. Customer Segmentation Studio', icon: Users },
    { id: 'house' as const, label: '3. House Price Estimator', icon: Home },
    { id: 'spam' as const, label: '4. Spam / News Classifier', icon: ShieldAlert },
    { id: 'workbench' as const, label: '5. Preprocessing & Eval Workbench', icon: Sliders },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 p-1.5 rounded-xl bg-white border-2 border-[#171717] editorial-shadow-sm">
        {artifacts.map((art) => {
          const Icon = art.icon;
          const active = activeArtifact === art.id;
          return (
            <button
              key={art.id}
              type="button"
              onClick={() => setActiveArtifact(art.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer ${
                active ? 'bg-[#171717] text-[#F3F0E8]' : 'text-[#4A4945] hover:text-[#171717] hover:bg-[#EAE5D9]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{art.label}</span>
            </button>
          );
        })}
      </div>

      {/* Artifact 1: Student Performance */}
      {activeArtifact === 'student' && (
        <div className="rounded-xl bg-white border-2 border-[#171717] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 editorial-shadow-sm">
          <div className="lg:col-span-7 space-y-4 text-xs">
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717]">
              Student Performance Predictor (Multiple Linear Model)
            </h3>
            <p className="text-[#4A4945]">
              Adjust study effort, attendance, prior GPA, and practice assessments to compute predicted final exam score.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="flex justify-between text-[#171717] font-semibold mb-1">
                  <span>Study Hours / Week</span>
                  <span className="font-mono text-[#315CFF] tabular-nums">{studyHours}h</span>
                </label>
                <input type="range" min={1} max={35} value={studyHours} onChange={(e) => setStudyHours(Number(e.target.value))} className="w-full accent-[#315CFF]" />
              </div>
              <div>
                <label className="flex justify-between text-[#171717] font-semibold mb-1">
                  <span>Attendance %</span>
                  <span className="font-mono text-[#315CFF] tabular-nums">{attendance}%</span>
                </label>
                <input type="range" min={40} max={100} value={attendance} onChange={(e) => setAttendance(Number(e.target.value))} className="w-full accent-[#315CFF]" />
              </div>
              <div>
                <label className="flex justify-between text-[#171717] font-semibold mb-1">
                  <span>Prior GPA (0–4.0)</span>
                  <span className="font-mono text-[#315CFF] tabular-nums">{priorGpa.toFixed(1)}</span>
                </label>
                <input type="range" min={1.5} max={4.0} step={0.1} value={priorGpa} onChange={(e) => setPriorGpa(Number(e.target.value))} className="w-full accent-[#315CFF]" />
              </div>
              <div>
                <label className="flex justify-between text-[#171717] font-semibold mb-1">
                  <span>Practice Tests</span>
                  <span className="font-mono text-[#315CFF] tabular-nums">{practiceTests}</span>
                </label>
                <input type="range" min={0} max={12} value={practiceTests} onChange={(e) => setPracticeTests(Number(e.target.value))} className="w-full accent-[#315CFF]" />
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 p-5 rounded-xl bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#B8C8B0]">Predicted Final Score</p>
              <div className="mt-2 flex items-baseline gap-3">
                <span className="font-display text-5xl font-extrabold text-[#F3F0E8] tabular-nums">{studentPred.predictedScore}</span>
                <span className="text-lg font-bold text-[#B8C8B0]">/ 100 (Grade {studentPred.grade})</span>
              </div>
            </div>
            <p className="text-[11px] text-[#D7E2EA]/80 mt-4 pt-3 border-t border-white/15 flex items-start gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#FF665A]" />
              <span>Educational linear model trained on parameterized weights for learning exploration, not institutional grading.</span>
            </p>
          </div>
        </div>
      )}

      {/* Artifact 2: Customer Segmentation Studio */}
      {activeArtifact === 'segmentation' && (
        <div className="rounded-xl bg-white border-2 border-[#171717] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 editorial-shadow-sm">
          <div className="lg:col-span-7">
            <svg viewBox="0 0 360 220" className="w-full rounded-xl bg-[#171717] border-2 border-[#171717]">
              {shiftedCustomers.map((pt, idx) => {
                const cIdx = segResult.assignments[idx] ?? 0;
                const pal = ['#315CFF', '#B8C8B0', '#FF665A', '#EAB308'];
                return (
                  <circle
                    key={idx}
                    cx={28 + pt.x * 30}
                    cy={200 - pt.y * 20}
                    r={5.5}
                    fill={pal[cIdx % pal.length]}
                  />
                );
              })}
              {segResult.centroids.map((c, idx) => (
                <rect
                  key={idx}
                  x={28 + c.x * 30 - 6}
                  y={200 - c.y * 20 - 6}
                  width={12}
                  height={12}
                  rx={2}
                  fill="#F3F0E8"
                  stroke="#171717"
                  strokeWidth={2}
                />
              ))}
            </svg>
          </div>
          <div className="lg:col-span-5 space-y-4 text-xs">
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717]">
              Customer Segmentation Studio (k-Means)
            </h3>
            <div>
              <label className="flex justify-between text-[#171717] font-semibold mb-1">
                <span>Segments k</span>
                <span className="font-mono text-[#315CFF]">k = {custK}</span>
              </label>
              <input type="range" min={2} max={4} value={custK} onChange={(e) => setCustK(Number(e.target.value))} className="w-full accent-[#315CFF]" />
            </div>
            <div>
              <label className="flex justify-between text-[#171717] font-semibold mb-1">
                <span>Cohort Spend Shift</span>
                <span className="font-mono text-[#315CFF]">+{custSpendShift.toFixed(1)}</span>
              </label>
              <input type="range" min={0} max={3.5} step={0.5} value={custSpendShift} onChange={(e) => setCustSpendShift(Number(e.target.value))} className="w-full accent-[#315CFF]" />
            </div>
            <div className="p-4 rounded-xl bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] font-mono space-y-1.5">
              <div className="flex justify-between">
                <span className="font-sans text-[#D7E2EA]/80">Total Inertia J:</span>
                <span className="text-[#B8C8B0] font-bold">{segResult.inertia.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-[#D7E2EA]/80">Lloyd Iterations:</span>
                <span className="text-[#F3F0E8] font-bold">{segResult.iterations}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Artifact 3: House Price Estimator */}
      {activeArtifact === 'house' && (
        <div className="rounded-xl bg-white border-2 border-[#171717] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 editorial-shadow-sm">
          <div className="lg:col-span-7 space-y-4 text-xs">
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717]">
              House Price Estimator (Hedonic Regression)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex justify-between text-[#171717] font-semibold mb-1">
                  <span>Living Area (sq ft)</span>
                  <span className="font-mono text-[#315CFF] tabular-nums">{sqft}</span>
                </label>
                <input type="range" min={750} max={4500} step={50} value={sqft} onChange={(e) => setSqft(Number(e.target.value))} className="w-full accent-[#315CFF]" />
              </div>
              <div>
                <label className="flex justify-between text-[#171717] font-semibold mb-1">
                  <span>Bedrooms / Bathrooms</span>
                  <span className="font-mono text-[#315CFF] tabular-nums">{bedrooms} bd / {bathrooms} ba</span>
                </label>
                <input type="range" min={1} max={6} value={bedrooms} onChange={(e) => setBedrooms(Number(e.target.value))} className="w-full accent-[#315CFF]" />
              </div>
              <div>
                <label className="flex justify-between text-[#171717] font-semibold mb-1">
                  <span>Property Age (Years)</span>
                  <span className="font-mono text-[#315CFF] tabular-nums">{ageYears} yrs</span>
                </label>
                <input type="range" min={0} max={60} value={ageYears} onChange={(e) => setAgeYears(Number(e.target.value))} className="w-full accent-[#315CFF]" />
              </div>
              <div>
                <label className="block text-[#171717] font-semibold mb-1">Location Tier</label>
                <div className="flex gap-1.5">
                  {(['urban', 'suburban', 'rural'] as const).map((t) => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setLocTier(t)}
                      className={`flex-1 py-1.5 rounded-lg border-2 capitalize font-semibold cursor-pointer transition-colors ${
                        locTier === t
                          ? 'bg-[#315CFF] text-white border-[#171717]'
                          : 'bg-[#F3F0E8] text-[#171717] border-[#171717]/25 hover:border-[#171717]'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 p-5 rounded-xl bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] flex flex-col justify-between">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#B8C8B0]">Estimated Fair Value</p>
              <p className="font-display text-4xl font-extrabold text-[#F3F0E8] mt-2 tabular-nums">
                ${houseEst.estimatedPrice.toLocaleString()}
              </p>
              <p className="text-xs font-mono text-[#B8C8B0] mt-1">
                ${houseEst.pricePerSqft} / sq ft · Tier Multiplier ×{houseEst.tierMultiplier}
              </p>
            </div>
            <p className="text-[11px] text-[#D7E2EA]/80 mt-4 pt-3 border-t border-white/15">
              Illustrative regression estimator demonstrating additive feature slopes &amp; location multipliers.
            </p>
          </div>
        </div>
      )}

      {/* Artifact 4: Spam / News Classification Tool */}
      {activeArtifact === 'spam' && (
        <div className="rounded-xl bg-white border-2 border-[#171717] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 editorial-shadow-sm">
          <div className="lg:col-span-7 space-y-3 text-xs">
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717]">
              Naive Bayes Spam &amp; Message Classifier
            </h3>
            <textarea
              rows={4}
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              className="w-full p-3.5 rounded-xl bg-[#F3F0E8] border-2 border-[#171717] text-sm text-[#171717] focus:outline-none focus:border-[#315CFF]"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSampleText('Urgent winner bonus! Click to claim free cash prize offer.')}
                className="px-3 py-1.5 rounded-lg bg-[#F3F0E8] border border-[#171717] text-[#171717] font-semibold hover:bg-[#EAE5D9] cursor-pointer"
              >
                Load Spam Sample
              </button>
              <button
                type="button"
                onClick={() => setSampleText('Team schedule update: project pipeline research report review meeting.')}
                className="px-3 py-1.5 rounded-lg bg-[#F3F0E8] border border-[#171717] text-[#171717] font-semibold hover:bg-[#EAE5D9] cursor-pointer"
              >
                Load Legitimate Sample
              </button>
            </div>
          </div>
          <div className="lg:col-span-5 p-5 rounded-xl bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] space-y-3 text-xs">
            <p className="text-xs font-mono uppercase tracking-wider text-[#B8C8B0]">Bayesian Log-Posterior Output</p>
            <p className={`font-display text-2xl font-bold uppercase ${spamResult.spamProbability >= 50 ? 'text-[#FF665A]' : 'text-[#B8C8B0]'}`}>
              {spamResult.label}
            </p>
            <div className="font-mono space-y-1">
              <div className="flex justify-between">
                <span className="text-[#D7E2EA]/80 font-sans">P(Spam | tokens):</span>
                <span className="text-[#FF665A] font-bold">{spamResult.spamProbability}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#D7E2EA]/80 font-sans">P(Ham | tokens):</span>
                <span className="text-[#B8C8B0] font-bold">{spamResult.hamProbability}%</span>
              </div>
            </div>
            <div className="pt-2 border-t border-white/15">
              <p className="text-[11px] text-[#D7E2EA]/80 mb-1.5">Token Log-Likelihoods:</p>
              <div className="flex flex-wrap gap-1.5">
                {spamResult.tokenContributions.map((t, i) => (
                  <span key={i} className="px-2 py-0.5 rounded bg-white/10 border border-white/15 font-mono text-[11px] text-[#F3F0E8]">
                    {t.token}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Artifact 5: Preprocessing & Model Evaluation Workbench */}
      {activeArtifact === 'workbench' && (
        <div className="rounded-xl bg-white border-2 border-[#171717] p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 editorial-shadow-sm">
          <div className="lg:col-span-6 space-y-4 text-xs">
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717]">
              Preprocessing &amp; Evaluation Workbench
            </h3>
            <div className="flex gap-2">
              {(['logistic', 'tree'] as const).map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setWbAlgo(a)}
                  className={`flex-1 py-2 rounded-lg border-2 font-semibold capitalize cursor-pointer transition-colors ${
                    wbAlgo === a
                      ? 'bg-[#315CFF] text-white border-[#171717]'
                      : 'bg-[#F3F0E8] text-[#171717] border-[#171717]/25 hover:border-[#171717]'
                  }`}
                >
                  {a === 'logistic' ? 'Logistic Regression' : 'Decision Tree (Gini)'}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setWbApplyScale(!wbApplyScale)}
              className="w-full py-2.5 rounded-lg bg-[#F3F0E8] border-2 border-[#171717] text-[#171717] font-mono font-bold hover:bg-[#EAE5D9] cursor-pointer"
            >
              Z-Score StandardScaler: {wbApplyScale ? 'ENABLED (μ=0, σ=1)' : 'DISABLED (Raw)'}
            </button>
            {wbAlgo === 'logistic' ? (
              <div>
                <label className="flex justify-between text-[#171717] font-semibold mb-1">
                  <span>Probability Threshold τ</span>
                  <span className="font-mono text-[#315CFF]">{wbThreshold.toFixed(2)}</span>
                </label>
                <input type="range" min={0.2} max={0.85} step={0.05} value={wbThreshold} onChange={(e) => setWbThreshold(Number(e.target.value))} className="w-full accent-[#315CFF]" />
              </div>
            ) : (
              <div>
                <label className="flex justify-between text-[#171717] font-semibold mb-1">
                  <span>Max Tree Depth</span>
                  <span className="font-mono text-[#315CFF]">{wbTreeDepth}</span>
                </label>
                <input type="range" min={1} max={4} value={wbTreeDepth} onChange={(e) => setWbTreeDepth(Number(e.target.value))} className="w-full accent-[#315CFF]" />
              </div>
            )}
          </div>
          <div className="lg:col-span-6 p-5 rounded-xl bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] space-y-4 text-xs">
            <p className="font-display uppercase tracking-wide text-[#F3F0E8] text-lg">Live Confusion Matrix &amp; Metrics</p>
            <div className="grid grid-cols-2 gap-2 text-center font-mono">
              <div className="p-3 rounded-lg bg-white/5 border border-white/15">
                <p className="text-[10px] text-[#D7E2EA]/80">TN (Actual 0, Pred 0)</p>
                <p className="text-lg font-bold text-[#B8C8B0] tabular-nums">{wbMetrics.confusionMatrix[0][0]}</p>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/15">
                <p className="text-[10px] text-[#D7E2EA]/80">FP (Actual 0, Pred 1)</p>
                <p className="text-lg font-bold text-[#FF665A] tabular-nums">{wbMetrics.confusionMatrix[0][1]}</p>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/15">
                <p className="text-[10px] text-[#D7E2EA]/80">FN (Actual 1, Pred 0)</p>
                <p className="text-lg font-bold text-amber-300 tabular-nums">{wbMetrics.confusionMatrix[1][0]}</p>
              </div>
              <div className="p-3 rounded-lg bg-white/5 border border-white/15">
                <p className="text-[10px] text-[#D7E2EA]/80">TP (Actual 1, Pred 1)</p>
                <p className="text-lg font-bold text-[#89A2FF] tabular-nums">{wbMetrics.confusionMatrix[1][1]}</p>
              </div>
            </div>
            <div className="flex justify-between font-mono pt-2 border-t border-white/15 tabular-nums">
              <span>Acc: {(wbMetrics.accuracy * 100).toFixed(1)}%</span>
              <span>Prec: {(wbMetrics.precision * 100).toFixed(1)}%</span>
              <span>Rec: {(wbMetrics.recall * 100).toFixed(1)}%</span>
              <span className="text-[#B8C8B0] font-bold">F1: {wbMetrics.f1.toFixed(3)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
