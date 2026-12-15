import { Outfit, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/originkit/footer-02";
import PageTransition from "@/components/PageTransition";
import WhatsAppButton from "@/components/WhatsAppButton/WhatsAppButton";
import CookieConsent from "@/components/CookieConsent/CookieConsent";
import Preloader from "@/components/Preloader/Preloader";
import { LogoRevealProvider } from "@/components/Logo/LogoRevealContext";
import ConsoleEasterEgg from "@/components/ConsoleEasterEgg/ConsoleEasterEgg";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Overrides Silktide's default theme with the site's own palette.
const SILKTIDE_THEME_CSS = `
#stcm-wrapper {
  --boxShadow: -5px 5px 10px 0px #00000012, 0px 0px 50px 0px #0000001a;
  --fontFamily: Helvetica Neue, Segoe UI, Arial, sans-serif;
  --primaryColor: #ccec7b;
  --backgroundColor: #0c0d11;
  --textColor: #FFFFFF;
  --backdropBackgroundColor: #00000033;
  --backdropBackgroundBlur: 0px;
  /* Silktide's naming is swapped from what it implies: --iconColor actually
     drives the button's own background, and --iconBackgroundColor drives
     the cookie glyph's fill - confirmed empirically via computed styles,
     not documented anywhere. */
  --iconColor: #E8A659;
  --iconBackgroundColor: #000000;
}

/* Faixa de cookies no padrão do site: compacta, uma linha de botões, mesmo raio
   de botão (8) e de cartão (16). Sem o logo do Silktide. */
#stcm-wrapper #stcm-banner {
  background-color: #16181F;
  border: 1px solid #2D3039;
  border-radius: 16px;
  padding: 16px 20px;
  left: auto;
  right: 16px;
  bottom: 16px;
  width: 360px;
  max-height: 60vh;
  font-family: var(--font-inter), system-ui, sans-serif;
  font-size: 14px;
  box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
}
#stcm-wrapper #stcm-banner p { font-size: 14px; line-height: 1.5; margin: 0 0 12px; color: #A1A1AA; }
#stcm-wrapper #stcm-banner .stcm-logo { display: none; }
#stcm-wrapper #stcm-banner .stcm-actions { flex-direction: row; flex-wrap: nowrap; align-items: center; gap: 8px; margin-top: 0; }
#stcm-wrapper #stcm-banner .stcm-actions-row { flex-grow: 0; }
#stcm-wrapper #stcm-banner .stcm-preferences-button { padding: 0 8px; font-size: 14px; font-weight: 600; color: #FFFFFF; text-decoration: underline; min-height: 44px; align-items: center; }
#stcm-wrapper .stcm-button {
  min-height: 44px;
  padding: 10px 16px;
  font-size: 14px;
  font-weight: 600;
  font-family: var(--font-outfit), system-ui, sans-serif;
  border: 1px solid #CCEC7B;
  border-radius: 8px;
}
#stcm-wrapper .stcm-button-primary:hover { background-color: #B8DE5A; color: #0C0D11; }
#stcm-wrapper #stcm-banner .stcm-reject-all, #stcm-wrapper .stcm-button-secondary { background-color: transparent; border: 1px solid #2D3039; color: #FFFFFF; }
#stcm-wrapper #stcm-banner .stcm-reject-all:hover, #stcm-wrapper .stcm-button-secondary:hover { background-color: #20232D; color: #FFFFFF; border-color: #A1A1AA; }
#stcm-wrapper a:focus, #stcm-wrapper #stcm-banner button:focus, #stcm-wrapper #stcm-modal button:focus { border-radius: 8px; }
#stcm-wrapper #stcm-modal { background-color: #16181F; border-radius: 16px; border: 1px solid #2D3039; }
/* WhatsApp sobe enquanto a faixa de cookies estiver aberta */
body:has(#stcm-banner.stcm-loaded) a[aria-label="Falar no WhatsApp"] { bottom: 192px !important; }

/* Celular: abre espaço embaixo da abertura para a faixa não cobrir o botão principal */
@media (max-width: 640px) {
  body:has(#stcm-banner.stcm-loaded) [data-hero-content] { padding-bottom: 184px; }
  body:has(#stcm-banner.stcm-loaded) a[aria-label="Falar no WhatsApp"] { display: none; }
}
@media (max-width: 640px) {
  #stcm-wrapper #stcm-banner { width: auto; left: 12px; right: 12px; bottom: 12px; padding: 12px 16px; }
  #stcm-wrapper #stcm-banner p { font-size: 13px; margin-bottom: 8px; }
  #stcm-wrapper .stcm-button { padding: 8px 12px; }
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

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["500"],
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
      className={`${outfit.variable} ${inter.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs synchronously before the body paints, so the preloader's
            visibility is decided (and set as a DOM attribute) before the
            first frame - otherwise the SSR'd page paints first and the
            preloader only appears after hydration, flashing the real site. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var KEY='lucerpy-intro-last-shown';var THIRTY_DAYS=30*24*60*60*1000;var last=localStorage.getItem(KEY);var recent=last&&(Date.now()-parseInt(last,10)<THIRTY_DAYS);if(r||recent){document.documentElement.setAttribute('data-preloader','skip');}else{document.documentElement.setAttribute('data-preloader','show');localStorage.setItem(KEY,String(Date.now()));}}catch(e){document.documentElement.setAttribute('data-preloader','skip');}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Preloader's two logo images - preloaded so the fetch starts
            immediately instead of waiting on Preloader.js to hydrate first.
            type="image/avif" means a browser that can't decode AVIF skips
            the preload entirely (no wasted fetch) - it'll just load the
            WebP <picture> fallback normally, without the head start.
            Still fetched (~19KB combined) even on a skipped preloader run,
            since this script can't know that yet - small enough to accept. */}
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href="/logo/lucerpy-wordmark-white-lime-dot-transparent-preloader.avif"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          type="image/avif"
          href="/logo/lucerpy-wordmark-lime-transparent-preloader.avif"
          fetchPriority="high"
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
        <Preloader />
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

