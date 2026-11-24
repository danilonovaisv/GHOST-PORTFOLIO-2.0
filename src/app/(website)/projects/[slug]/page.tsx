import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import React from 'react';
import {
  getAllProjects,
  getProjectBySlug,
  getNextAndRelatedProjects,
} from '@/lib/data/projects';
import { GuidedCaseStudyClient } from '@/components/projects/GuidedCaseStudyClient';

export function generateStaticParams() {
  return getAllProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: 'Case não encontrado' };
  }

  return {
    title: `${project.title.pt} (${project.client})`,
    description: project.subtitle.pt,
    openGraph: {
      title: project.title.pt,
      description: project.subtitle.pt,
      images: [{ url: project.coverLandscapeUrl }],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const relatedProjects = getNextAndRelatedProjects(slug, 3);

  return (
    <GuidedCaseStudyClient
      project={project}
      relatedProjects={relatedProjects}
    />
  );
}
