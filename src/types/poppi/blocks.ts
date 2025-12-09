import type { PoppiHeroModule } from './hero';
import type { PoppiSlalomModule } from './slalom';
import type { PoppiHighlightModule } from './highlight';
import type { PoppiContentModule } from './content';
import type { PoppiStatItem } from './stats';
import type { PoppiFeaturesModule } from './features';
import type { PoppiGridModule } from './grid';
import type { PoppiTestimonialModule } from './testimonial';
import type { PoppiPillarsModule } from './pillars';
import type { PoppiHowItWorksModule } from './howItWorks';
import type { PoppiFaqModule } from './faq';

export type PoppiBlock =
  | { hero: PoppiHeroModule }
  | { slalom: PoppiSlalomModule }
  | { highlight: PoppiHighlightModule }
  | { content: PoppiContentModule }
  | { stats: PoppiStatItem[] }
  | { features: PoppiFeaturesModule }
  | { grid: PoppiGridModule }
  | { testimonial: PoppiTestimonialModule }
  | { pillars: PoppiPillarsModule }
  | { howItWorks: PoppiHowItWorksModule }
  | { faq: PoppiFaqModule };

export type PoppiPage = PoppiBlock[];
