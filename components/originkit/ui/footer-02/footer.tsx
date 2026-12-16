// Delivered by Originkit · stack: nextjs · styling: tailwind
"use client";

import Link from "next/link";
import { Mail, MessageCircle, AtSign } from "lucide-react";
import Logo from "@/components/Logo/Logo";
import NewsletterForm from "@/app/blog/NewsletterForm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const LINK_COLUMNS = [
  {
    title: "Páginas",
    links: [
      { label: "Home", href: "/" },
      { label: "Serviços", href: "/servicos" },
      { label: "Projetos", href: "/projetos" },
      { label: "Quem somos", href: "/quem-somos" },
      { label: "Blog", href: "/blog" },
    ],
  },
  {
    title: "Contato",
    links: [
      { label: "lucerpy@lucerpy.com.br", href: "mailto:lucerpy@lucerpy.com.br", external: true, icon: "mail" },
      { label: "+55 19 93629-6268", href: buildWhatsAppUrl(), external: true, icon: "whatsapp" },
      { label: "@lucerpy.agencia", href: "https://www.instagram.com/lucerpy.agencia/", external: true, icon: "instagram" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Política de Privacidade", href: "/privacidade" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer
      aria-label="Lucerpy"
      className="relative isolate mx-auto w-full overflow-hidden border-t border-[var(--color-border)] bg-[var(--color-bg-light)]"
    >
      {/*
        Mobile (Figma 2168:524): stacked brand → 1-col links (all stacked)
        iPad   (Figma 2168:264): stacked brand → 3-col links
        Desktop (Figma 2168:5):  brand | links side-by-side
      */}
      {/* max-w caps the content block on wide/ultrawide screens - without
          it, the grid's justify-between (needed to spread the 5 tracks out
          nicely at desktop-sm/laptop widths) just keeps spreading them
          further apart as the viewport grows past that, until "Legal" sits
          alone at the far right edge of a 2560px+ monitor with a canyon of
          empty space in the middle. mx-auto keeps the whole block centered
          once it hits that cap instead of hugging the left edge. */}
      <div className="relative z-10 flex w-full flex-col gap-8 px-[var(--gutter)] pt-10 pb-10 ipad:gap-12 ipad:pt-12 ipad:pb-12 desktop-sm:pt-[72px] desktop-sm:pb-12">
      {/* 5-column grid on desktop: Brand | Newsletter | Páginas | Contato |
          Legal. Each track has its own min/max rule (grid-template-columns
          below) so the browser computes every width and gap on its own -
          no more manually budgeting fixed pixel widths per breakpoint. */}
      <div className="flex flex-col gap-8 ipad:gap-12 desktop-sm:grid desktop-sm:grid-cols-[minmax(180px,1.2fr)_minmax(240px,1.6fr)_repeat(3,minmax(120px,1fr))] desktop-sm:items-start desktop-sm:gap-x-10">
        {/* Brand - centered on mobile/tablet (short blurb, single logo, reads
            fine centered), back to left-aligned once it sits in its own
            narrow column beside the others at desktop-sm. */}
        <div className="flex w-full flex-col items-center gap-8 text-center ipad:gap-10 desktop-sm:items-start desktop-sm:text-left">
          <div className="flex flex-col items-center gap-2 text-center ipad:gap-4 desktop-sm:items-start desktop-sm:text-left">
            <div className="desktop-sm:-ml-4"><Logo /></div>
            <p className="font-sans text-[14px] leading-[1.4] text-[var(--color-text-muted)]">
              Agência digital em Indaiatuba, atendendo empresas de Campinas e região com UX/UI, desenvolvimento web e automações.
            </p>
          </div>
        </div>

        {/* Newsletter - fills the horizontal gap that otherwise sits empty
            between the narrow brand column and the link columns on desktop.
            Reuses the blog CTA's existing HubSpot-backed form
            (app/blog/NewsletterForm.js) instead of a new one. Named as a
            container so NewsletterForm's compact CSS can switch to a
            side-by-side row based on this column's own real width, not the
            viewport - see the @container rule in app/blog/page.module.css. */}
        <div className="footer-newsletter flex w-full flex-col items-center gap-3 text-center desktop-sm:items-start desktop-sm:text-left desktop-sm:[container-type:inline-size] desktop-sm:[container-name:newsletterCol]">
          <div className="flex flex-col items-center gap-2 text-center desktop-sm:items-start desktop-sm:text-left">
            <p className="font-outfit text-[20px] leading-normal text-[var(--color-ink)]">
              Receba novidades
            </p>
            <p className="font-sans text-[14px] leading-[1.4] text-[var(--color-text-muted)]">
              Dicas de UX, performance e conversão direto no seu e-mail. Sem spam.
            </p>
          </div>
          <NewsletterForm compact />
        </div>

        {/* Link columns - `contents` on desktop drops this <nav> out of the
            box tree so its 3 children become direct items of the outer
            grid (one grid track each), while keeping the element itself
            for its aria-label landmark. Below desktop it's a real grid
            container again for the 2/3-col mobile/tablet layout. */}
        <nav
          aria-label="Rodapé"
          className="grid w-full grid-cols-1 gap-y-8 ipad:grid-cols-3 ipad:gap-8 desktop-sm:contents"
        >
          {LINK_COLUMNS.map((column) => (
            <div
              key={column.title}
              className="flex min-w-0 flex-col gap-4"
            >
              <p className="font-outfit text-[20px] leading-normal text-[var(--color-ink)]">
                {column.title}
              </p>
              <ul className="flex flex-col gap-4">
                {column.links.map((link) => {
                  const isExternal = "external" in link && link.external;
                  const icon = "icon" in link ? link.icon : undefined;
                  const linkClassName =
                    "relative inline-flex max-w-full items-start gap-2 break-words font-sans text-[16px] leading-normal text-[var(--color-ink)] touch-manipulation transition-opacity duration-200 ease min-h-6 py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-ink)] desktop-sm:text-[14px] [-webkit-tap-highlight-color:transparent] [@media(hover:hover)_and_(pointer:fine)]:hover:underline";

                  const content = (
                    <>
                      {icon && (() => {
                        const Icon = icon === "mail" ? Mail : icon === "whatsapp" ? MessageCircle : AtSign;
                        return <Icon size={20} aria-hidden="true" className="mt-[1px] shrink-0 text-[var(--color-text-muted)]" />;
                      })()}
                      <span className="break-words">{link.label}</span>
                    </>
                  );

                  return (
                    <li key={link.label}>
                      {isExternal ? (
                        <a
                          href={link.href}
                          target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                          rel={link.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                          tabIndex={0}
                          aria-label={link.label}
                          className={linkClassName}
                        >
                          {content}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          scroll={false}
                          tabIndex={0}
                          aria-label={link.label}
                          className={linkClassName}
                        >
                          {content}
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <p className="text-center font-sans text-[12px] text-[var(--color-text-muted)] desktop-sm:text-left">
        © {new Date().getFullYear()} Lucerpy Digital. Todos os direitos reservados.
      </p>
      </div>

    </footer>
  );
}
