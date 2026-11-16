import type { ReactNode } from "react";
import { Link, NavLink } from "react-router";
import { NAV, SPEC_FOOTNOTE } from "./content";
import { openContact } from "../components/contactForm";

/** Centred page width used by every section. */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-6 md:px-10 ${className}`}>{children}</div>;
}

/**
 * Header at the top of every inner page.
 * `group` (e.g. "Vision") is shown as the small label above the headline; `label` overrides that text.
 * If the group has sub-pages, their tabs are shown underneath.
 */
export function PageHeader({
  group,
  label,
  title,
  intro,
}: {
  group?: string;
  label?: string;
  title: string;
  intro?: ReactNode;
}) {
  const nav = NAV.find((g) => g.label === group);
  const eyebrow = label ?? group;
  return (
    <header className="border-b border-line bg-white">
      <Container className="pt-32 md:pt-40">
        {eyebrow && <p className="text-sm font-medium text-signal mb-4">{eyebrow}</p>}
        <h1 className="max-w-[18ch] text-[2.5rem] md:text-[3.5rem] font-semibold leading-[1.05] tracking-[-0.025em] text-ink">
          {title}
        </h1>
        {intro && <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-steel">{intro}</p>}
        {nav?.children ? (
          <nav aria-label={`${group} pages`} className="mt-12 -mb-px flex gap-8 overflow-x-auto">
            {nav.children.map((c) => (
              <NavLink
                key={c.to}
                to={c.to}
                end
                className={({ isActive }) =>
                  `shrink-0 border-b-2 pb-4 text-[0.95rem] transition-colors ${
                    isActive ? "border-signal text-ink font-medium" : "border-transparent text-steel hover:text-ink"
                  }`
                }
              >
                {c.label}
              </NavLink>
            ))}
          </nav>
        ) : (
          <div className="h-16 md:h-20" />
        )}
      </Container>
    </header>
  );
}

/** A content block with its heading in a narrow left column and the body on the right. */
/**
 * `tight` uses less padding below the block (useful for the last block on short pages).
 * `wide` puts the content under the heading at full page width (for diagrams that need room).
 */
export function Row({
  title,
  lead,
  children,
  id,
  tight = false,
  wide = false,
}: {
  title: string;
  lead?: string;
  children: ReactNode;
  id?: string;
  tight?: boolean;
  wide?: boolean;
}) {
  const pad = tight ? "pt-14 pb-8 md:pt-20 md:pb-10" : "py-14 md:py-20";
  return (
    <section id={id} className={`grid grid-cols-1 gap-6 border-t border-line md:grid-cols-12 md:gap-10 first:border-t-0 ${pad}`}>
      <div className="md:col-span-4">
        <h2 className="text-2xl md:text-[1.75rem] font-semibold leading-tight tracking-[-0.015em] text-ink">{title}</h2>
        {lead && <p className="mt-3 text-steel leading-relaxed max-w-[36ch]">{lead}</p>}
      </div>
      <div className={wide ? "md:col-span-12" : "md:col-span-8"}>{children}</div>
    </section>
  );
}

/** Body copy with comfortable line length. */
export function Prose({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`max-w-[64ch] space-y-5 text-[1.0625rem] leading-[1.7] text-steel ${className}`}>{children}</div>;
}

/** Heading + text pairs, laid out two per row on wide screens. */
export function PointList({ items }: { items: { title: string; desc: ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
      {items.map((it) => (
        <div key={it.title}>
          <dt className="text-[1.0625rem] font-semibold text-ink">{it.title}</dt>
          <dd className="mt-2 leading-relaxed text-steel">{it.desc}</dd>
        </div>
      ))}
    </dl>
  );
}

/** An image or diagram with a caption. */
export function Figure({ children, caption, className = "" }: { children: ReactNode; caption?: ReactNode; className?: string }) {
  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-md border border-line bg-white">{children}</div>
      {caption && <figcaption className="mt-3 text-sm leading-relaxed text-mist">{caption}</figcaption>}
    </figure>
  );
}

/** Primary (filled) and secondary (outlined) link buttons. */
function buttonClass(variant: "primary" | "secondary") {
  return variant === "primary"
    ? "inline-flex items-center justify-center rounded-[6px] bg-ink px-5 py-3 text-[0.95rem] font-medium text-white transition-colors hover:bg-[#3a3b40]"
    : "inline-flex items-center justify-center rounded-[6px] border border-ink/25 px-5 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:border-ink hover:bg-white";
}

/** Button styled like ButtonLink that opens the contact form pop-up with `topic` filled in. */
export function ContactButton({
  topic,
  children,
  variant = "primary",
}: {
  topic: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <button type="button" onClick={() => openContact(topic)} className={buttonClass(variant)}>
      {children}
    </button>
  );
}

export function ButtonLink({
  to,
  href,
  children,
  variant = "primary",
}: {
  to?: string;
  href?: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const cls = buttonClass(variant);
  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(/^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }
  return (
    <Link to={to ?? "/"} className={cls}>
      {children}
    </Link>
  );
}

/** Text link in the accent color. */
export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="font-medium text-signal underline decoration-signal/30 underline-offset-4 hover:decoration-signal">
      {children}
    </Link>
  );
}

/** The standard specifications footnote. Use once per page, at the end of the content. */
export function SpecFootnote({ className = "" }: { className?: string }) {
  return <p className={`max-w-[90ch] border-t border-line py-6 text-xs leading-relaxed text-mist ${className}`}>{SPEC_FOOTNOTE}</p>;
}
