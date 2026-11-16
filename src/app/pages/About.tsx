import { Container, PageHeader, Row, Prose, TextLink } from "../site/ui";
import { COMPANY, LOCATIONS } from "../site/content";

const CAPABILITIES = [
  { title: "Optoelectronic devices", desc: "Device physics and high-speed laser design." },
  { title: "Silicon photonics", desc: "High-density integrated optical routing and modulation." },
  { title: "Advanced packaging", desc: "Heterogeneous III-V-on-Si and 2.5D/3D integration." },
  { title: "Mixed-signal ICs", desc: "Ultra-low-power, terabit-scale transceiver circuits." },
  { title: "System architecture", desc: "Data-center fabrics and AI cluster topology." },
];

export default function About() {
  return (
    <>
      <PageHeader
        group="About us"
        title="An AI-native fabless team built to ship hardware."
        intro="LightXcelerate brings together device physicists, packaging engineers, circuit designers and system architects to turn optical I/O from research into production hardware."
      />
      <Container>
        <Row title="Who we are">
          <p className="mb-6 text-[0.95rem] font-medium text-ink">
            Founded in {COMPANY.founded} · Headquartered in {COMPANY.headquarters}
          </p>
          <Prose>
            <p>
              We are a semiconductor and photonics company focused on one problem: moving data between AI chips with light instead of
              copper. Our work spans the whole stack, from the laser aperture to how a cluster is wired.
            </p>
            <p>
              That breadth matters. An optical engine only works in a real system if the device, the package, the circuits and the
              architecture are designed together.
            </p>
          </Prose>
        </Row>

        <Row title="What we bring" lead="Five disciplines under one roof.">
          <ul className="divide-y divide-line border-y border-line">
            {CAPABILITIES.map((c) => (
              <li key={c.title} className="grid grid-cols-1 gap-1 py-5 sm:grid-cols-[16rem_1fr] sm:gap-6">
                <span className="font-semibold text-ink">{c.title}</span>
                <span className="text-steel">{c.desc}</span>
              </li>
            ))}
          </ul>
        </Row>

        <Row title="Where we work">
          <Prose>
            <p>Our teams are based in {LOCATIONS}, close to both the semiconductor supply chain and our customers.</p>
            <p>
              Interested in joining? See <TextLink to="/careers">open roles</TextLink>.
            </p>
          </Prose>
        </Row>
      </Container>
    </>
  );
}
