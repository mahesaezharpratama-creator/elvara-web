export interface ServiceTier {
  id: "essential" | "professional" | "enterprise";
  name: string;
  badge: string;
  shortDesc: string;
  basePrice: string;
  priceValue: number; // For calculator initial estimation
  duration: string;
  idealFor: string;
  keyFeatures: string[];
  featuresDetail: {
    description: string;
    techStack: string[];
    pages: string[];
  };
  highlight?: string;
}

export interface CalculatorItem {
  id: string;
  name: string;
  description: string;
  extraPrice: number;
  icon: string;
}

export interface AIRecommendation {
  recommendedTier: "Essential" | "Professional" | "Enterprise" | "Business Solution" | string;
  tierReasoning: string;
  suggestedSitemap: string[];
  technicalFeatures: string[];
  businessOutcome: string;
  estimatedTimeline: string;
  estimatedPriceRange: string;
}

export interface ProposalInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  businessName: string;
  selectedTier: string;
  message: string;
  aiConsultationDetails?: {
    desc: string;
    recomm: AIRecommendation;
  };
  customCalculatorConfig?: {
    addons: string[];
    totalEstimate: string;
  };
  submittedAt: string;
}
