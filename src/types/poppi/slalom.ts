import type { PoppiButton } from './common';

export interface PoppiSlalomItem {
  title: string;
  description?: string | null;
  icon?: string | null;
}

export interface PoppiSlalomModule {
  title: string;
  description?: string | null;
  id?: string | null;
  image: string;
  align?: 'left' | 'right';
  eyebrow?: string | null;
  button?: PoppiButton | null;
  bullets?: PoppiSlalomItem[] | null;
}
