import type { PoppiButton, PoppiDecorativeElement } from './common';

export interface PoppiHeroModule {
  title: string;
  subtitle?: string | null;
  description?: string | null;
  id?: string | null;
  backgroundDesktop: string;
  backgroundTablet?: string | null;
  backgroundMobile?: string | null;
  buttons?: PoppiButton[] | null;
  decorativeElements?: PoppiDecorativeElement[] | null;
  navLinks?: {
    label: string;
    href: string;
    highlight?: boolean;
  }[] | null;
}
