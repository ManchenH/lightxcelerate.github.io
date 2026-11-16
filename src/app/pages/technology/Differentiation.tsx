import { Container, PageHeader, Row, Prose, Figure, SpecFootnote } from "../../site/ui";
import { FiberEnd } from "../../site/Fiber";
import { SignalChain, EngineLegend } from "../../site/Diagrams";
import { XpuPackage } from "../../site/BriefFigures";
import imgMicroVCSEL from "../../../assets/9cd99a06fa1c9dda098e33591e47594b3739ce89.png";
import imgSEM from "../../../assets/6351bf30dce9d2c3884750b299c41073f676c97b.png";
import imgNRZ from "../../../assets/eye-nrz.png";
import imgPAM4 from "../../../assets/eye-pam4.png";

const PROTOCOLS = ["UCIe", "UALink", "PCIe", "CXL"];

// Data rates shown under the eye diagrams, e.g. "32". Leave null to show the caption without a rate.
const NRZ_RATE: string | null = "32";
const PAM4_RATE: string | null = "56";

// Scale bar on the SEM image. Set it once the scale is known, e.g. { label: "10 µm", widthPercent: 8 },
// where widthPercent is the bar length as a share of the image width.
const SEM_SCALE_BAR: { label: string; widthPercent: number } | null = null;

export default function Differentiation() {
  return (
    <>
      <PageHeader
        group="Technology"
        title="Low-power lasers, built at wafer scale."
        intro="Most optical links use a few fast, power-hungry lasers. We use many small ones. Dense micro-VCSEL arrays, bonded onto silicon and coupled into multicore fiber, give us bandwidth through parallelism instead of brute force."
      />
      <Container>
        <Row title="How it works" lead="Electrons in, photons out." wide>
          <div className="rounded-md border border-line bg-white p-5 md:p-6">
            <EngineLegend className="mb-5" />
            <SignalChain
              blocks={[
                { title: "Host silicon", sub: "XPU, switch or ASIC", kind: "host" },
                { title: "Optical engine", sub: "LightXcelerate", kind: "engine" },
                { title: "19-core multicore fiber (MCF)", sub: "5 cm to 50 m", kind: "fiber" },
              ]}
              links={[{ label: "32–64 Gb/s electrical" }, { label: "Light, < 1.5 pJ/bit" }]}
            />
          </div>
          <Prose className="mt-6">
            <p>
              The host sends ordinary electrical lanes a few millimeters into the optical engine. The engine turns each lane into light
              from its own micro-VCSEL and couples it into a dedicated fiber core.
            </p>
          </Prose>
        </Row>

        <Row title="Micro-VCSEL arrays" lead="Hundreds of laser apertures per square millimeter.">
          <Prose>
            <p>
              VCSELs are proven, efficient lasers that are made and tested on the wafer, like chips. We shrink them and pack them into
              dense arrays, so one engine can drive 1024 lanes or more in a few millimeters of package edge.
            </p>
            <p>
              The arrays are built with heterogeneous III-V-on-silicon integration: compound-semiconductor lasers bonded directly to a
              silicon substrate for output density, drive efficiency and good thermal coupling.
            </p>
          </Prose>
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-[minmax(0,280px)_1fr]">
            <Figure caption="Micro-VCSEL array, top view.">
              <img src={imgMicroVCSEL} alt="Top view of a micro-VCSEL array die on a carrier" className="block h-auto w-full" />
            </Figure>
            <Figure caption="Cross-section SEM of the III-V-to-silicon bond interface, showing sub-micron layer alignment.">
              <div className="flex h-full min-h-[180px] items-center bg-[#5a5a5a] p-3">
                <div className="relative w-full">
                  <img src={imgSEM} alt="Scanning electron microscope cross-section of the bonded die" className="block h-auto w-full" />
                  {SEM_SCALE_BAR && (
                    <div className="absolute bottom-2 right-2 flex flex-col items-center gap-1 rounded-[3px] bg-black/60 px-2 py-1">
                      <span className="block h-[3px] bg-white" style={{ width: `${SEM_SCALE_BAR.widthPercent}%`, minWidth: 24 }} />
                      <span className="text-xs font-medium text-white">{SEM_SCALE_BAR.label}</span>
                    </div>
                  )}
                </div>
              </div>
            </Figure>
          </div>
        </Row>

        <Row title="One laser per fiber core" lead="19 lasers share a single fiber.">
          <div className="grid grid-cols-1 items-center gap-8 sm:grid-cols-[auto_1fr]">
            <FiberEnd size={120} />
            <Prose>
              <p>
                Our VCSELs are grouped in round clusters of 19: one in the center, then rings of 6 and 12. Each cluster couples vertically into a 19-core multicore fiber, one
                laser per core. One fiber carries the traffic that would otherwise need 19 separate fibers, which keeps connectors small
                and the fiber count manageable at hundreds of lanes.
              </p>
            </Prose>
          </div>
        </Row>

        <Row title="Built beside the die" lead="In co-packaged form: no transceiver cages, no long board traces." wide>
          <figure className="mb-8">
            <div className="rounded-md border border-line bg-white p-4 md:p-6">
              <EngineLegend className="mb-4" />
              <XpuPackage />
            </div>
            <figcaption className="mt-3 text-sm leading-relaxed text-mist">
              Optical engines on all four edges of an XPU package. Each engine is a VCSEL array: proven, low-power lasers built at
              wafer scale.
            </figcaption>
          </figure>
          <Prose>
            <p>
              In its co-packaged form, the optical engine sits directly alongside the processor die and connects through standard
              electrical interfaces. Signals
              travel millimeters on copper before turning into light, instead of crossing a board to reach a front-panel module.
            </p>
          </Prose>
        </Row>

        <Row title="Works with the protocols you use" lead="Optical lanes carry existing links unchanged.">
          <ul className="flex flex-wrap gap-2.5">
            {PROTOCOLS.map((p) => (
              <li key={p} className="rounded-full border border-line bg-white px-4 py-1.5 text-[0.95rem] font-medium text-ink">
                {p}
              </li>
            ))}
          </ul>
          <Prose className="mt-6">
            <p>
              The engine carries each electrical lane as light, bit for bit, so existing scale-up and scale-out links run over fiber
              without protocol conversion.
            </p>
          </Prose>
        </Row>

        <Row title="Validated at speed" lead="Each micro-VCSEL can be characterized individually on the wafer.">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Figure caption={`NRZ eye${NRZ_RATE ? ` at ${NRZ_RATE} Gb/s` : ""}, measured per micro-VCSEL.`}>
              <div className="bg-black">
                <img src={imgNRZ} alt="NRZ eye diagram" className="block aspect-[190/102] h-auto w-full object-cover" />
              </div>
            </Figure>
            <Figure caption={`PAM4 eye${PAM4_RATE ? ` at ${PAM4_RATE} Gb/s` : ""}.`}>
              <div className="bg-black">
                <img src={imgPAM4} alt="PAM4 eye diagram" className="block aspect-[190/102] h-auto w-full object-cover" />
              </div>
            </Figure>
          </div>
        </Row>
        <SpecFootnote />
      </Container>
    </>
  );
}
