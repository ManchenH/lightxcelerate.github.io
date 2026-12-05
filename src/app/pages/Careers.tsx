import { Container, PageHeader, Row, PointList } from "../site/ui";
import { JOBS } from "../site/content";
import { openApplication } from "../components/tallyApply";

export default function Careers() {
  return (
    <>
      <PageHeader
        group="Careers"
        title="Join us in building AI's optical future."
        intro="We are looking for people who want to turn breakthrough physics into production hardware, from the lab to our customers' AI systems. Small team, hard problems and real ownership from day one."
      />
      <Container>
        <Row title="Open roles" lead="Select a role to open the application form.">
          <ul className="divide-y divide-line border-y border-line">
            {JOBS.map((job) => (
              <li key={job.title}>
                <button
                  type="button"
                  onClick={() => openApplication(job.title)}
                  className="group grid w-full grid-cols-1 gap-3 py-7 text-left md:grid-cols-[1fr_auto] md:items-start md:gap-10"
                >
                  <span>
                    <span className="block text-xl font-semibold text-ink group-hover:text-signal">{job.title}</span>
                    <span className="mt-2 block max-w-[60ch] leading-relaxed text-steel">{job.desc}</span>
                    <span className="mt-3 block text-sm text-mist">{`${job.type} · ${job.location}`}</span>
                  </span>
                  <span className="inline-flex w-fit items-center rounded-[6px] border border-ink/25 px-4 py-2 text-[0.95rem] font-medium text-ink transition-colors group-hover:border-ink group-hover:bg-white">
                    Apply
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-steel">
            Don't see your role?{" "}
            <button
              type="button"
              onClick={() => openApplication("General Application")}
              className="font-medium text-signal underline decoration-signal/30 underline-offset-4 hover:decoration-signal"
            >
              Send a general application
            </button>
            .
          </p>
        </Row>

        <Row title="How we work">
          <PointList
            items={[
              { title: "Whole-stack problems", desc: "Device, package, circuit and system engineers sit on the same team and design together." },
              { title: "Ownership", desc: "You own a part of the product end to end, from first prototype to production." },
              { title: "Two locations", desc: "Teams in Santa Clara, USA and Linkou, Taiwan, close to our customers and to the supply chain." },
              { title: "Hardware that ships", desc: "Our goal is production silicon in real AI systems, not papers alone." },
            ]}
          />
          <p className="mt-12 border-t border-line pt-6 text-steel">LightXcelerate is an equal opportunity employer.</p>
        </Row>
      </Container>
    </>
  );
}
