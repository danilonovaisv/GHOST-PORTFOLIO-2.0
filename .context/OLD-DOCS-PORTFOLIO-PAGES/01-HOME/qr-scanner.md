# Rota `/qr-scanner` — Utilitário PWA de Leitura QR

- **Rota:** `/qr-scanner` (`src/app/qr-scanner/page.tsx`)
- **Fronteira de Erro:** `src/app/qr-scanner/error.tsx`
- **Componentes:**
  - `QRScanner` (`src/app/qr-scanner/components/QRScanner.tsx`)
  - `ScanResult` (`src/app/qr-scanner/components/ScanResult.tsx`)
  - `InstallPrompt` (`src/app/qr-scanner/components/InstallPrompt.tsx`)
- **Objetivo:** Leitor de QR Code mobile-first com suporte a Service Worker (`useSWRegistration`), mapeamento de URLs (`resolveQR`) e histórico local das últimas 10 leituras em `localStorage` (`qr-scanner-history`).
- **Tokens Visuais:** `bg-ghost-void-black` (`#040013`), `text-ghost-text-primary` e bordas `border-ghost-deep-blue/20` (`#0048ff`).
