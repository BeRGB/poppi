export interface PoppiTestimonialItem {
  quote: string;
  name: string;
  role?: string | null;
  avatar?: string | null;
}

export interface PoppiTestimonialModule {
  title?: string | null;
  intervalMs?: number | null;
  items: PoppiTestimonialItem[];
}
