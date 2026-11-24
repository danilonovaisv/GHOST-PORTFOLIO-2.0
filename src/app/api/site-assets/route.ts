import { NextResponse } from 'next/server';
import { R2_MEDIA_ASSETS, CLIENT_BRANDS } from '@/lib/data/profile';
import { getAllProjects } from '@/lib/data/projects';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const search = (searchParams.get('search') ?? '').toLowerCase();

  const projectAssets = getAllProjects().map((p) => ({
    key: `projects.${p.slug}.cover_16x9`,
    bucket: 'portfolio-media',
    url: p.coverLandscapeUrl,
    type: p.coverMediaType,
    role: 'thumbnail',
  }));

  const clientAssets = CLIENT_BRANDS.map((c) => ({
    key: `clients.${c.id}`,
    bucket: 'site-assets',
    url: c.logoUrl,
    type: 'image',
    role: 'logo',
  }));

  const globalVideos = [
    {
      key: 'home.video.manifesto.desk',
      bucket: 'site-assets',
      url: R2_MEDIA_ASSETS.homeManifestoDesktopVideo,
      type: 'video',
      role: 'hero',
    },
    {
      key: 'home.video.impact_02.desk',
      bucket: 'site-assets',
      url: R2_MEDIA_ASSETS.homeSecondImpactVideo,
      type: 'video',
      role: 'hero',
    },
    {
      key: 'about.portrait.editorial',
      bucket: 'site-assets',
      url: R2_MEDIA_ASSETS.aboutEditorialPortrait,
      type: 'image',
      role: 'hero',
    },
  ];

  const all = [...globalVideos, ...projectAssets, ...clientAssets];
  const filtered = search
    ? all.filter(
        (a) =>
          a.key.toLowerCase().includes(search) ||
          a.url.toLowerCase().includes(search)
      )
    : all;

  return NextResponse.json({
    total: filtered.length,
    items: filtered,
  });
}
