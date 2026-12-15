import React from 'react';
import { CheckCircle2, Layers, AlertCircle } from 'lucide-react';
import { SEMESTER_PROJECT } from '../../ml/semesterProjectData';

export const SemesterProjectView: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* Header Banner */}
      <div className="rounded-2xl bg-white border-2 border-[#171717] editorial-shadow-sm p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#315CFF]">
          <Layers className="w-4 h-4" />
          <span>End-to-End MATH 461 Semester Project</span>
        </div>
        <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#171717]">
          {SEMESTER_PROJECT.title}
        </h3>
        <p className="text-sm font-bold text-[#315CFF]">{SEMESTER_PROJECT.subtitle}</p>
        <p className="text-sm text-[#52504A] leading-relaxed">{SEMESTER_PROJECT.abstract}</p>

        <div className="p-3.5 rounded-xl bg-[#FFF6E5] border border-[#171717]/30 text-xs text-[#171717] flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-[#FF665A] shrink-0 mt-0.5" />
          <span>{SEMESTER_PROJECT.educationalNotice}</span>
        </div>
      </div>

      {/* 9-Stage Pipeline Walkthrough */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {SEMESTER_PROJECT.stages.map((st) => (
          <div
            key={st.stageNumber}
            className="rounded-2xl bg-white border border-[#171717]/20 p-5 flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2.5">
              <p className="text-xs font-mono font-bold text-[#315CFF]">{st.deliverable}</p>
              <h4 className="text-base font-bold text-[#171717]">{st.title}</h4>
              <p className="text-xs text-[#52504A] leading-relaxed">{st.summary}</p>
              <ul className="space-y-1.5 pt-1">
                {st.keyOutputs.map((out, i) => (
                  <li key={i} className="flex items-start gap-1.5 text-xs text-[#171717]/85">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#315CFF] shrink-0 mt-0.5" />
                    <span>{out}</span>
                  </li>
                ))}
              </ul>
            </div>

            {st.formulaOrMetric && (
              <div className="p-2.5 rounded-lg bg-[#171717] font-mono text-[11px] text-[#B8C8B0]">
                {st.formulaOrMetric}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 15 Required Deliverables Checklist */}
      <div className="rounded-2xl bg-white border-2 border-[#171717] p-6">
        <h4 className="font-display text-2xl font-extrabold uppercase text-[#171717] mb-4">
          15 Capstone Verification Deliverables
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {SEMESTER_PROJECT.checklist15.map((item) => (
            <div
              key={item}
              className="p-3 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 text-xs font-medium text-[#171717] flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 text-[#315CFF] shrink-0" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
