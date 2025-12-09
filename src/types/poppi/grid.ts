export interface PoppiGridItem {
  title: string;
  description?: string | null;
  media?: string | null;
  href?: string | null;
}

export interface PoppiGridModule {
  title?: string | null;
  description?: string | null;
  items: PoppiGridItem[];
  columns?: number | null;
}
