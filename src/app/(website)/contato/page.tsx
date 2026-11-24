import type { Metadata } from 'next';
import React from 'react';
import { SiteClosure } from '@/components/layout/SiteClosure';

export const metadata: Metadata = {
  title: 'Contato | Vamos Conversar',
  description:
    'Fale diretamente com Danilo Novais via danilo@portfoliodanilo.com, WhatsApp ou formulário executivo.',
};

export default function ContatoPage() {
  return (
    <div className="w-full bg-[#040013] pt-24">
      <SiteClosure showBrandStrip={true} showContactSection={true} />
    </div>
  );
}
