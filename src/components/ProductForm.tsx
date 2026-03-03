'use client';

import { useState } from 'react';
import { ProductInput } from '@/types/diagnostic';

interface ProductFormProps {
  onSubmit: (data: ProductInput) => void;
}

export default function ProductForm({ onSubmit }: ProductFormProps) {
  const [formData, setFormData] = useState<ProductInput>({
    websiteUrl: '',
    targetUser: '',
    coreUserAction: '',
    revenueEvent: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const isValid = Object.values(formData).every((value) => value.trim().length > 0);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="websiteUrl" className="block text-sm font-medium text-zinc-900 mb-2">
          Website URL
        </label>
        <input
          type="text"
          id="websiteUrl"
          value={formData.websiteUrl}
          onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
          placeholder="e.g., airbnb.com, shopify.com, stripe.com"
          className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
        />
      </div>

      <div>
        <label htmlFor="targetUser" className="block text-sm font-medium text-zinc-900 mb-2">
          Target User
        </label>
        <input
          type="text"
          id="targetUser"
          value={formData.targetUser}
          onChange={(e) => setFormData({ ...formData, targetUser: e.target.value })}
          placeholder="e.g., busy professionals, small business owners, freelancers"
          className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
        />
        <p className="mt-1.5 text-sm text-zinc-600">Who is this product for?</p>
      </div>

      <div>
        <label htmlFor="coreUserAction" className="block text-sm font-medium text-zinc-900 mb-2">
          Core User Action
        </label>
        <input
          type="text"
          id="coreUserAction"
          value={formData.coreUserAction}
          onChange={(e) => setFormData({ ...formData, coreUserAction: e.target.value })}
          placeholder="e.g., browse listings, search products, stream music"
          className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
        />
        <p className="mt-1.5 text-sm text-zinc-600">
          What users do to <span className="font-semibold text-violet-600">engage</span> with your product (not payment)
        </p>
      </div>

      <div>
        <label htmlFor="revenueEvent" className="block text-sm font-medium text-zinc-900 mb-2">
          Primary Revenue Event
        </label>
        <input
          type="text"
          id="revenueEvent"
          value={formData.revenueEvent}
          onChange={(e) => setFormData({ ...formData, revenueEvent: e.target.value })}
          placeholder="e.g., complete checkout, subscribe to premium, purchase credits"
          className="w-full px-4 py-3 rounded-lg border border-zinc-300 focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none transition-all"
        />
        <p className="mt-1.5 text-sm text-zinc-600">
          When users <span className="font-semibold text-emerald-600">pay you money</span>
        </p>
      </div>

      <button
        type="submit"
        disabled={!isValid}
        className="w-full py-3.5 px-6 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold hover:from-violet-700 hover:to-indigo-700 disabled:from-zinc-300 disabled:to-zinc-300 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl disabled:shadow-none"
      >
        Generate Diagnostic →
      </button>
    </form>
  );
}
