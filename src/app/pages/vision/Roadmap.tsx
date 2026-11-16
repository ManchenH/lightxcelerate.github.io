import { Container, PageHeader, Row, TextLink, SpecFootnote } from "../../site/ui";

// The integration path. Steps are in order; each one moves the optical engine closer to the processor.
const STEPS = [
  {
    name: "OSFP pluggable",
    capacity: "1.6 Tb/s per module",
    when: "Today's racks",
    desc: "Our optical engine inside a standard OSFP module. It drops into existing switch and server ports, so customers can qualify the technology without changing their hardware.",
    unlocks: "Fast adoption in today's systems",
  },
  {
    name: "Near-package optics (NPO)",
    capacity: "6.4 Tb/s on-board",
    when: "Next-generation boards",
    desc: "The engine moves onto the board right next to the host package. Electrical traces shrink to a few centimeters and one module carries 128 optical lanes.",
    unlocks: "Higher density, lower power per bit",
  },
  {
    name: "Co-packaged optics and optical I/O (CPO / OIO)",
    capacity: "> 65 Tb/s per engine",
    when: "Future ASICs",
    desc: "Optical engine chiplets sit inside the same package as the switch or XPU and connect to it directly, with no gearbox in between.",
    unlocks: "The full energy and bandwidth benefit",
  },
];

export default function Roadmap() {
  return (
    <>
      <PageHeader
        group="Vision"
        title="One optical engine, three ways to deploy it."
        intro="We bring the same optical engine to market in three formats. Each step moves it closer to the processor and lets customers adopt optical I/O at their own pace."
      />
      <Container>
        <Row title="Integration path" lead="From a module you can plug in today to light inside the package.">
          <ol className="relative">
            {STEPS.map((s, i) => (
              <li key={s.name} className="relative grid grid-cols-[2.5rem_1fr] gap-x-5 pb-12 last:pb-0">
                {/* connecting line between steps */}
                {i < STEPS.length - 1 && <span className="absolute left-[1.25rem] top-11 bottom-1 w-px bg-line" aria-hidden="true" />}
                <span
                  className={`tnum flex h-10 w-10 items-center justify-center rounded-full border text-[0.95rem] font-semibold ${
                    i === STEPS.length - 1 ? "border-signal bg-signal text-white" : "border-ink/30 bg-white text-ink"
                  }`}
                >
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <p className="text-sm text-mist">{s.when}</p>
                  <h3 className="mt-0.5 text-xl font-semibold text-ink">{s.name}</h3>
                  <p className="tnum mt-1 text-[0.95rem] font-medium text-signal">{s.capacity}</p>
                  <p className="mt-3 max-w-[60ch] leading-relaxed text-steel">{s.desc}</p>
                  <p className="mt-3 text-sm text-mist">Unlocks: {s.unlocks}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-10 border-t border-line pt-5 text-steel">
            Deeper integration means lower power, higher density and a shorter electrical path.
          </p>
        </Row>

        <Row title="Why this order">
          <div className="max-w-[64ch] space-y-5 text-[1.0625rem] leading-[1.7] text-steel">
            <p>
              Every format uses the same micro-VCSEL engine and the same 19-core fiber. What we learn shipping pluggables feeds
              directly into on-board and co-packaged products, so one technology investment supports three product lines.
            </p>
            <p>
              See how each format is built on the <TextLink to="/technology/product">product page</TextLink>.
            </p>
          </div>
        </Row>
        <SpecFootnote />
      </Container>
    </>
  );
}
