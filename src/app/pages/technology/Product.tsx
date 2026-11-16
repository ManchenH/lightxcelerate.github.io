import { Container, PageHeader, Row, Prose, ButtonLink, SpecFootnote } from "../../site/ui";
import { SignalChain, EngineLegend } from "../../site/Diagrams";
import { SPECS, CONTACT_EMAIL } from "../../site/content";
import { BandwidthGrid } from "../../site/BriefFigures";

const FORMATS = [
  {
    name: "OSFP pluggable",
    capacity: "1.6 Tb/s",
    tagline: "Pluggable module",
    desc: "Drops straight into existing OSFP switch ports, the fastest path to deployment. A gearbox converts the host's 200G lanes into 32 optical lanes at 50G NRZ.",
    host: "8 × 200G electrical",
    optical: "32 × 50G NRZ lanes",
    group: { from: 1, to: 2, label: "OSFP pluggable module" },
    blocks: [
      { title: "Host", sub: "Switch", kind: "host" as const },
      { title: "Gearbox", kind: "gearbox" as const },
      { title: "Optical engine", sub: "LightXcelerate", kind: "engine" as const },
      { title: "19-core MCF", kind: "fiber" as const },
    ],
    links: [{ label: "8 × 200G" }, { label: "32 × 50G NRZ" }, {}],
  },
  {
    name: "Near-package optics (NPO)",
    capacity: "6.4 Tb/s",
    tagline: "On-board optics",
    desc: "Sits on the host board right beside the ASIC, shortening copper and freeing the front panel. The same gearbox approach scales to 128 optical lanes.",
    host: "32 × 200G electrical",
    optical: "128 × 50G NRZ lanes",
    group: { from: 1, to: 2, label: "NPO module, on the host board" },
    blocks: [
      { title: "Host", sub: "ASIC", kind: "host" as const },
      { title: "Gearbox", kind: "gearbox" as const },
      { title: "Optical engine", sub: "LightXcelerate", kind: "engine" as const },
      { title: "19-core MCF array", kind: "fiber-array" as const },
    ],
    links: [{ label: "32 × 200G" }, { label: "128 × 50G NRZ" }, {}],
  },
  {
    name: "Co-packaged optics and optical I/O (CPO / OIO)",
    capacity: "",
    tagline: "Optics inside the package",
    desc: "Engine chiplets share the package with the switch or XPU die and connect to it directly, with no gearbox: the lowest power and highest density.",
    host: "Direct, no gearbox",
    optical: "32–64 Gb/s NRZ per lane",
    group: { from: 0, to: 1, label: "One package" },
    blocks: [
      { title: "ASIC", sub: "Switch or XPU", kind: "host" as const },
      { title: "Optical engine chiplets", sub: "LightXcelerate", kind: "engine" as const },
      { title: "19-core MCF array", kind: "fiber-array" as const },
    ],
    links: [{ label: "Direct electrical" }, {}],
  },
];

export default function Product() {
  return (
    <>
      <PageHeader
        group="Technology"
        title="The LightXcelerate optical engine"
        intro="One micro-VCSEL optical engine, from 32 to 1024 lanes or more, delivered as a pluggable module, an on-board module or a chiplet inside your package."
      />
      <Container>
        <Row title="Headline specifications" lead="Optical engine level. Full figures are in the datasheet.">
          <table className="w-full border-collapse text-left">
            <tbody>
              {SPECS.map((s) => (
                <tr key={s.label} className="border-b border-line first:border-t">
                  <th scope="row" className="py-4 pr-6 font-normal text-steel">{s.label}</th>
                  <td className="tnum py-4 pr-6 text-xl font-semibold whitespace-nowrap text-ink">{s.value}</td>
                  <td className="hidden py-4 text-sm text-steel sm:table-cell">{s.note}</td>
                </tr>
              ))}
              <tr className="border-b border-line">
                <th scope="row" className="py-4 pr-6 font-normal text-steel">Bandwidth per engine</th>
                <td className="tnum py-4 pr-6 text-xl font-semibold whitespace-nowrap text-ink">65.5+ Tb/s</td>
                <td className="hidden py-4 text-sm text-steel sm:table-cell">1024 lanes × 64 Gb/s on under 100 W of optical I/O power, and scaling beyond</td>
              </tr>
            </tbody>
          </table>
        </Row>

        <Row title="Bandwidth by configuration" lead="Aggregate Tb/s per engine. Lane count and lane rate scale independently.">
          <BandwidthGrid />
          <p className="mt-3 text-sm text-mist">
            Representative points shown. Lane rate and lane count are configurable across the full range, with no redesign of the
            core technology.
          </p>
        </Row>

        <Row title="Three formats" lead="The same engine and fiber in every product." wide>
          <EngineLegend className="mb-8" />
          <div className="space-y-14">
            {FORMATS.map((f) => (
              <article key={f.name}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <div>
                    <h3 className="text-xl font-semibold text-ink">{f.name}</h3>
                    <p className="mt-0.5 text-steel">{f.tagline}</p>
                  </div>
                  {f.capacity && <p className="tnum text-lg font-semibold text-signal">{f.capacity}</p>}
                </div>
                <p className="mt-2 max-w-[62ch] leading-relaxed text-steel">{f.desc}</p>
                <dl className="tnum mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
                  <dt className="text-mist">Host side</dt>
                  <dd className="font-medium text-ink">{f.host}</dd>
                  <dt className="text-mist">Optical side</dt>
                  <dd className="font-medium text-ink">{f.optical}</dd>
                </dl>
                <div className="mt-6 rounded-md border border-line bg-white p-5 md:p-6">
                  <SignalChain blocks={f.blocks} links={f.links} group={f.group} />
                </div>
              </article>
            ))}
          </div>
        </Row>

        <Row title="Get the datasheet">
          <Prose>
            <p>
              Electrical and optical datasheets for the optical engine are available to qualified partners. Tell us a little about your
              system and we will send them over.
            </p>
          </Prose>
          <div className="mt-8">
            <ButtonLink href={`mailto:${CONTACT_EMAIL}?subject=Datasheet%20request`}>Request the datasheet</ButtonLink>
          </div>
        </Row>
        <SpecFootnote />
      </Container>
    </>
  );
}
