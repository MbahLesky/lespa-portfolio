import { z } from "zod";

/** App feedback, checked by the form and again by the route, like contact-schema.js. */
export const feedbackSchema = z.object({
  app: z.string().max(60),
  rating: z.number({ error: "Choose a rating from 1 to 5 stars." }).int().min(1).max(5),
  comment: z.string().trim().max(2000, "Please keep it under 2,000 characters."),
  name: z.string().trim().max(60, "Please keep your name under 60 characters."),
  contact: z.string().trim().max(120, "Please keep this under 120 characters."),
  // True when the sender wants only Lespa to read it.
  isPrivate: z.boolean(),
});
