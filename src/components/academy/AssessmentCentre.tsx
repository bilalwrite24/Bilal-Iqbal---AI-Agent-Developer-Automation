import React, { useState, useEffect } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import { ASSESSMENT_QUESTIONS } from '../../ml/assessmentData';

const QUIZ_STORAGE_KEY = 'math461_quiz_answers_v1';

export const AssessmentCentre: React.FC = () => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(QUIZ_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(selectedAnswers));
    } catch {
      // Ignore storage errors
    }
  }, [selectedAnswers]);

  const categories = ['All', 'Conceptual', 'Mathematical', 'Numerical', 'Algorithmic', 'Scenario'];
  const filtered =
    categoryFilter === 'All'
      ? ASSESSMENT_QUESTIONS
      : ASSESSMENT_QUESTIONS.filter((q) => q.category === categoryFilter);

  const totalAnswered = Object.keys(selectedAnswers).length;
  const totalCorrect = ASSESSMENT_QUESTIONS.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      {/* Header & Persistent Score Summary */}
      <div className="rounded-2xl bg-white border-2 border-[#171717] editorial-shadow-sm p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#315CFF]">
            <Award className="w-4 h-4 text-[#FF665A]" />
            <span>MATH 461 Self-Assessment Bank ({ASSESSMENT_QUESTIONS.length} Questions)</span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold uppercase text-[#171717] mt-1">
            Conceptual, Numerical &amp; Algorithmic Mastery Check
          </h3>
        </div>

        <div className="flex items-center gap-4">
          <div className="px-4 py-2.5 rounded-xl bg-[#B8C8B0]/45 border border-[#171717] text-xs font-mono">
            <span className="text-[#171717]/75">Score: </span>
            <span className="text-[#171717] font-extrabold tabular-nums">
              {totalCorrect} / {ASSESSMENT_QUESTIONS.length}
            </span>
            <span className="text-[#52504A]"> ({totalAnswered} answered)</span>
          </div>
          <button
            type="button"
            onClick={() => setSelectedAnswers({})}
            className="px-3.5 py-2.5 rounded-xl bg-[#F3F0E8] hover:bg-[#171717] hover:text-white border border-[#171717]/25 text-xs font-bold text-[#171717] flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Quiz</span>
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategoryFilter(cat)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
              categoryFilter === cat
                ? 'bg-[#171717] text-[#F3F0E8] border-[#171717]'
                : 'bg-white text-[#52504A] border-[#171717]/20 hover:text-[#171717]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filtered.map((q, idx) => {
          const picked = selectedAnswers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;

          return (
            <div key={q.id} className="rounded-2xl bg-white border border-[#171717]/20 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52504A]">
                <span className="font-mono font-bold text-[#315CFF]">
                  Q{idx + 1} · Topic {q.topicNumber}: {q.topicTitle}
                </span>
                <span className="font-mono font-semibold text-[#171717]">{q.category}</span>
              </div>

              <h4 className="text-sm sm:text-base font-bold text-[#171717] leading-snug">
                {q.question}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {q.options.map((opt, optIdx) => {
                  const chosen = picked === optIdx;
                  const rightOption = optIdx === q.correctIndex;
                  let style =
                    'bg-[#F3F0E8] border-[#171717]/20 text-[#171717] hover:border-[#315CFF]';
                  if (isAnswered) {
                    if (rightOption) {
                      style = 'bg-[#B8C8B0] border-[#171717] text-[#171717] font-bold';
                    } else if (chosen) {
                      style = 'bg-[#FF665A]/25 border-[#FF665A] text-[#171717]';
                    }
                  }
                  return (
                    <button
                      key={optIdx}
                      type="button"
                      onClick={() =>
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [q.id]: optIdx,
                        }))
                      }
                      className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition-colors cursor-pointer flex items-start justify-between gap-2 ${style}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && rightOption && (
                        <CheckCircle2 className="w-4 h-4 text-[#171717] shrink-0 mt-0.5" />
                      )}
                      {isAnswered && chosen && !rightOption && (
                        <XCircle className="w-4 h-4 text-[#FF665A] shrink-0 mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`p-3 rounded-xl text-xs leading-relaxed border ${
                    isCorrect
                      ? 'bg-[#B8C8B0]/35 border-[#171717]/30 text-[#171717]'
                      : 'bg-[#FFF6E5] border-[#FF665A] text-[#171717]'
                  }`}
                >
                  <strong>{isCorrect ? 'Correct:' : 'Explanation:'}</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
