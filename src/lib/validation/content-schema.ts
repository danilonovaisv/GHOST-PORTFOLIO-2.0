import { z } from 'zod';

export const PortfolioCategorySchema = z.enum([
  'campanhas',
  'branding-packings',
  'videos-motions',
  'inteligencia-artificial',
  'websites-tech',
]);

export type PortfolioCategory = z.infer<typeof PortfolioCategorySchema>;

export const LocalizedStringSchema = z.object({
  pt: z.string().min(1),
  en: z.string().min(1),
});

export type LocalizedString = z.infer<typeof LocalizedStringSchema>;

export const CaseMediaItemSchema = z.object({
  id: z.string().min(1),
  type: z.enum(['image', 'video', 'youtube']),
  url: z.string().url(),
  posterUrl: z.string().url().optional(),
  caption: LocalizedStringSchema.optional(),
  aspectRatio: z.enum(['16:9', '1:1', '4:5', '21:9']).default('16:9'),
});

export type CaseMediaItem = z.infer<typeof CaseMediaItemSchema>;

export const GuidedCaseNarrativeSchema = z.object({
  challenge: LocalizedStringSchema,
  roleAndDirection: LocalizedStringSchema,
  creationAndExecution: LocalizedStringSchema,
  deliveryAndImpact: LocalizedStringSchema,
});

export type GuidedCaseNarrative = z.infer<typeof GuidedCaseNarrativeSchema>;

export const ProjectSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
  title: LocalizedStringSchema,
  subtitle: LocalizedStringSchema,
  client: z.string().min(1),
  year: z.number().int().min(2012).max(2030),
  category: PortfolioCategorySchema,
  categoryLabel: LocalizedStringSchema,
  tags: z.array(z.string().min(1)).min(1),
  featuredOnHome: z.boolean().default(false),
  featuredOnPortfolio: z.boolean().default(false),
  coverLandscapeUrl: z.string().url(),
  coverSquareUrl: z.string().url(),
  coverMediaType: z.enum(['image', 'video']).default('image'),
  narrative: GuidedCaseNarrativeSchema,
  gallery: z.array(CaseMediaItemSchema).min(1),
});

export type ProjectRecord = z.infer<typeof ProjectSchema>;

export const ClientBrandSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  logoUrl: z.string().url(),
});

export type ClientBrand = z.infer<typeof ClientBrandSchema>;

export const CompetencyPillarSchema = z.object({
  id: z.string().min(1),
  number: z.string().min(2),
  tier: z.enum(['primary', 'complementary']),
  keyword: LocalizedStringSchema,
  description: LocalizedStringSchema,
  detail: LocalizedStringSchema,
});

export type CompetencyPillar = z.infer<typeof CompetencyPillarSchema>;
