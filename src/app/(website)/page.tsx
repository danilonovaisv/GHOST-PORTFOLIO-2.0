import React from 'react';
import { HeroGhost3DStage } from '@/components/home/HeroGhost3DStage';
import {
  VideoManifestoSection,
  HomePortfolioShowcaseSection,
  HomeFeaturedProjectsBento,
  HomeSecondImpactVideoSection,
  HomeShaderSection,
} from '@/components/home/HomeSections';
import { SiteClosure } from '@/components/layout/SiteClosure';

/**
 * HOMEPAGE (/) — Canonical Section Order Confirmed by Owner (Blocks A, B, D, F, GH):
 * 1. HeroGhost3DStage (3D Luminescent Ghost centered over "Você não vê o design." revealing text on cursor/touch)
 * 2. VideoManifestoSection (Preserved)
 * 3. HomePortfolioShowcaseSection (Preserved)
 * 4. HomeFeaturedProjectsBento (3-5 Admin-flagged projects in randomized order)
 * 5. HomeSecondImpactVideoSection (ADDED immediately after Featured Projects Bento Grid per Block F1)
 * 6. HomeShaderSection (Coexists with the 2nd Visual Impact Video per Block GH1)
 * 7. SiteClosure (Blue Brand Strip #0048FF + Dark Ghost Contact #040013 + Dark Footer with CV download)
 */
export default function HomePage() {
  return (
    <div className="w-full bg-[#040013]">
      <HeroGhost3DStage />
      <VideoManifestoSection />
      <HomePortfolioShowcaseSection />
      <HomeFeaturedProjectsBento />
      <HomeSecondImpactVideoSection />
      <HomeShaderSection />
      <SiteClosure showBrandStrip={true} showContactSection={true} />
    </div>
  );
}
