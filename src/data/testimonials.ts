/**
 * Client and manager testimonials.
 *
 * TODO(Awadh): none are confirmed yet. Ask Cadabams, Kaika AI, EVAA or SRS Classes for one line each.
 * NEVER invent or paraphrase a quote. Only add text the person actually wrote and agreed to publish.
 * The section stays hidden while this array is empty.
 */

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  /** Case study slug in projects.ts, if the quote is about a specific project. */
  project?: string;
}

export const testimonials: Testimonial[] = [];

export const showTestimonials = testimonials.length > 0;
