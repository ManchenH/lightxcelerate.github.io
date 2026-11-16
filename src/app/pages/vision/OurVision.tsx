import { Container, PageHeader, Row, Prose, PointList, TextLink, SpecFootnote } from "../../site/ui";

export default function OurVision() {
  return (
    <>
      <PageHeader
        group="Vision"
        label="Empowering Next Computing Paradigm"
        title="The next AI systems will be wired with light."
        intro="Tomorrow’s AI systems will join thousands of chips into one machine, across packages, racks and rows. We build the optical engines that make those links fast, dense and efficient enough to become the default."
      />
      <Container>
        <Row title="Where AI is heading" lead="Models keep growing faster than any single chip.">
          <Prose>
            <p>
              Training and serving frontier models now takes thousands of accelerators working as one machine. Every step waits on
              data moving between chips, switches and memory. The faster and cheaper that movement becomes, the larger the machine you
              can build. We believe light will become the default way chips talk to each other.
            </p>
          </Prose>
        </Row>

        <Row title="What optical I/O changes" lead="Four things change once the package edge speaks light.">
          <PointList
            items={[
              {
                title: "Native protocols, 50 meters away",
                desc: "Extend UCIe, UALink, PCIe and CXL links up to 50 meters over fiber, with minimal added latency.",
              },
              {
                title: "Bandwidth density at the chip edge",
                desc: "Dense micro-VCSEL arrays mount right beside the processor die, putting terabit-class I/O exactly where the data starts.",
              },
              {
                title: "One fabric for every kind of traffic",
                desc: "A single optical network can carry compute, memory and networking traffic, so systems need fewer separate fabrics.",
              },
              {
                title: "Build the rack around the workload",
                desc: "When distance stops costing power, accelerators, memory and switches can sit in different racks and still work as one system.",
              },
            ]}
          />
        </Row>

        <Row title="Read more">
          <div className="flex flex-col gap-3 text-lg sm:flex-row sm:gap-10">
            <TextLink to="/vision/challenge">The challenge we are solving</TextLink>
            <TextLink to="/vision/roadmap">How we get there</TextLink>
          </div>
        </Row>
        <SpecFootnote />
      </Container>
    </>
  );
}
