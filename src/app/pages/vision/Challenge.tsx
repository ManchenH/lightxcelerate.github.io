import { Container, PageHeader, Row, PointList, Prose, SpecFootnote } from "../../site/ui";
import { EnergyCompare } from "../../site/BriefFigures";

const COMPARISON = [
  { row: "Where it connects", copper: "Package pins and board traces", pluggable: "Front-panel module cage", lxc: "Beside the die, at the package edge" },
  { row: "Reach", copper: "A few meters at high speed", pluggable: "Hundreds of meters to kilometers", lxc: "5 cm to 50 m" },
  { row: "Energy per bit", copper: "Rises steeply with speed and distance", pluggable: "~15 pJ/bit*", lxc: "Under 1.5 pJ/bit" },
  { row: "Bandwidth at the edge", copper: "Limited by pin count", pluggable: "Limited by front-panel space", lxc: "65.5 Tb/s or more per engine (1024+ lanes)" },
];

export default function Challenge() {
  return (
    <>
      <PageHeader
        group="Vision"
        title="AI scaling is now a connectivity problem."
        intro="Compute grows every generation, but the copper wires that feed it do not. Electrical I/O is running out of reach, shoreline and power budget, and in large AI clusters, moving data is becoming one of the biggest costs of computing."
      />
      <Container>
        <Row title="Four bottlenecks" lead="Each one gets worse as clusters grow.">
          <PointList
            items={[
              {
                title: "The copper ceiling",
                desc: "Electrical links top out at short reach and high power. Large GPU clusters need bandwidth densities that copper cannot deliver.",
              },
              {
                title: "The memory wall",
                desc: "On-package memory is physically bounded. Pooling memory across a rack needs fast, low-latency transport, not short electrical bridges.",
              },
              {
                title: "Power lost in switching",
                desc: "Electrical switch fabrics spend significant power just moving data across boards before any of it reaches compute.",
              },
              {
                title: "Power and space limits",
                desc: "Data-center power budgets are fixed. Every watt spent on I/O is a watt that cannot go to the accelerators.",
              },
            ]}
          />
        </Row>

        <Row title="How the options compare" lead="Copper, pluggable optics and an optical engine at the package edge.">
          <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
            <table className="w-full min-w-[620px] border-collapse text-left">
              <thead>
                <tr className="border-b border-ink/30 text-sm text-steel">
                  <th scope="col" className="py-3 pr-4 font-medium"><span className="sr-only">Property</span></th>
                  <th scope="col" className="py-3 pr-4 font-medium">Copper</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Pluggable optics</th>
                  <th scope="col" className="py-3 font-semibold text-signal">LightXcelerate</th>
                </tr>
              </thead>
              <tbody className="text-[0.975rem]">
                {COMPARISON.map((c) => (
                  <tr key={c.row} className="border-b border-line align-top">
                    <th scope="row" className="py-4 pr-4 font-medium text-ink">{c.row}</th>
                    <td className="py-4 pr-4 text-steel">{c.copper}</td>
                    <td className="py-4 pr-4 text-steel">{c.pluggable}</td>
                    <td className="tnum py-4 font-medium text-ink">{c.lxc}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Row>

        <Row title="Up to 10× less I/O energy per bit" lead="What the difference means at data-center scale.">
          <EnergyCompare />
        </Row>

        <Row title="What has to change">
          <Prose>
            <p>
              The fix is not a faster version of the same link. It is moving the conversion from electrical to optical as close to the
              processor as possible, so that every bit leaves the package as light. That keeps electrical traces short, lets one fiber
              carry many lanes, and makes distance almost free in energy terms.
            </p>
          </Prose>
        </Row>
        <SpecFootnote />
      </Container>
    </>
  );
}
