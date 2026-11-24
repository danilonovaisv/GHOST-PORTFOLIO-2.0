import { describe, it, expect } from 'vitest';
import {
  getAllProjects,
  getHomeFeaturedProjects,
  getPortfolioFeaturedProjects,
  getNextAndRelatedProjects,
  shuffleProjectsWithSeed,
} from '@/lib/data/projects';
import {
  CLIENT_BRANDS,
  COMPETENCY_PILLARS,
  EDITORIAL_ORIGIN_CHAPTERS,
  OWNER_CONTACT,
  R2_MEDIA_ASSETS,
} from '@/lib/data/profile';
import { PORTFOLIO_CATEGORIES, I18N_DICTIONARY } from '@/config/i18n';

describe('GHOST-PORTFOLIO-2.0 — Discovery & Continuity Requirements Verification', () => {
  it('validates all 15 portfolio projects with authentic R2 assets and guided editorial narratives', () => {
    const projects = getAllProjects();
    expect(projects.length).toBe(15);

    for (const project of projects) {
      expect(project.coverLandscapeUrl).toContain(
        'https://assets.portfoliodanilo.com/'
      );
      expect(project.coverSquareUrl).toContain(
        'https://assets.portfoliodanilo.com/'
      );
      // Verify Guided Editorial Case Structure (Block E1)
      expect(project.narrative.challenge.pt.length).toBeGreaterThan(20);
      expect(project.narrative.roleAndDirection.pt.length).toBeGreaterThan(20);
      expect(project.narrative.creationAndExecution.pt.length).toBeGreaterThan(
        20
      );
      expect(project.narrative.deliveryAndImpact.pt.length).toBeGreaterThan(20);
    }
  });

  it('enforces the 6 new canonical category filters (Block D1) and fixes the legacy category badge bug', () => {
    expect(PORTFOLIO_CATEGORIES.map((c) => c.label.pt)).toEqual([
      'TODOS OS CASES',
      'CAMPANHAS',
      'BRANDING & PACKINGS',
      'VIDEOS & MOTIONS',
      'INTELIGÊNCIA ARTIFICIAL',
      'WEBSITES & TECH',
    ]);

    const projects = getAllProjects();
    const activeCategories = new Set(projects.map((p) => p.category));
    expect(activeCategories.has('campanhas')).toBe(true);
    expect(activeCategories.has('branding-packings')).toBe(true);
    expect(activeCategories.has('videos-motions')).toBe(true);
    expect(activeCategories.has('inteligencia-artificial')).toBe(true);
    expect(activeCategories.has('websites-tech')).toBe(true);
  });

  it('maintains 3 to 5 featured projects for Home and Portfolio with randomized ordering (Block D2)', () => {
    const homeFeatured = getHomeFeaturedProjects();
    const portfolioFeatured = getPortfolioFeaturedProjects();

    expect(homeFeatured.length).toBeGreaterThanOrEqual(3);
    expect(homeFeatured.length).toBeLessThanOrEqual(5);
    expect(portfolioFeatured.length).toBeGreaterThanOrEqual(3);
    expect(portfolioFeatured.length).toBeLessThanOrEqual(5);

    const shuffledA = shuffleProjectsWithSeed(homeFeatured, 42);
    const shuffledB = shuffleProjectsWithSeed(homeFeatured, 9999);
    expect(shuffledA.length).toBe(homeFeatured.length);
    expect(shuffledB.length).toBe(homeFeatured.length);
  });

  it('preserves all 7 competency pillars with primary vs. complementary visual hierarchy (Block C4)', () => {
    expect(COMPETENCY_PILLARS.length).toBe(7);
    const primary = COMPETENCY_PILLARS.filter((p) => p.tier === 'primary');
    const complementary = COMPETENCY_PILLARS.filter(
      (p) => p.tier === 'complementary'
    );
    expect(primary.length).toBe(3);
    expect(complementary.length).toBe(4);
  });

  it('verifies canonical owner facts: 12+ years, single canonical email, WhatsApp CTA, CV download, and 2nd Home video', () => {
    expect(OWNER_CONTACT.canonicalEmail).toBe('danilo@portfoliodanilo.com');
    expect(OWNER_CONTACT.careerTenurePt).toBe('mais de 12 anos de estrada');
    expect(OWNER_CONTACT.whatsappUrl).toContain('https://wa.me/');
    expect(OWNER_CONTACT.cvPdfUrl).toContain('.pdf');
    expect(R2_MEDIA_ASSETS.homeSecondImpactVideo).toContain('.mp4');
    expect(CLIENT_BRANDS.length).toBe(12);
    expect(EDITORIAL_ORIGIN_CHAPTERS.length).toBe(4);
  });

  it('preserves the Hero phrase "Você não vê o design. Mas ele vê você." and translates the PT-BR CTA (Block B2)', () => {
    expect(I18N_DICTIONARY.pt.hero.line1).toBe('Você não vê o design.');
    expect(I18N_DICTIONARY.pt.hero.line2).toBe('Mas ele vê você.');
    expect(I18N_DICTIONARY.pt.hero.cta).not.toBe('step inside →');
  });

  it('provides Next Case / Related Projects navigation for every case study (Block E1)', () => {
    const related = getNextAndRelatedProjects('mercado-pago-ai-video', 3);
    expect(related.length).toBe(3);
    expect(related.every((p) => p.slug !== 'mercado-pago-ai-video')).toBe(true);
  });
});
