import { ProductInput, DiagnosticResult } from '@/types/diagnostic';

function extractProductName(url: string): string {
  try {
    const domain = new URL(url.startsWith('http') ? url : `https://${url}`).hostname;
    const name = domain.replace('www.', '').split('.')[0];
    return name.charAt(0).toUpperCase() + name.slice(1);
  } catch {
    return 'this product';
  }
}

export function analyzeFunnel(input: ProductInput): DiagnosticResult {
  const { websiteUrl, targetUser, coreUserAction, revenueEvent } = input;
  const productName = extractProductName(websiteUrl);

  // 1. Funnel Hypothesis
  const funnelSteps = [
    {
      step: 1,
      action: 'Discovery',
      description: `${targetUser} discovers ${productName} through search, referral, or marketing`,
    },
    {
      step: 2,
      action: 'Land & Orient',
      description: `User lands on homepage/entry point and understands value proposition`,
    },
    {
      step: 3,
      action: 'Explore',
      description: `User browses to understand if ${productName} solves their need`,
    },
    {
      step: 4,
      action: 'Commitment Signal',
      description: `User takes action: ${coreUserAction}`,
    },
    {
      step: 5,
      action: 'Revenue Conversion',
      description: `User completes: ${revenueEvent}`,
    },
  ];

  // 2. Drop-Off Risk Analysis
  const frictionPoints = [
    {
      title: 'Value Clarity Gap',
      stage: 'Land & Orient',
      risk: `${targetUser} may not immediately understand why ${productName} is relevant to them or how it differs from alternatives. If the headline/hero section doesn't speak directly to their pain point, they bounce.`,
      impact: 'High' as const,
    },
    {
      title: 'Action Friction',
      stage: 'Commitment Signal',
      risk: `Getting users to ${coreUserAction} may require too many steps, unclear CTAs, or upfront commitment (signup walls, forms). Users abandon when effort exceeds perceived value.`,
      impact: 'High' as const,
    },
    {
      title: 'Revenue Conversion Hesitation',
      stage: 'Revenue Conversion',
      risk: `At the point of ${revenueEvent}, users may lack trust, clarity on pricing, or see unexpected costs. Timing matters—asking too early kills conversion, too late loses momentum.`,
      impact: 'High' as const,
    },
  ];

  // 3. Experiment Roadmap
  const experiments = [
    {
      title: 'Value Prop Clarity Test',
      change: `Rewrite hero section to lead with the specific outcome ${targetUser} cares about. Test 2-3 variants focused on pain point vs. solution vs. social proof.`,
      hypothesis: 'Clearer value prop will reduce bounce rate and increase progression to explore phase.',
      metric: 'Time on page, scroll depth, click-through to core action',
      priority: 'High' as const,
    },
    {
      title: 'Reduce Friction to Core Action',
      change: `Remove signup requirement before ${coreUserAction}. Let users experience value first, capture email after. Or reduce form fields by 50%.`,
      hypothesis: 'Lowering barrier to ${coreUserAction} increases activation and gives users proof of value.',
      metric: `% of visitors who complete: ${coreUserAction}`,
      priority: 'High' as const,
    },
    {
      title: 'Optimize Revenue Timing & Transparency',
      change: `Show pricing earlier in journey (remove surprises), or test soft commitment step before ${revenueEvent} (e.g., "Continue to payment").`,
      hypothesis: 'Transparency builds trust; reducing surprise increases follow-through on revenue event.',
      metric: `Conversion rate: ${coreUserAction} → ${revenueEvent}`,
      priority: 'Medium' as const,
    },
  ];

  // 4. Monetization Risks
  const monetizationRisks = [
    {
      category: 'Trust & Credibility',
      risk: `If ${targetUser} doesn't see signals of trustworthiness (reviews, credentials, transparency), they won't commit to ${revenueEvent}.`,
      recommendation: 'Add social proof, security badges, refund policy, or testimonials near revenue decision point.',
    },
    {
      category: 'Pricing Clarity',
      risk: `Hidden fees, unclear pricing structure, or surprise costs at ${revenueEvent} cause abandonment.`,
      recommendation: 'Make pricing visible and understandable before commitment. Show total cost upfront.',
    },
    {
      category: 'Value Demonstration',
      risk: `Users reach ${revenueEvent} without experiencing enough value from ${coreUserAction}. They don't see ROI.`,
      recommendation: `Ensure ${coreUserAction} delivers immediate, tangible value before asking for payment.`,
    },
    {
      category: 'Friction at Checkout',
      risk: `Payment flow has too many steps, form fields, or unclear errors. Users abandon at final step.`,
      recommendation: 'Streamline payment UX: guest checkout, autofill, clear error states, progress indicators.',
    },
  ];

  // 5. Strategic Leverage
  const strategicLeverage = {
    focus: `Remove friction from: ${coreUserAction}`,
    rationale: `This is the moment users signal intent. If they can't easily complete ${coreUserAction}, they never reach ${revenueEvent}. Everything downstream depends on activation. Focus here gives you:

1. More users experiencing value
2. Data to optimize the ${revenueEvent} step
3. Foundation for growth loops (engaged users refer others)

Without activation, nothing else matters. Fix this first.`,
  };

  return {
    funnelSteps,
    frictionPoints,
    experiments,
    monetizationRisks,
    strategicLeverage,
  };
}
