export interface PoppiFaqItem {
  question: string;
  answer: string;
  openByDefault?: boolean | null;
}

export interface PoppiFaqModule {
  title?: string | null;
  description?: string | null;
  items: PoppiFaqItem[];
}
