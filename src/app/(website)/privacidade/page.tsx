import type { Metadata } from 'next';
import Link from 'next/link';
import React from 'react';
import { OWNER_CONTACT } from '@/lib/data/profile';
import { SiteClosure } from '@/components/layout/SiteClosure';

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Entenda como os dados são tratados no portfólio de Danilo Novais. Transparência sobre coleta, uso e direitos de privacidade.',
};

export default function PrivacidadePage() {
  return (
    <div className="w-full bg-[#040013] text-[#fcffff] pt-36">
      <div className="std-grid pb-24">
        <article className="col-span-4 md:col-span-8 lg:col-span-8 lg:col-start-3 space-y-8">
          <header className="space-y-3 border-b border-white/10 pb-8">
            <p className="text-micro-mono text-[#4fe6ff]">
              [LGPD & TRANSPARÊNCIA]
            </p>
            <h1 className="text-h1 text-white">Política de Privacidade</h1>
            <p className="text-body text-[#b4b8c5]">
              Compromisso com a transparência, segurança e respeito aos dados
              informados através deste portfólio.
            </p>
          </header>

          <section className="space-y-3">
            <h2 className="text-h2 text-white">1. Coleta de Dados</h2>
            <p className="text-body-editorial text-[#e2e6f0]">
              Coletamos exclusivamente as informações fornecidas voluntariamente
              por você no formulário de contato: nome, e-mail, telefone/WhatsApp
              (opcional) e mensagem sobre seu projeto ou oportunidade.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-h2 text-white">2. Uso das Informações</h2>
            <p className="text-body-editorial text-[#e2e6f0]">
              Os dados enviados são utilizados unicamente para responder às
              solicitações, propostas comerciais e contatos profissionais
              direcionados a Danilo Novais. Não comercializamos nem
              compartilhamos seus dados com terceiros.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-h2 text-white">
              3. Cookies & Armazenamento Local
            </h2>
            <p className="text-body-editorial text-[#e2e6f0]">
              Utilizamos armazenamento local mínimo apenas para recordar sua
              preferência de idioma (Português ou Inglês) e métricas anônimas de
              desempenho e segurança (Cloudflare).
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-h2 text-white">4. Seus Direitos</h2>
            <p className="text-body-editorial text-[#e2e6f0]">
              Você pode solicitar a atualização ou exclusão de qualquer mensagem
              enviada a qualquer momento entrando em contato pelo e-mail oficial{' '}
              <a
                href={`mailto:${OWNER_CONTACT.canonicalEmail}`}
                className="text-[#4fe6ff] underline"
              >
                {OWNER_CONTACT.canonicalEmail}
              </a>{' '}
              ou pela página de{' '}
              <Link href="/contato" className="text-[#0048ff] underline">
                Contato
              </Link>
              .
            </p>
          </section>
        </article>
      </div>

      <SiteClosure showBrandStrip={false} showContactSection={false} />
    </div>
  );
}
