import { Container, PageHeader, Row, Prose, PointList, SpecFootnote } from "../../site/ui";
import { FabricDiagram, EngineLegend } from "../../site/Diagrams";
import { ReachScale } from "../../site/BriefFigures";

const APPS = [
  {
    title: "GPU to GPU",
    lead: "Scale-up domains that span racks.",
    body: "Accelerators in a scale-up domain exchange data on every training step. Optical links at the package edge let that domain grow past a single board or rack while keeping bandwidth high and added latency low.",
  },
  {
    title: "GPU to switch",
    lead: "Lower-power scale-up fabrics.",
    body: "Switch fabrics spend much of their power budget on I/O. Optical engines beside the switch ASIC cut energy per bit and let one switch reach more accelerators.",
  },
  {
    title: "GPU to memory",
    lead: "Memory you can pool and share.",
    body: "With fast, low-latency optical transport, DDR and HBM capacity can sit in a shared pool instead of being fixed to each package, and grow independently of compute.",
  },
];

export default function Applications() {
  return (
    <>
      <PageHeader
        group="Technology"
        title="Built for the critical links in AI systems."
        intro="Our optical engines connect accelerators to each other, to switches and to memory, all over the same fiber."
      />
      <Container>
        <section className="py-14 md:py-20">
          <div className="overflow-x-auto rounded-md border border-line bg-white p-4 md:p-8">
            <EngineLegend fill="glow" className="mb-4" />
            <FabricDiagram />
          </div>
          <p className="mt-3 text-sm text-mist">One accelerator package with optical engines on three edges.</p>
        </section>
        {APPS.map((a) => (
          <Row key={a.title} title={a.title} lead={a.lead}>
            <Prose>
              <p>{a.body}</p>
            </Prose>
          </Row>
        ))}

        <Row title="Every distance in the data center" lead="Three orders of magnitude, from on-package to across the row." wide>
          <div className="rounded-md border border-line bg-white p-4 md:p-6">
            <ReachScale />
          </div>
          <Prose className="mt-6">
            <p>
              One optical engine family spans 5 cm on-package links to 50 m across the cluster, where high-speed copper runs out after
              a few meters.
            </p>
          </Prose>
        </Row>

        <Row title="Markets" lead="Built for the fastest-growing workloads in computing.">
          <PointList
            items={[
              { title: "AI and ML clusters", desc: "Scale-up and scale-out fabrics linking thousands of accelerators." },
              { title: "HPC and exascale", desc: "Dense, low-latency node interconnect for exascale systems." },
              { title: "Memory disaggregation", desc: "Pooled, composable memory without the copper distance penalty." },
              { title: "Chiplets and co-packaging", desc: "Optical I/O delivered as a drop-in chiplet beside the host die." },
            ]}
          />
        </Row>
        <SpecFootnote />
      </Container>
    </>
  );
}
