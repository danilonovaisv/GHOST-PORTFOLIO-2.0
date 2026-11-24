import React from 'react';
import Link from 'next/link';

/**
 * MODULE 1: AUTH / LOGIN (/admin/login) per 04-ADMIN/auth-login.md
 */
export default function AdminLoginPage() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center">
      <div className="w-full max-w-md rounded-3xl bg-[#0b0d3a]/70 border border-white/10 p-8 space-y-6">
        <div>
          <Link
            href="/"
            className="text-xs font-mono text-[#4fe6ff] hover:underline"
          >
            ← Voltar ao site
          </Link>
          <h2 className="text-h2 text-white font-bold mt-4">
            Acesso Administrativo Ghost
          </h2>
          <p className="text-sm text-[#b4b8c5] mt-1">
            Autenticação via Edge Session / Supabase Auth (OAuth & Magic Link).
          </p>
        </div>

        <form className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-mono uppercase text-[#b4b8c5] mb-1.5"
            >
              E-mail Administrativo
            </label>
            <input
              id="admin-email"
              type="email"
              defaultValue="danilo@portfoliodanilo.com"
              className="w-full rounded-xl bg-[#040013] border border-white/15 px-4 py-3 text-white"
            />
          </div>

          <Link
            href="/admin"
            className="block w-full text-center rounded-full bg-[#0048ff] hover:bg-[#2e85f2] text-white font-semibold py-3.5 text-sm transition-colors"
          >
            Entrar no Painel
          </Link>
        </form>
      </div>
    </div>
  );
}
