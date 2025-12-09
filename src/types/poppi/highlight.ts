export interface PoppiHighlightItem {
  title: string;
  description?: string | null;
  icon?: string | null;
}

export interface PoppiHighlightModule {
  title?: string | null;
  description?: string | null;
  items: PoppiHighlightItem[];
}
