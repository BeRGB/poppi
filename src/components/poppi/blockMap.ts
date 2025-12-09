import Hero from './blocks/Hero.astro';
import Slalom from './blocks/Slalom.astro';
import Highlight from './blocks/Highlight.astro';
import Content from './blocks/Content.astro';
import Stats from './blocks/Stats.astro';
import Features from './blocks/Features.astro';
import Grid from './blocks/Grid.astro';
import Testimonial from './blocks/Testimonial.astro';
import Pillars from './blocks/Pillars.astro';
import HowItWorks from './blocks/HowItWorks.astro';
import Faq from './blocks/Faq.astro';

export const poppiBlockMap = {
  hero: Hero,
  slalom: Slalom,
  highlight: Highlight,
  content: Content,
  stats: Stats,
  features: Features,
  grid: Grid,
  testimonial: Testimonial,
  pillars: Pillars,
  howItWorks: HowItWorks,
  faq: Faq
} as const;

export type PoppiBlockKey = keyof typeof poppiBlockMap;
