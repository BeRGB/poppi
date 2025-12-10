export interface PoppiQaItem {
  question: string;
  answerTitle?: string;
  answer: string | string[];
  openByDefault?: boolean;
}

export interface PoppiQaModule {
  id?: string | null;
  title: string;
  description?: string | null;
  items: PoppiQaItem[];
}
