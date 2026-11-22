import type { Metadata, Viewport } from "next";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vikings Barber Shop | Barbearia temática em Campinas",
  description: "Corte, barba e tranças nórdicas em Campinas. Veja os preços e agende seu horário online.",
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#0e1517" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;500;600;700&family=Cinzel:wght@500;600;700;800&family=Noto+Sans+Runic&family=UnifrakturMaguntia&display=swap"
        />
        {/* Sem JavaScript, as letras aparecem direto (sem o efeito) */}
        <noscript>
          <style>{`.lf-char{-webkit-text-fill-color:currentColor!important;animation:none!important}.lf-char::before{display:none}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
