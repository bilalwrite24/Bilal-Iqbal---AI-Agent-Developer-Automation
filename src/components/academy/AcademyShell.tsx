import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  BookOpen,
  FlaskConical,
  Cpu,
  Database,
  Award,
  Layers,
  ClipboardCheck,
  CheckCircle2,
  Bot,
} from 'lucide-react';
import { SYLLABUS_TOPICS, SyllabusUnit } from '../../ml/syllabusData';
import { TopicDetailView } from './TopicDetailView';
import { LabsHub } from './LabsHub';
import { DigitalArtifactsHub } from './DigitalArtifactsHub';
import { DatasetsPythonView } from './DatasetsPythonView';
import { AssessmentCentre } from './AssessmentCentre';
import { SemesterProjectView } from './SemesterProjectView';
import { VerificationDashboard } from './VerificationDashboard';

export type AcademySectionTab =
  | 'overview'
  | 'topics'
  | 'labs'
  | 'artifacts'
  | 'datasets'
  | 'assessment'
  | 'project'
  | 'verification';

const PROGRESS_STORAGE_KEY = 'math461_completed_topics_v1';

interface AcademyShellProps {
  onBackToPortfolio: () => void;
  onAskChatbot: (prompt: string) => void;
}

export const AcademyShell: React.FC<AcademyShellProps> = ({
  onBackToPortfolio,
  onAskChatbot,
}) => {
  const [activeTab, setActiveTab] = useState<AcademySectionTab>('overview');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [unitFilter, setUnitFilter] = useState<'All' | SyllabusUnit>('All');

  const [completedTopicIds, setCompletedTopicIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(completedTopicIds));
    } catch {
      // Ignore storage write issues
    }
  }, [completedTopicIds]);

  const toggleComplete = (topicId: string) => {
    setCompletedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const selectedTopicIndex = SYLLABUS_TOPICS.findIndex((t) => t.id === selectedTopicId);
  const selectedTopic = selectedTopicIndex >= 0 ? SYLLABUS_TOPICS[selectedTopicIndex] : null;

  const openTopic = (id: string) => {
    setSelectedTopicId(id);
    setActiveTab('topics');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const subNav = [
    { id: 'overview' as const, label: 'Overview', icon: BookOpen },
    { id: 'topics' as const, label: '19 Topics', icon: Layers },
    { id: 'labs' as const, label: 'Interactive Labs & 3D', icon: FlaskConical },
    { id: 'artifacts' as const, label: '5 Digital Artifacts', icon: Cpu },
    { id: 'datasets' as const, label: 'Datasets & Python', icon: Database },
    { id: 'assessment' as const, label: 'Assessment (32 Qs)', icon: Award },
    { id: 'project' as const, label: 'Semester Project', icon: Layers },
    { id: 'verification' as const, label: 'Verification Matrix', icon: ClipboardCheck },
  ];

  const filteredTopics =
    unitFilter === 'All'
      ? SYLLABUS_TOPICS
      : SYLLABUS_TOPICS.filter((t) => t.unit === unitFilter);

  const completionPct = Math.round((completedTopicIds.length / SYLLABUS_TOPICS.length) * 100);

  return (
    <div className="min-h-screen bg-[#F3F0E8] text-[#171717] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Academy Header Bar */}
        <div className="rounded-3xl bg-white border-2 border-[#171717] editorial-shadow p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <button
                type="button"
                onClick={onBackToPortfolio}
                className="px-3 py-1.5 rounded-lg bg-[#F3F0E8] hover:bg-[#171717] hover:text-[#F3F0E8] border border-[#171717]/25 text-xs font-bold text-[#171717] flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to Portfolio</span>
              </button>
              <span className="text-xs font-mono font-bold text-[#315CFF]">
                MATH 461 · Fall 2026 Interactive Academy
              </span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold uppercase text-[#171717] tracking-tight leading-none">
              Machine Learning Academy &amp; Three.js Labs
            </h1>
            <p className="mt-3 text-sm text-[#52504A] max-w-3xl leading-relaxed">
              Complete interactive mastery hub authored by Bilal Iqbal (MSc Mathematics, BZU): all 19 syllabus
              topics, 5 Three.js 3D laboratories, step-by-step algorithm animations, 5 working ML artifacts, and 32
              graded assessment questions.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 shrink-0">
            <div className="px-4 py-3 rounded-2xl bg-[#B8C8B0]/45 border border-[#171717] text-xs">
              <p className="text-[#171717]/75 font-semibold">Syllabus Mastery</p>
              <p className="text-lg font-extrabold font-mono text-[#171717] tabular-nums">
                {completedTopicIds.length} / 19 ({completionPct}%)
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onAskChatbot(
                  'Explain how Bilal connects MSc Mathematics and MATH 461 ML concepts to AI agents.'
                )
              }
              className="px-4 py-3 rounded-2xl bg-[#315CFF] hover:bg-[#171717] text-white border border-[#171717] font-bold text-xs flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Bot className="w-4 h-4" />
              <span>Ask ML Tutor</span>
            </button>
          </div>
        </div>

        {/* Academy Sub-Navigation */}
        <nav
          aria-label="ML Academy Sections"
          className="flex flex-wrap gap-2 p-2 rounded-2xl bg-white border border-[#171717]/20"
        >
          {subNav.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  if (tab.id !== 'topics') setSelectedTopicId(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#171717] text-[#F3F0E8]'
                    : 'text-[#52504A] hover:text-[#171717] hover:bg-[#F3F0E8]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* SECTION 1: Overview Dashboard */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: 'Mandatory Syllabus Topics', val: '19', sub: 'Foundations → Face Detection' },
                { label: '2D & 3D Interactive Labs', val: '15+', sub: '10 2D + 5 Three.js 3D Scenes' },
                { label: 'Working Digital Artifacts', val: '5', sub: 'Real In-Browser ML Calculators' },
                { label: 'Assessment Questions', val: '32', sub: 'Instant Feedback & Persistence' },
              ].map((kpi) => (
                <div key={kpi.label} className="p-5 rounded-2xl bg-white border border-[#171717]/20">
                  <p className="font-display text-4xl font-extrabold text-[#171717] tabular-nums">
                    {kpi.val}
                  </p>
                  <p className="text-xs font-bold text-[#171717] mt-1">{kpi.label}</p>
                  <p className="text-[11px] text-[#52504A] mt-0.5">{kpi.sub}</p>
                </div>
              ))}
            </div>

            {/* Quick Navigation Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <button
                type="button"
                onClick={() => setActiveTab('topics')}
                className="p-6 rounded-2xl bg-white border-2 border-[#171717] hover:border-[#315CFF] editorial-shadow-sm text-left transition-all cursor-pointer"
              >
                <p className="text-xs font-mono font-bold text-[#315CFF]">Curriculum</p>
                <h3 className="font-display text-2xl font-extrabold uppercase text-[#171717] mt-1">
                  Explore All 19 Topics
                </h3>
                <p className="text-xs text-[#52504A] mt-2 leading-relaxed">
                  Every algorithm includes mathematical derivations, worked examples, live SVG experiments, and checkpoints.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('labs')}
                className="p-6 rounded-2xl bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] editorial-shadow-blue text-left transition-all cursor-pointer"
              >
                <p className="text-xs font-mono font-bold text-[#B8C8B0]">Three.js &amp; Animations</p>
                <h3 className="font-display text-2xl font-extrabold uppercase text-white mt-1">
                  Launch Interactive 3D &amp; Labs
                </h3>
                <p className="text-xs text-[#D8D3C8] mt-2 leading-relaxed">
                  Orbit 3D Regression, SVM, PCA, Swiss Roll, and k-Means geometries plus 8 step-by-step animations.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('artifacts')}
                className="p-6 rounded-2xl bg-[#B8C8B0]/45 border-2 border-[#171717] editorial-shadow-sm text-left transition-all cursor-pointer"
              >
                <p className="text-xs font-mono font-bold text-[#FF665A]">Practical Calculators</p>
                <h3 className="font-display text-2xl font-extrabold uppercase text-[#171717] mt-1">
                  Test 5 Digital Artifacts
                </h3>
                <p className="text-xs text-[#171717]/80 mt-2 leading-relaxed">
                  Run Student Predictor, Customer Segmentation, House Price Estimator, Spam Classifier, and Model Workbench.
                </p>
              </button>
            </div>

            {/* Topic Directory Preview */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#171717]">
                  Complete MATH 461 Curriculum Index
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('topics')}
                  className="text-xs font-bold text-[#315CFF] hover:text-[#171717] cursor-pointer"
                >
                  Open Filterable View →
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SYLLABUS_TOPICS.map((t) => {
                  const done = completedTopicIds.includes(t.id);
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => openTopic(t.id)}
                      className="p-4 rounded-2xl bg-white border border-[#171717]/20 hover:border-[#315CFF] text-left transition-colors cursor-pointer flex flex-col justify-between gap-2"
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="font-bold text-[#315CFF]">Topic {t.number}</span>
                        {done && <CheckCircle2 className="w-4 h-4 text-[#171717]" />}
                      </div>
                      <p className="text-sm font-bold text-[#171717] leading-snug">{t.title}</p>
                      <p className="text-[11px] text-[#52504A]">{t.unit}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* SECTION 2: 19 Syllabus Topics Directory OR Selected Topic Detail */}
        {activeTab === 'topics' &&
          (selectedTopic ? (
            <TopicDetailView
              topic={selectedTopic}
              isCompleted={completedTopicIds.includes(selectedTopic.id)}
              onToggleComplete={toggleComplete}
              onBackToTopics={() => setSelectedTopicId(null)}
              onPrevTopic={
                selectedTopicIndex > 0
                  ? () => openTopic(SYLLABUS_TOPICS[selectedTopicIndex - 1].id)
                  : undefined
              }
              onNextTopic={
                selectedTopicIndex < SYLLABUS_TOPICS.length - 1
                  ? () => openTopic(SYLLABUS_TOPICS[selectedTopicIndex + 1].id)
                  : undefined
              }
            />
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    'All',
                    'Foundations',
                    'Supervised Learning',
                    'Unsupervised Learning',
                    'Integrated Application',
                  ] as const
                ).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnitFilter(u)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      unitFilter === u
                        ? 'bg-[#171717] text-[#F3F0E8] border-[#171717]'
                        : 'bg-white text-[#52504A] border-[#171717]/20 hover:text-[#171717]'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredTopics.map((topic) => {
                  const done = completedTopicIds.includes(topic.id);
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => openTopic(topic.id)}
                      className="p-5 rounded-2xl bg-white border border-[#171717]/20 hover:border-[#315CFF] editorial-shadow-sm text-left transition-all cursor-pointer flex flex-col justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center justify-between text-xs font-mono mb-2">
                          <span className="font-bold text-[#315CFF]">
                            {topic.number < 10 ? `0${topic.number}` : topic.number} · {topic.unit}
                          </span>
                          {done && <CheckCircle2 className="w-4 h-4 text-[#171717]" />}
                        </div>
                        <h3 className="text-base font-bold text-[#171717]">{topic.title}</h3>
                        <p className="text-xs text-[#52504A] mt-1.5 leading-relaxed">{topic.shortDesc}</p>
                      </div>
                      <span className="text-xs font-bold text-[#315CFF]">
                        Open Lesson &amp; Interactive Lab →
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

        {/* SECTION 3: Interactive Labs & 3D */}
        {activeTab === 'labs' && <LabsHub />}

        {/* SECTION 4: 5 Digital Artifacts */}
        {activeTab === 'artifacts' && <DigitalArtifactsHub />}

        {/* SECTION 5: Datasets & Python */}
        {activeTab === 'datasets' && <DatasetsPythonView />}

        {/* SECTION 6: Assessment Center */}
        {activeTab === 'assessment' && <AssessmentCentre />}

        {/* SECTION 7: Semester Project */}
        {activeTab === 'project' && <SemesterProjectView />}

        {/* SECTION 8: Feature Verification Dashboard */}
        {activeTab === 'verification' && <VerificationDashboard />}
      </div>
    </div>
  );
};
