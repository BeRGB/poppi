export interface PoppiFeatureItem {
  title: string;
  description?: string | null;
  icon?: string | null;
}

export interface PoppiFeaturesModule {
  title?: string | null;
  description?: string | null;
  items: PoppiFeatureItem[];
}
