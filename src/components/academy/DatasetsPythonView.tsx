import React, { useState } from 'react';
import { Database, Code2, Copy, Check } from 'lucide-react';
import { REAL_DATASETS, PYTHON_SKLEARN_EXAMPLES } from '../../ml/datasetsAndPython';

export const DatasetsPythonView: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, code: string) => {
    navigator.clipboard?.writeText(code);
    setCopiedId(id);
    window.setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-10">
      {/* Section 1: Real Open-Source Datasets */}
      <div className="space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#315CFF] text-white flex items-center justify-center border border-[#171717]">
            <Database className="w-4 h-4" />
          </div>
          <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717]">
            Documented Open-Source Datasets ({REAL_DATASETS.length} Benchmarks)
          </h3>
        </div>
        <div className="grid grid-cols-1 gap-5">
          {REAL_DATASETS.map((ds) => (
            <div key={ds.id} className="rounded-xl bg-white border-2 border-[#171717] p-5 sm:p-6 space-y-4 editorial-shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-3 border-b border-[#171717]/15">
                <div>
                  <h4 className="font-display text-xl font-bold uppercase tracking-tight text-[#171717]">{ds.name}</h4>
                  <p className="text-xs text-[#4A4945] mt-0.5">{ds.source}</p>
                </div>
                <span className="text-xs font-mono font-bold text-[#1D6F42] bg-[#F3F0E8] px-2.5 py-1 rounded border border-[#171717]/20">
                  {ds.license}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="font-mono font-bold uppercase tracking-wider text-[#315CFF] mb-1">Size &amp; Target</p>
                  <p className="text-[#171717] font-semibold">{ds.sampleSize}</p>
                  <p className="text-[#4A4945] mt-1">{ds.targetVariable}</p>
                </div>
                <div>
                  <p className="font-mono font-bold uppercase tracking-wider text-[#315CFF] mb-1">Features</p>
                  <ul className="list-disc ml-4 text-[#4A4945] space-y-0.5">
                    {ds.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono font-bold uppercase tracking-wider text-[#315CFF] mb-1">Preprocessing &amp; Experiments</p>
                  <p className="text-[#4A4945] mb-2">{ds.preprocessingSummary}</p>
                  <ul className="list-disc ml-4 text-[#171717] space-y-0.5">
                    {ds.intendedExperiments.map((exp) => (
                      <li key={exp}>{exp}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Sample Rows Table */}
              <div className="overflow-x-auto pt-2">
                <table className="w-full text-left text-xs border-collapse bg-[#F3F0E8] border border-[#171717]/25 rounded-lg overflow-hidden">
                  <thead>
                    <tr className="border-b border-[#171717]/20 bg-[#EAE5D9] text-[#171717]">
                      {Object.keys(ds.sampleRows[0] || {}).map((col) => (
                        <th key={col} className="py-2 px-3 font-mono font-bold">{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#171717]/10 font-mono text-[#171717]">
                    {ds.sampleRows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {Object.values(row).map((val, cIdx) => (
                          <td key={cIdx} className="py-1.5 px-3 whitespace-nowrap">{String(val)}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Python & Scikit-Learn Code Examples */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#171717] text-[#B8C8B0] flex items-center justify-center border border-[#171717]">
              <Code2 className="w-4 h-4" />
            </div>
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#171717]">
              Python &amp; Scikit-Learn Code Repository ({PYTHON_SKLEARN_EXAMPLES.length} Examples)
            </h3>
          </div>
          <span className="text-xs font-mono text-[#4A4945]">
            Static Python reference snippets vs live TypeScript browser engine
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {PYTHON_SKLEARN_EXAMPLES.map((ex) => (
            <div key={ex.id} className="rounded-xl bg-white border-2 border-[#171717] p-5 space-y-3 flex flex-col justify-between editorial-shadow-sm">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold text-[#315CFF] uppercase tracking-wider">{ex.topicTag}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy(ex.id, ex.code)}
                    className="px-2.5 py-1 rounded-md bg-[#F3F0E8] border border-[#171717]/25 text-xs font-mono font-semibold text-[#171717] hover:border-[#171717] flex items-center gap-1 cursor-pointer"
                  >
                    {copiedId === ex.id ? <Check className="w-3 h-3 text-[#1D6F42]" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === ex.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <h4 className="font-display text-lg font-bold uppercase tracking-tight text-[#171717]">
                  {ex.number}. {ex.title}
                </h4>
                <p className="text-[11px] font-medium text-[#D94336]">{ex.executionNotice}</p>

                <pre className="p-3.5 rounded-lg bg-[#171717] border border-[#171717] text-[11px] font-mono text-[#F3F0E8] overflow-x-auto leading-relaxed">
                  <code>{ex.code}</code>
                </pre>
              </div>

              <div className="pt-2.5 border-t border-[#171717]/15 text-xs space-y-1">
                <p className="text-[#4A4945]">
                  <strong className="text-[#171717]">Inputs:</strong> {ex.inputSummary}
                </p>
                <p className="text-[#1D6F42] font-mono font-semibold">
                  <strong>Expected Output:</strong> {ex.expectedOutput}
                </p>
                <p className="text-[#4A4945]">{ex.mathInterpretation}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
