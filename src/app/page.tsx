'use client';

import { useState } from 'react';
import ProductForm from '@/components/ProductForm';
import DiagnosticDisplay from '@/components/DiagnosticDisplay';
import LoadingInterstitial from '@/components/LoadingInterstitial';
import Logo from '@/components/Logo';
import { analyzeFunnel } from '@/lib/analyzer';
import { ProductInput, DiagnosticResult } from '@/types/diagnostic';

export default function Home() {
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (data: ProductInput) => {
    setIsLoading(true);

    // Simulate analysis time for better UX
    setTimeout(() => {
      const diagnosticResult = analyzeFunnel(data);
      setResult(diagnosticResult);
      setIsLoading(false);
    }, 2000);
  };

  const handleReset = () => {
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50/30 to-indigo-50">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-6 py-12">
        {isLoading ? (
          <LoadingInterstitial />
        ) : !result ? (
          <div className="space-y-10">
            {/* Logo */}
            <div className="flex justify-center pt-8">
              <Logo />
            </div>

            {/* Headline */}
            <div className="text-center space-y-4">
              <h1 className="text-5xl font-bold text-zinc-900 leading-tight">
                Unlock your biggest
                <span className="block bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  revenue opportunities
                </span>
              </h1>
              <p className="text-xl text-zinc-600 max-w-2xl mx-auto leading-relaxed">
                Get a strategic analysis of your funnel with high-leverage experiments to accelerate growth.
              </p>
            </div>

            {/* Form */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20 p-8 md:p-10">
              <ProductForm onSubmit={handleSubmit} />
            </div>

            {/* What you'll get */}
            <div className="bg-gradient-to-br from-violet-50 to-indigo-50 border-2 border-violet-200/50 rounded-2xl p-8 shadow-lg">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-violet-900 text-lg">What you'll get</h3>
              </div>
              <ul className="space-y-3 text-violet-900">
                <li className="flex items-start gap-3">
                  <span className="text-violet-600 font-bold">→</span>
                  <span>Complete user journey map from discovery to revenue</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-violet-600 font-bold">→</span>
                  <span>Top 3 opportunities to improve conversion rates</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-violet-600 font-bold">→</span>
                  <span>High-impact experiments to accelerate growth</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-violet-600 font-bold">→</span>
                  <span>Revenue optimization recommendations you can implement today</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-violet-600 font-bold">→</span>
                  <span>Strategic priority: the highest-leverage action to take first</span>
                </li>
              </ul>
            </div>
          </div>
        ) : (
          <DiagnosticDisplay result={result} onReset={handleReset} />
        )}
      </div>
    </div>
  );
}
