import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  BookOpen,
  Code2,
  AlertTriangle,
} from 'lucide-react';
import { SyllabusTopic } from '../../ml/syllabusData';
import { TopicExperimentLab } from './TopicExperimentLab';

interface TopicDetailViewProps {
  topic: SyllabusTopic;
  isCompleted: boolean;
  onToggleComplete: (topicId: string) => void;
  onBackToTopics: () => void;
  onPrevTopic?: () => void;
  onNextTopic?: () => void;
}

export const TopicDetailView: React.FC<TopicDetailViewProps> = ({
  topic,
  isCompleted,
  onToggleComplete,
  onBackToTopics,
  onPrevTopic,
  onNextTopic,
}) => {
  const [quizChoice, setQuizChoice] = useState<Record<number, number>>({});

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#171717]/15">
        <button
          type="button"
          onClick={onBackToTopics}
          className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#EAE5D9] border border-[#171717]/25 text-xs font-bold text-[#171717] flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All 19 Syllabus Topics</span>
        </button>

        <div className="flex items-center gap-2">
          {onPrevTopic && (
            <button
              type="button"
              onClick={onPrevTopic}
              className="px-3 py-2 rounded-xl bg-white border border-[#171717]/20 text-xs font-bold text-[#171717] hover:bg-[#EAE5D9] cursor-pointer"
            >
              ← Prev
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleComplete(topic.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 border cursor-pointer transition-colors ${
              isCompleted
                ? 'bg-[#B8C8B0] text-[#171717] border-[#171717]'
                : 'bg-[#315CFF] text-white border-[#171717]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isCompleted ? 'Completed' : 'Mark Topic Complete'}</span>
          </button>
          {onNextTopic && (
            <button
              type="button"
              onClick={onNextTopic}
              className="px-3 py-2 rounded-xl bg-white border border-[#171717]/20 text-xs font-bold text-[#171717] hover:bg-[#EAE5D9] flex items-center gap-1 cursor-pointer"
            >
              <span>Next</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Topic Header */}
      <div className="rounded-2xl bg-white border-2 border-[#171717] editorial-shadow-sm p-6 sm:p-8">
        <p className="text-xs font-mono font-bold text-[#315CFF]">
          Topic {topic.number} of 19 · {topic.unit}
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase text-[#171717] mt-1 leading-none">
          {topic.title}
        </h2>
        <p className="mt-2.5 text-sm sm:text-base text-[#52504A]">{topic.shortDesc}</p>
      </div>

      {/* 5W Core Conceptual Framework */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: '1. What It Is', body: topic.what },
          { label: '2. Why It Matters', body: topic.why },
          { label: '3. How It Works', body: topic.how },
          { label: '4. Where It Is Used', body: topic.where },
          { label: '5. When To Use It', body: topic.when },
        ].map((card) => (
          <div key={card.label} className="p-5 rounded-2xl bg-white border border-[#171717]/20 space-y-2">
            <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#315CFF]">
              {card.label}
            </h3>
            <p className="text-xs sm:text-sm text-[#171717]/85 leading-relaxed">{card.body}</p>
          </div>
        ))}
      </div>

      {/* Mathematical Formulation & Variables */}
      <div className="rounded-2xl bg-white border border-[#171717]/25 p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#315CFF]">
          <BookOpen className="w-4 h-4" />
          <span>6–7. Mathematical Formulation &amp; Variable Glossary</span>
        </div>
        <div className="p-4 rounded-xl bg-[#171717] font-mono text-sm sm:text-base text-[#B8C8B0] overflow-x-auto">
          {topic.formulaLatex}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {topic.variables.map((v) => (
            <div
              key={v.symbol}
              className="p-3 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 flex items-start gap-3 text-xs"
            >
              <span className="font-mono font-bold text-[#171717] shrink-0 px-2 py-0.5 rounded bg-white border border-[#171717]/20">
                {v.symbol}
              </span>
              <span className="text-[#52504A]">{v.meaning}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Experiment Lab for this Topic */}
      <TopicExperimentLab experimentId={topic.experimentId} title={`10. ${topic.experimentTitle}`} />

      {/* Worked Numerical Example + Algorithm Walkthrough */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-white border border-[#171717]/20 p-6 space-y-3">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#315CFF]">
            8. Worked Numerical Example — {topic.workedExample.title}
          </h3>
          <p className="text-xs text-[#F3F0E8] font-mono bg-[#171717] p-3 rounded-lg">
            Given: {topic.workedExample.given}
          </p>
          <ol className="list-decimal ml-4 space-y-1.5 text-xs sm:text-sm text-[#171717]/85">
            {topic.workedExample.steps.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <p className="text-xs sm:text-sm font-mono font-bold text-[#315CFF] pt-2 border-t border-[#171717]/12">
            Result: {topic.workedExample.result}
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-[#171717]/20 p-6 space-y-3">
          <h3 className="text-sm font-mono font-bold uppercase tracking-wider text-[#315CFF]">
            9. Step-by-Step Algorithm Walkthrough
          </h3>
          <ol className="list-decimal ml-4 space-y-2 text-xs sm:text-sm text-[#171717]/85">
            {topic.algorithmWalkthrough.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>
      </div>

      {/* Python & Scikit-Learn Snippets (kept on high-contrast Ink Black code blocks) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="rounded-2xl bg-[#171717] text-[#F3F0E8] border border-[#171717] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#F3F0E8]">
            <span className="flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-[#FF665A]" />
              11. Python From-Scratch Reference
            </span>
            <span className="font-mono text-[10px] text-[#B8C8B0]">Static Code Reference</span>
          </div>
          <pre className="p-3.5 rounded-xl bg-[#0F0F0F] border border-white/10 font-mono text-[11px] text-[#F3F0E8] overflow-x-auto leading-relaxed">
            <code>{topic.pythonCode}</code>
          </pre>
        </div>

        <div className="rounded-2xl bg-[#171717] text-[#F3F0E8] border border-[#171717] p-5 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-[#F3F0E8]">
            <span className="flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-[#B8C8B0]" />
              12. Scikit-Learn Production Pattern
            </span>
            <span className="font-mono text-[10px] text-[#B8C8B0]">Static Code Reference</span>
          </div>
          <pre className="p-3.5 rounded-xl bg-[#0F0F0F] border border-white/10 font-mono text-[11px] text-[#F3F0E8] overflow-x-auto leading-relaxed">
            <code>{topic.sklearnCode}</code>
          </pre>
        </div>
      </div>

      {/* Evaluation Metrics, Interpretation & Limitations */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-white border border-[#171717]/20 space-y-2">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#315CFF]">
            13. Evaluation Metrics
          </h4>
          <ul className="list-disc ml-4 text-xs sm:text-sm text-[#171717]/85 space-y-1">
            {topic.evaluationMetrics.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
        <div className="p-5 rounded-2xl bg-white border border-[#171717]/20 space-y-2">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#315CFF]">
            14. Result Interpretation
          </h4>
          <p className="text-xs sm:text-sm text-[#52504A] leading-relaxed">
            {topic.resultInterpretation}
          </p>
        </div>
        <div className="p-5 rounded-2xl bg-[#FFF6E5] border border-[#171717]/30 space-y-2">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#FF665A] flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5" />
            15. Limitations &amp; Failure Cases
          </h4>
          <ul className="list-disc ml-4 text-xs sm:text-sm text-[#171717]/85 space-y-1">
            {topic.limitations.map((lim) => (
              <li key={lim}>{lim}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Topic Checkpoint Questions */}
      <div className="rounded-2xl bg-white border-2 border-[#171717] p-6 space-y-4">
        <h3 className="font-display text-2xl font-extrabold uppercase text-[#171717]">
          16. Topic Mastery Checkpoint
        </h3>
        {topic.assessmentQuestions.map((q, qIdx) => {
          const picked = quizChoice[qIdx];
          const answered = picked !== undefined;
          return (
            <div key={qIdx} className="p-4 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 space-y-3">
              <p className="text-sm font-bold text-[#171717]">{q.question}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {q.options.map((opt, optIdx) => {
                  const isCorrectOpt = optIdx === q.correctIndex;
                  const isChosen = picked === optIdx;
                  let cls = 'bg-white border-[#171717]/20 text-[#171717] hover:border-[#315CFF]';
                  if (answered) {
                    if (isCorrectOpt) cls = 'bg-[#B8C8B0] border-[#171717] text-[#171717] font-bold';
                    else if (isChosen) cls = 'bg-[#FF665A]/25 border-[#FF665A] text-[#171717]';
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() => setQuizChoice((p) => ({ ...p, [qIdx]: optIdx }))}
                      className={`p-2.5 rounded-lg border text-left text-xs flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                    >
                      <span>{opt}</span>
                      {answered && isCorrectOpt && <CheckCircle2 className="w-4 h-4 text-[#171717] shrink-0" />}
                      {answered && isChosen && !isCorrectOpt && <XCircle className="w-4 h-4 text-[#FF665A] shrink-0" />}
                    </button>
                  );
                })}
              </div>
              {answered && (
                <p className="text-xs text-[#52504A]">
                  <strong className="text-[#171717]">Explanation:</strong> {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
