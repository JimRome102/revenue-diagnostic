'use client';

import { DiagnosticResult } from '@/types/diagnostic';

interface DiagnosticDisplayProps {
  result: DiagnosticResult;
  onReset: () => void;
}

export default function DiagnosticDisplay({ result, onReset }: DiagnosticDisplayProps) {
  return (
    <div className="space-y-12 py-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
          Your Diagnostic
        </h1>
        <button
          onClick={onReset}
          className="px-5 py-2.5 text-sm font-medium text-violet-600 hover:text-white border-2 border-violet-600 rounded-lg hover:bg-violet-600 transition-all"
        >
          ← New Analysis
        </button>
      </div>

      {/* 1. Funnel Hypothesis */}
      <section className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-violet-100 shadow-lg">
        <h2 className="text-2xl font-bold text-zinc-900 mb-6">1. Funnel Hypothesis</h2>
        <div className="space-y-5">
          {result.funnelSteps.map((step) => (
            <div key={step.step} className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-indigo-500 text-white font-bold flex items-center justify-center shadow-md">
                {step.step}
              </div>
              <div className="flex-1 pt-1">
                <h3 className="font-bold text-zinc-900 text-lg">{step.action}</h3>
                <p className="text-zinc-600 mt-1.5 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Drop-Off Risk Analysis */}
      <section className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-red-100 shadow-lg">
        <h2 className="text-2xl font-bold text-zinc-900 mb-6">2. Drop-Off Risk Analysis</h2>
        <div className="space-y-5">
          {result.frictionPoints.map((friction, idx) => (
            <div key={idx} className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 rounded-xl p-6">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-zinc-900 text-lg">{friction.title}</h3>
                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                    friction.impact === 'High'
                      ? 'bg-red-600 text-white'
                      : friction.impact === 'Medium'
                      ? 'bg-yellow-500 text-white'
                      : 'bg-green-500 text-white'
                  }`}
                >
                  {friction.impact} Impact
                </span>
              </div>
              <p className="text-sm font-semibold text-red-700 mb-3">Stage: {friction.stage}</p>
              <p className="text-zinc-800 leading-relaxed">{friction.risk}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Experiment Roadmap */}
      <section className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-blue-100 shadow-lg">
        <h2 className="text-2xl font-bold text-zinc-900 mb-6">3. Experiment Roadmap</h2>
        <div className="space-y-6">
          {result.experiments.map((exp, idx) => (
            <div key={idx} className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-500 rounded-r-xl p-6 shadow-md">
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-zinc-900 text-lg">{exp.title}</h3>
                <span
                  className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                    exp.priority === 'High'
                      ? 'bg-purple-600 text-white'
                      : exp.priority === 'Medium'
                      ? 'bg-blue-600 text-white'
                      : 'bg-zinc-500 text-white'
                  }`}
                >
                  {exp.priority} Priority
                </span>
              </div>
              <div className="space-y-3">
                <div>
                  <span className="font-bold text-blue-900 text-sm">What to change:</span>
                  <p className="text-zinc-800 mt-1.5 leading-relaxed">{exp.change}</p>
                </div>
                <div>
                  <span className="font-bold text-blue-900 text-sm">Why it might work:</span>
                  <p className="text-zinc-800 mt-1.5 leading-relaxed">{exp.hypothesis}</p>
                </div>
                <div>
                  <span className="font-bold text-blue-900 text-sm">Metric to measure:</span>
                  <p className="text-zinc-800 mt-1.5 leading-relaxed">{exp.metric}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Monetization Risks */}
      <section className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 border border-amber-100 shadow-lg">
        <h2 className="text-2xl font-bold text-zinc-900 mb-6">4. Monetization Risks</h2>
        <div className="space-y-5">
          {result.monetizationRisks.map((risk, idx) => (
            <div key={idx} className="bg-gradient-to-br from-amber-50 to-yellow-50 border-2 border-amber-300 rounded-xl p-6">
              <h3 className="font-bold text-amber-900 mb-3 text-lg">{risk.category}</h3>
              <p className="text-zinc-800 mb-4 leading-relaxed">{risk.risk}</p>
              <div className="flex gap-3 items-start bg-white/70 rounded-lg p-4 border border-amber-200">
                <span className="text-emerald-600 font-bold text-lg flex-shrink-0">✓</span>
                <p className="text-zinc-900 font-medium leading-relaxed">{risk.recommendation}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Strategic Leverage */}
      <section className="bg-gradient-to-br from-violet-100 via-indigo-100 to-purple-100 border-4 border-violet-300 rounded-2xl p-8 shadow-2xl">
        <h2 className="text-3xl font-bold text-zinc-900 mb-6">
          5. Strategic Leverage: Fix This First
        </h2>
        <div className="space-y-5">
          <div className="bg-white rounded-xl p-6 border-2 border-violet-300 shadow-lg">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <span className="text-white text-xl font-bold">🎯</span>
              </div>
              <h3 className="font-bold text-xl text-violet-900">
                {result.strategicLeverage.focus}
              </h3>
            </div>
          </div>
          <div className="bg-white/80 rounded-xl p-6 text-zinc-900 whitespace-pre-line leading-relaxed text-lg">
            {result.strategicLeverage.rationale}
          </div>
        </div>
      </section>
    </div>
  );
}
