import { Link } from "react-router";
import { Container, ButtonLink } from "../site/ui";
import { FiberCrossSection } from "../site/Fiber";
import { MouseRipple } from "../site/Ripple";
import { SPECS, SPEC_FOOTNOTE } from "../site/content";

const PATHS = [
  {
    to: "/vision",
    title: "Vision",
    desc: "Why AI scaling has become a connectivity problem, and how we plan to move I/O from copper to light.",
    link: "Read our vision",
  },
  {
    to: "/technology",
    title: "Technology",
    desc: "Micro-VCSEL arrays, 19-core fiber and an optical engine that ships as a pluggable, an on-board module or a chiplet.",
    link: "See the technology",
  },
  {
    to: "/careers",
    title: "Careers",
    desc: "We hire device, packaging and mixed-signal engineers in the US and Taiwan.",
    link: "View open roles",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <MouseRipple />
        <Container className="relative grid grid-cols-1 items-center gap-12 pb-16 pt-32 md:pt-40 lg:grid-cols-12 lg:gap-8 lg:pb-24">
          <div className="lg:col-span-7">
            <h1 className="max-w-[14ch] text-[2.75rem] font-semibold leading-[1.02] tracking-[-0.03em] text-ink sm:text-[3.5rem] lg:text-[4.5rem]">
              Optical I/O at the edge of every AI chip.
            </h1>
            <p className="mt-8 max-w-[52ch] text-lg leading-relaxed text-steel md:text-xl">
              LightXcelerate builds micro-VCSEL optical engines that connect GPUs, switches and memory over fiber, at under 1.5
              pJ/bit and up to 50 meters. They ship first as a 1.6T pluggable and move step by step into the chip package.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <ButtonLink to="/technology/product">Explore the product</ButtonLink>
              <ButtonLink to="/contact" variant="secondary">
                Talk to us
              </ButtonLink>
            </div>
          </div>

          <figure className="mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-none">
            <FiberCrossSection className="h-auto w-full" interactive />
            <figcaption className="mt-4 text-center text-sm leading-relaxed text-mist">
              19 micro-VCSELs, one 19-core fiber. Each laser lights its own core.
            </figcaption>
          </figure>
        </Container>
      </section>

      {/* Headline specs */}
      <section aria-label="Headline specifications" className="border-y border-line bg-paper">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {SPECS.map((s, i) => (
              <div
                key={s.label}
                className={`py-8 lg:py-10 ${i % 2 === 1 ? "pl-6 border-l border-line" : ""} ${
                  i > 0 ? "lg:pl-8 lg:border-l lg:border-line" : ""
                } ${i >= 2 ? "border-t border-line lg:border-t-0" : ""}`}
              >
                <dt className="text-sm text-steel">{s.label}</dt>
                <dd className="tnum mt-2 text-2xl font-semibold tracking-[-0.01em] text-ink md:text-[1.75rem]">{s.value}</dd>
                <dd className="mt-2 max-w-[28ch] pr-2 text-sm leading-snug text-steel">{s.note}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-line py-4 text-xs leading-relaxed text-mist">{SPEC_FOOTNOTE}</p>
        </Container>
      </section>

      {/* Where to go next */}
      <section className="bg-paper">
        <Container className="py-20 md:py-28">
          <h2 className="max-w-[24ch] text-3xl font-semibold leading-tight tracking-[-0.02em] text-ink md:text-[2.5rem]">
            AI clusters are limited by how fast data moves between chips.
          </h2>
          <p className="mt-5 max-w-[60ch] text-lg leading-relaxed text-steel">
            Copper links run short, run hot and run out of room at the package edge. We replace them with dense optical links that
            carry the same protocols up to 50 meters, on a fraction of the energy.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-3">
            {PATHS.map((p) => (
              <Link key={p.to} to={p.to} className="group block border-t-2 border-ink pt-6">
                <h3 className="text-xl font-semibold text-ink">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-steel">{p.desc}</p>
                <span className="mt-5 inline-block font-medium text-signal underline decoration-signal/30 underline-offset-4 group-hover:decoration-signal">
                  {p.link}
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Contact band */}
      <section className="bg-ink text-white">
        <Container className="flex flex-col gap-8 py-16 md:flex-row md:items-center md:justify-between md:py-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.015em] md:text-3xl">Bandwidth is the new compute.</h2>
            <p className="mt-3 max-w-[56ch] text-onink">
              LightXcelerate removes the I/O bottleneck for next-generation AI infrastructure. We welcome conversations with
              investors and strategic partners.
            </p>
          </div>
          <Link
            to="/contact"
            className="inline-flex shrink-0 items-center justify-center rounded-[6px] bg-white px-5 py-3 font-medium text-ink transition-colors hover:bg-haze"
          >
            Contact us
          </Link>
        </Container>
      </section>
    </>
  );
}
