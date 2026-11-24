import type { Metadata } from 'next';
import React from 'react';
import { SobrePageClient } from '@/components/sobre/SobrePageClient';

export const metadata: Metadata = {
  title: 'Sobre | Diretor de Criação com mais de 12 anos de estrada',
  description:
    'Conheça a trajetória de Danilo Novais — Diretor de Criação com mais de 12 anos de estrada em estratégia, direção de arte, campanhas, branding, motion e IA.',
};

export default function SobrePage() {
  return <SobrePageClient />;
}
