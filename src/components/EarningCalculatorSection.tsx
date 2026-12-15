import React, { useState } from 'react';
import {
  Calculator,
  AlertCircle,
  Check,
  ArrowRight,
  Clock,
  Calendar,
} from 'lucide-react';
import { ServiceTier, EarningScenario } from '../data/portfolioData';
import { AnimatedSectionHeading } from './motion/MotionPrimitives';

interface EarningCalculatorSectionProps {
  servicePricing: ServiceTier[];
  earningScenarios: EarningScenario[];
  calendlyUrl: string;
  onSelectTierForContact?: (tierTitle: string) => void;
}

export const EarningCalculatorSection: React.FC<EarningCalculatorSectionProps> = ({
  servicePricing,
  earningScenarios,
  calendlyUrl,
  onSelectTierForContact,
}) => {
  const [selectedScenarioIndex, setSelectedScenarioIndex] = useState(1);

  const [basicCount, setBasicCount] = useState(1);
  const [intermediateCount, setIntermediateCount] = useState(1);
  const [advancedCount, setAdvancedCount] = useState(0);
  const [maintenanceCount, setMaintenanceCount] = useState(2);

  const estimatedBasicTotal = basicCount * 325;
  const estimatedIntermediateTotal = intermediateCount * 750;
  const estimatedAdvancedTotal = advancedCount * 1800;
  const estimatedMaintenanceTotal = maintenanceCount * 200;
  const monthlyTotal =
    estimatedBasicTotal +
    estimatedIntermediateTotal +
    estimatedAdvancedTotal +
    estimatedMaintenanceTotal;

  return (
    <section id="pricing" className="py-24 bg-[#F3F0E8] border-t border-[#171717]/12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <AnimatedSectionHeading
          eyebrow="Service Pricing & Scenarios"
          title="Illustrative Service Pricing & Earning Scenarios"
          description="Transparent market pricing tiers for custom AI agents and workflow automations, alongside illustrative monthly earning potential models."
          align="center"
        />

        {/* Mandatory Transparency Disclaimer Banner */}
        <div className="mt-8 max-w-4xl mx-auto p-4 sm:p-5 rounded-2xl bg-[#FFF6E5] border-2 border-[#171717] text-[#171717] flex items-start gap-3.5 text-xs sm:text-sm editorial-shadow-sm">
          <AlertCircle className="w-5 h-5 text-[#FF665A] shrink-0 mt-0.5" />
          <div>
            <span className="font-extrabold uppercase tracking-wide text-[#171717]">
              ESTIMATED EARNING SCENARIOS DISCLAIMER:{' '}
            </span>
            The monthly figures and service pricing ranges shown below are illustrative models and market-based scenarios. They are designed to assist clients in budgeting project deliverables and estimating freelance capacity. They do{' '}
            <strong className="font-extrabold underline decoration-[#FF665A]">NOT</strong>{' '}
            represent guaranteed or actual personal earnings.
          </div>
        </div>

        {/* Part 1: Illustrative Service Pricing Grid */}
        <div className="mt-14">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="font-display text-3xl font-extrabold uppercase text-[#171717]">
                Service Pricing Tiers
              </h3>
              <p className="text-xs sm:text-sm text-[#52504A] mt-0.5">
                Standard scope ranges for bespoke AI developments and ongoing retainers
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {servicePricing.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 relative ${
                  tier.popular
                    ? 'bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] editorial-shadow-blue'
                    : 'bg-white text-[#171717] border border-[#171717]/20 hover:border-[#171717]'
                }`}
              >
                <div>
                  {tier.popular && (
                    <div className="mb-2 text-[11px] font-mono font-bold text-[#B8C8B0] uppercase tracking-wider">
                      Most Requested
                    </div>
                  )}

                  <h4 className="font-display text-2xl font-extrabold uppercase">{tier.title}</h4>

                  {/* Price */}
                  <div className="mt-4 mb-2">
                    <span
                      className={`font-display text-4xl font-extrabold tabular-nums ${
                        tier.popular ? 'text-[#F3F0E8]' : 'text-[#171717]'
                      }`}
                    >
                      {tier.priceRange}
                    </span>
                  </div>

                  <div
                    className={`flex items-center gap-1.5 text-xs font-mono font-semibold mb-4 ${
                      tier.popular ? 'text-[#FF665A]' : 'text-[#315CFF]'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Turnaround: {tier.turnaround}</span>
                  </div>

                  <p
                    className={`text-xs mb-5 leading-relaxed ${
                      tier.popular ? 'text-[#D8D3C8]' : 'text-[#52504A]'
                    }`}
                  >
                    {tier.idealFor}
                  </p>

                  {/* Deliverables list */}
                  <div
                    className={`space-y-2.5 pt-4 border-t ${
                      tier.popular ? 'border-white/15' : 'border-[#171717]/12'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-mono font-bold uppercase tracking-wider ${
                        tier.popular ? 'text-[#B8C8B0]' : 'text-[#52504A]'
                      }`}
                    >
                      Deliverables:
                    </p>
                    {tier.deliverables.map((item, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs">
                        <Check
                          className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                            tier.popular ? 'text-[#B8C8B0]' : 'text-[#315CFF]'
                          }`}
                        />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`mt-6 pt-4 border-t ${
                    tier.popular ? 'border-white/15' : 'border-[#171717]/12'
                  }`}
                >
                  <a
                    href="#contact"
                    onClick={() => onSelectTierForContact?.(tier.title)}
                    className={`w-full py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      tier.popular
                        ? 'bg-[#315CFF] hover:bg-[#FF665A] text-white'
                        : 'bg-[#171717] hover:bg-[#315CFF] text-[#F3F0E8]'
                    }`}
                  >
                    <span>Select &amp; Inquire</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Monthly Earning Milestone Scenarios */}
        <div className="mt-20 pt-16 border-t border-[#171717]/15">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h3 className="font-display text-3xl sm:text-4xl font-extrabold uppercase text-[#171717] tracking-tight">
              Illustrative Monthly Earning Scenarios
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-[#52504A]">
              Examining project volumes required to achieve target monthly revenue tiers ($500, $1,000, $2,000, $5,000+)
            </p>
            <p className="text-[11px] text-[#FF665A] font-mono font-bold mt-1">
              *Clearly labeled as estimated earning scenarios, not actual earnings.
            </p>
          </div>

          {/* Scenario Tabs */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 max-w-2xl mx-auto mb-8">
            {earningScenarios.map((scenario, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedScenarioIndex(idx)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 cursor-pointer border ${
                  selectedScenarioIndex === idx
                    ? 'bg-[#315CFF] text-white border-[#171717] editorial-shadow-sm'
                    : 'bg-white text-[#171717] border-[#171717]/20 hover:border-[#171717]'
                }`}
              >
                <span className="tabular-nums">{scenario.milestone}</span>
                <span
                  className={`text-[10px] font-mono ${
                    selectedScenarioIndex === idx ? 'text-white/85' : 'text-[#52504A]'
                  }`}
                >
                  · {scenario.label}
                </span>
              </button>
            ))}
          </div>

          {/* Active Scenario Card */}
          {earningScenarios[selectedScenarioIndex] && (
            <div className="max-w-4xl mx-auto rounded-3xl bg-white border-2 border-[#171717] editorial-shadow p-6 sm:p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#171717]/15">
                <div>
                  <span className="text-xs font-mono font-bold text-[#315CFF] uppercase tracking-wider">
                    Target Scenario: {earningScenarios[selectedScenarioIndex].label}
                  </span>
                  <h4 className="font-display text-4xl sm:text-5xl font-extrabold text-[#171717] mt-1 tabular-nums">
                    {earningScenarios[selectedScenarioIndex].milestone}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#52504A] mt-1">
                    {earningScenarios[selectedScenarioIndex].overview}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#B8C8B0]/45 border border-[#171717] text-left md:text-right shrink-0">
                  <p className="text-[11px] font-mono uppercase tracking-wider font-bold text-[#171717]/75">
                    Scenario Model
                  </p>
                  <p className="text-sm font-bold text-[#171717]">Estimated Revenue Plan</p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#52504A] mb-3">
                  Illustrative Project Mix to Reach This Target:
                </p>

                <div className="p-4 rounded-xl bg-[#171717] text-[#F3F0E8] mb-6 font-mono text-xs">
                  {earningScenarios[selectedScenarioIndex].breakdown}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 text-center">
                    <p className="font-display text-3xl font-extrabold text-[#171717] tabular-nums">
                      {earningScenarios[selectedScenarioIndex].deliverablesMix.basic}
                    </p>
                    <p className="text-xs text-[#52504A] mt-1">Basic ($150–$500)</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 text-center">
                    <p className="font-display text-3xl font-extrabold text-[#171717] tabular-nums">
                      {earningScenarios[selectedScenarioIndex].deliverablesMix.intermediate}
                    </p>
                    <p className="text-xs text-[#52504A] mt-1">Mid ($500–$1,000)</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 text-center">
                    <p className="font-display text-3xl font-extrabold text-[#171717] tabular-nums">
                      {earningScenarios[selectedScenarioIndex].deliverablesMix.advanced}
                    </p>
                    <p className="text-xs text-[#52504A] mt-1">Adv ($1,000–$3,000+)</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F3F0E8] border border-[#171717]/15 text-center">
                    <p className="font-display text-3xl font-extrabold text-[#171717] tabular-nums">
                      {earningScenarios[selectedScenarioIndex].deliverablesMix.maintenance}
                    </p>
                    <p className="text-xs text-[#52504A] mt-1">Retainers ($100–$300/mo)</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Part 3: Interactive Custom Scope / Earning Calculator */}
          <div className="mt-14 max-w-4xl mx-auto rounded-3xl bg-[#171717] text-[#F3F0E8] border-2 border-[#171717] editorial-shadow-blue p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-[#315CFF] flex items-center justify-center text-white shrink-0">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display text-2xl sm:text-3xl font-extrabold uppercase">
                    Interactive Project Scope Simulator
                  </h4>
                  <p className="text-xs text-[#D8D3C8]">
                    Adjust project deliverables to simulate estimated project investment and earning models
                  </p>
                </div>
              </div>

              <div className="px-4 py-2.5 rounded-xl bg-[#252422] border border-white/15 text-right shrink-0">
                <span className="text-[10px] font-mono uppercase font-bold text-[#B8C8B0] tracking-wider">
                  Simulated Monthly Total:
                </span>
                <p className="font-display text-3xl font-extrabold text-[#F3F0E8] tabular-nums">
                  ${monthlyTotal.toLocaleString()}
                </p>
              </div>
            </div>

            {/* Sliders Grid */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-[#21201E] border border-white/12">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-[#F3F0E8]">
                    Basic AI Projects ($150–$500)
                  </label>
                  <span className="text-xs font-bold text-[#B8C8B0] font-mono tabular-nums">
                    {basicCount} {basicCount === 1 ? 'project' : 'projects'} (~${estimatedBasicTotal})
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5"
                  step="1"
                  value={basicCount}
                  onChange={(e) => setBasicCount(Number(e.target.value))}
                  className="w-full accent-[#315CFF] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#D8D3C8]/65 mt-1 font-mono">
                  <span>0</span>
                  <span>5 projects</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#21201E] border border-white/12">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-[#F3F0E8]">
                    Intermediate AI Solutions ($500–$1,000)
                  </label>
                  <span className="text-xs font-bold text-[#B8C8B0] font-mono tabular-nums">
                    {intermediateCount} {intermediateCount === 1 ? 'project' : 'projects'} (~${estimatedIntermediateTotal})
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="4"
                  step="1"
                  value={intermediateCount}
                  onChange={(e) => setIntermediateCount(Number(e.target.value))}
                  className="w-full accent-[#315CFF] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#D8D3C8]/65 mt-1 font-mono">
                  <span>0</span>
                  <span>4 projects</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#21201E] border border-white/12">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-[#F3F0E8]">
                    Advanced AI Agents ($1,000–$3,000+)
                  </label>
                  <span className="text-xs font-bold text-[#FF665A] font-mono tabular-nums">
                    {advancedCount} {advancedCount === 1 ? 'agent' : 'agents'} (~${estimatedAdvancedTotal})
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="3"
                  step="1"
                  value={advancedCount}
                  onChange={(e) => setAdvancedCount(Number(e.target.value))}
                  className="w-full accent-[#FF665A] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#D8D3C8]/65 mt-1 font-mono">
                  <span>0</span>
                  <span>3 agents</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#21201E] border border-white/12">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-semibold text-[#F3F0E8]">
                    Maintenance Clients ($100–$300/mo)
                  </label>
                  <span className="text-xs font-bold text-[#B8C8B0] font-mono tabular-nums">
                    {maintenanceCount} {maintenanceCount === 1 ? 'client' : 'clients'} (~${estimatedMaintenanceTotal})
                  </span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="8"
                  step="1"
                  value={maintenanceCount}
                  onChange={(e) => setMaintenanceCount(Number(e.target.value))}
                  className="w-full accent-[#B8C8B0] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-[#D8D3C8]/65 mt-1 font-mono">
                  <span>0</span>
                  <span>8 retainers</span>
                </div>
              </div>
            </div>

            {/* Bottom Action */}
            <div className="mt-6 pt-5 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-xs text-[#D8D3C8]">
                Want to configure an exact scope tailored to your company&apos;s sales pipeline?
              </p>

              <a
                href={calendlyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-[#315CFF] hover:bg-[#FF665A] text-white font-bold text-xs flex items-center gap-2 transition-colors whitespace-nowrap"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>Book Strategy Call to Discuss Scope</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
