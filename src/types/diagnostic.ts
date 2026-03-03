export interface ProductInput {
  websiteUrl: string;
  targetUser: string;
  coreUserAction: string;
  revenueEvent: string;
}

export interface FunnelStep {
  step: number;
  action: string;
  description: string;
}

export interface FrictionPoint {
  title: string;
  stage: string;
  risk: string;
  impact: 'High' | 'Medium' | 'Low';
}

export interface Experiment {
  title: string;
  change: string;
  hypothesis: string;
  metric: string;
  priority: 'High' | 'Medium' | 'Low';
}

export interface MonetizationRisk {
  category: string;
  risk: string;
  recommendation: string;
}

export interface DiagnosticResult {
  funnelSteps: FunnelStep[];
  frictionPoints: FrictionPoint[];
  experiments: Experiment[];
  monetizationRisks: MonetizationRisk[];
  strategicLeverage: {
    focus: string;
    rationale: string;
  };
}
