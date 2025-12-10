export interface PoppiHowItWorksStep {
  title: string;
  description?: string | null;
  image: string;
}

export interface PoppiHowItWorksModule {
  id?: string | null;
  title: string;
  description?: string | null;
  eyebrow?: string | null;
  steps: PoppiHowItWorksStep[];
}
