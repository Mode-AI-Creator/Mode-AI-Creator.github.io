import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const caseStudies = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/case" }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    kind: z.enum(["oss", "work"]).default("work"),
    stack: z.array(z.string()).default([]),
    metrics: z.array(z.string()).default([]),
    repo: z.string().optional(),
    status: z.string().optional(),
    order: z.number().default(99),
  }),
});

export const collections = { case: caseStudies };
