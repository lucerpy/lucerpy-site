import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Rodape/Rodape";
import PageTransition from "@/components/PageTransition";
import WhatsAppButton from "@/components/WhatsAppButton/WhatsAppButton";
import CookieConsent from "@/components/CookieConsent/CookieConsent";
import { LogoRevealProvider } from "@/components/Logo/LogoRevealContext";
import ConsoleEasterEgg from "@/components/ConsoleEasterEgg/ConsoleEasterEgg";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Overrides Silktide's default theme with the site's own palette.
const SILKTIDE_THEME_CSS = `
#stcm-wrapper {
  --boxShadow: -5px 5px 10px 0px #00000012, 0px 0px 50px 0px #0000001a;
  --fontFamily: Helvetica Neue, Segoe UI, Arial, sans-serif;
  --primaryColor: #16181F; /* grafite: links, ícones e botão X (lima não é cor de texto no branco) */
  --backgroundColor: #FFFFFF;
  --textColor: #16181F;
  --backdropBackgroundColor: #16181F33;
  --backdropBackgroundBlur: 0px;
  /* Silktide's naming is swapped from what it implies: --iconColor actually
     drives the button's own background, and --iconBackgroundColor drives
     the cookie glyph's fill - confirmed empirically via computed styles,
     not documented anywhere. */
  --iconColor: #E8A659;
  --iconBackgroundColor: #16181F;
}

/* Faixa de cookies no padrão do site (claro): compacta, uma linha de botões em pílula. Sem o logo do Silktide. */
#stcm-wrapper #stcm-banner {
  background-color: #FFFFFF;
  border: 0;
  border-top: 1px solid #E2E2E6;
  border-radius: 0;
  padding: 12px var(--gutter);
  left: 0;
  right: 0;
  bottom: 0;
  width: auto;
  max-width: none;
  max-height: none;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 8px 32px;
  font-family: var(--font-inter), system-ui, sans-serif;
  font-size: 14px;
  box-shadow: 0 -8px 24px rgba(22, 24, 31, 0.08);
}
#stcm-wrapper #stcm-banner p { font-size: 14px; line-height: 1.4; margin: 0; color: #5B5F69; flex: 1 1 auto; }
#stcm-wrapper #stcm-banner p a { color: #16181F; text-decoration: underline; text-underline-offset: 3px; font-weight: 600; }
#stcm-wrapper #stcm-banner .stcm-logo { display: none; }
#stcm-wrapper #stcm-banner .stcm-actions { flex-direction: row; flex-wrap: nowrap; align-items: center; gap: 8px; margin-top: 0; }
#stcm-wrapper #stcm-banner .stcm-actions-row { flex-grow: 0; }
#stcm-wrapper #stcm-banner .stcm-preferences-button { padding: 0 8px; font-size: 14px; font-weight: 600; color: #16181F; text-decoration: underline; min-height: 48px; align-items: center; }
#stcm-wrapper .stcm-button {
  min-height: 44px;
  min-height: 48px;
  padding: 0 24px;
  font-size: 14px;
  font-weight: 600;
  font-family: var(--font-outfit), system-ui, sans-serif;
  border: 2px solid #CCEC7B;
  color: #16181F;
  border-radius: 9999px;
}
#stcm-wrapper .stcm-button-primary { background-color: #CCEC7B; color: #16181F; }
#stcm-wrapper .stcm-button-primary:hover { background-color: #B8DE5A; color: #16181F; }
#stcm-wrapper #stcm-banner .stcm-reject-all, #stcm-wrapper .stcm-button-secondary { background-color: transparent; border: 2px solid #16181F; color: #16181F; }
#stcm-wrapper #stcm-banner .stcm-reject-all:hover, #stcm-wrapper .stcm-button-secondary:hover { background-color: #16181F; color: #FFFFFF; border-color: #16181F; }
#stcm-wrapper a:focus, #stcm-wrapper #stcm-banner button:focus, #stcm-wrapper #stcm-modal button:focus { border-radius: 9999px; }
#stcm-wrapper #stcm-modal { background-color: #FFFFFF; color: #16181F; border-radius: 24px; border: 1px solid #E2E2E6; }
/* WhatsApp sobe enquanto a faixa de cookies estiver aberta */
body:has(#stcm-banner) a[aria-label="Falar no WhatsApp"] { bottom: 96px !important; }

/* Celular: abre espaço embaixo da abertura para a faixa não cobrir o botão principal */
@media (max-width: 640px) {
  body:has(#stcm-banner) [data-hero-content] { padding-bottom: 140px; }
  body:has(#stcm-banner) a[aria-label="Falar no WhatsApp"] { display: none; }
}
@media (max-width: 640px) {
  #stcm-wrapper #stcm-banner { flex-direction: column; align-items: stretch; gap: 6px; padding: 8px 16px 10px; }
  #stcm-wrapper #stcm-banner p { font-size: 13px; line-height: 1.3; }
  #stcm-wrapper .stcm-button { padding: 0 16px; }
  #stcm-wrapper .stcm-button { padding: 0 16px; }
}

#stcm-icon {
  left: 20px !important;
  bottom: 20px !important;
}
`;

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://lucerpy.com.br"),
  title: {
    default: "Lucerpy | Agência Digital",
    template: "%s | Lucerpy",
  },
  description: "Desenvolvimento de sites, landing pages e automação de atendimento no WhatsApp com IA, construídos com estratégia para transformar visitantes em clientes reais.",
  keywords: ["agência digital", "desenvolvimento web", "UX/UI design", "landing pages", "automações", "chatbot whatsapp", "automação de atendimento", "Next.js", "sites de alta conversão"],
  authors: [{ name: "Lucerpy Digital", url: "https://lucerpy.com.br" }],
  creator: "Lucerpy Digital",
  publisher: "Lucerpy Digital",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    title: "Lucerpy | Agência Digital",
    description: "Desenvolvimento de sites, landing pages e automação de atendimento no WhatsApp com IA, construídos com estratégia para transformar visitantes em clientes reais.",
    url: "https://lucerpy.com.br",
    siteName: "Lucerpy",
    locale: "pt_BR",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 630,
        height: 630,
        alt: "Lucerpy Digital Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lucerpy | Agência Digital",
    description: "Desenvolvimento de sites, landing pages e automação de atendimento no WhatsApp com IA, construídos com estratégia para transformar visitantes em clientes reais.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "name": "Lucerpy Digital",
  "url": "https://lucerpy.com.br",
  "logo": "https://lucerpy.com.br/favicon.ico",
  "description": "Agência digital focada em UX/UI, desenvolvimento web de alta performance e automação de atendimento no WhatsApp com IA para negócios.",
  "sameAs": [
    "https://www.instagram.com/lucerpy.agencia/"
  ],
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Indaiatuba",
    "addressRegion": "SP",
    "addressCountry": "BR"
  },
  "areaServed": [
    { "@type": "City", "name": "Indaiatuba" },
    { "@type": "City", "name": "Campinas" },
    { "@type": "AdministrativeArea", "name": "Região Metropolitana de Campinas" }
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "email": "lucerpy@lucerpy.com.br",
    "telephone": "+55-19-93629-6268",
    "contactType": "customer service"
  }
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="pt-BR"
      className={`${outfit.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs synchronously before the body paints, so the preloader's
            visibility is decided (and set as a DOM attribute) before the
            first frame - otherwise the SSR'd page paints first and the
            preloader only appears after hydration, flashing the real site. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(sessionStorage.getItem('lucerpy-bola'))document.documentElement.setAttribute('data-quicou','1');}catch(e){}try{var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var KEY='lucerpy-intro-last-shown';var THIRTY_DAYS=30*24*60*60*1000;var last=localStorage.getItem(KEY);var recent=last&&(Date.now()-parseInt(last,10)<THIRTY_DAYS);if(r||recent){document.documentElement.setAttribute('data-preloader','skip');}else{document.documentElement.setAttribute('data-preloader','show');localStorage.setItem(KEY,String(Date.now()));}}catch(e){document.documentElement.setAttribute('data-preloader','skip');}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Self-hosted (public/vendor/silktide/), not cdn.jsdelivr.net - one
            fewer external origin (DNS + TLS handshake) on the critical
            path; no preconnect or integrity/crossOrigin needed anymore
            since it's same-origin now.
            media="print" + onLoad swap is the standard non-blocking
            stylesheet trick: browser fetches it at low priority without
            blocking first paint, then flips to "all" once it's actually
            loaded. Cookie banner isn't needed for the first frame anyway. */}
        <link
          rel="stylesheet"
          id="silktide-consent-manager-css"
          href="/vendor/silktide/silktide-consent-manager.css"
          media="print"
          suppressHydrationWarning
        />
        {/* JSX onLoad on a <link> must be a real function, which requires a
            client component - a plain string attribute (what actually works
            in raw HTML) gets rejected by React. This inline script is the
            server-safe equivalent of that same trick. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var l=document.getElementById('silktide-consent-manager-css');if(l)l.onload=function(){l.media='all';};})();`,
          }}
        />
        <noscript>
          <link
            rel="stylesheet"
            href="/vendor/silktide/silktide-consent-manager.css"
          />
        </noscript>
        <style
          id="silktide-consent-manager-overrides"
          dangerouslySetInnerHTML={{ __html: SILKTIDE_THEME_CSS }}
        />
      </head>
      <body suppressHydrationWarning>
        <a href="#conteudo" className="skip-link">Pular para o conteúdo</a>
        <ConsoleEasterEgg />
        <CookieConsent />
        <LogoRevealProvider>
          <Navbar />
          <main id="conteudo" tabIndex={-1}><PageTransition>{children}</PageTransition></main>
          <Footer />
          <WhatsAppButton />
        </LogoRevealProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}

