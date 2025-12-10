export interface PoppiQaItem {
  question: string;
  answer: string;
  openByDefault?: boolean;
}

export interface PoppiQaModule {
  id?: string | null;
  title: string;
  description?: string | null;
  items: PoppiQaItem[];
}
