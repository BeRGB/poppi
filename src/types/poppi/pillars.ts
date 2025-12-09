export interface PoppiPillarsItem {
  title: string;
  description?: string | null;
  icon?: string | null;
  iconClass?: string | null;
}

export interface PoppiPillarsModule {
  items: PoppiPillarsItem[];
}
