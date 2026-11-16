import { Container, PageHeader, Row } from "../site/ui";
import { CONTACT_EMAIL, LINKEDIN_URL, LOCATIONS } from "../site/content";
import { openContact } from "../components/contactForm";

// Each topic opens the contact form with the topic filled in (the form's hidden "topic" field).
const TOPICS = [
  { title: "Partnerships and evaluation", desc: "Chip, system and data-center teams exploring optical I/O.", topic: "Partnership inquiry" },
  { title: "Datasheets", desc: "Electrical and optical datasheets for the optical engine.", topic: "Datasheet request" },
  { title: "Investors", desc: "Funding, strategy and company updates.", topic: "Investor inquiry" },
  { title: "Press and events", desc: "Interviews, speaking and conference requests.", topic: "Press inquiry" },
];

export default function Contact() {
  return (
    <>
      <PageHeader
        title="Contact us"
        intro="Tell us what you are building and we will get back to you."
      />
      <Container>
        <Row title="Email" lead="Pick a topic to open a short form.">
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-2xl font-semibold text-ink underline decoration-ink/20 underline-offset-[6px] hover:decoration-signal md:text-3xl"
          >
            {CONTACT_EMAIL}
          </a>
          <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2">
            {TOPICS.map((t) => (
              <li key={t.title} className="bg-white">
                <button
                  type="button"
                  onClick={() => openContact(t.topic)}
                  className="block h-full w-full p-6 text-left transition-colors hover:bg-haze"
                >
                  <span className="block font-semibold text-ink">{t.title}</span>
                  <span className="mt-1.5 block text-sm leading-relaxed text-steel">{t.desc}</span>
                </button>
              </li>
            ))}
          </ul>
        </Row>

        <Row title="Elsewhere" tight>
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-steel">LinkedIn</dt>
              <dd className="mt-1">
                <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-signal underline decoration-signal/30 underline-offset-4 hover:decoration-signal">
                  linkedin.com/company/lightxcelerate
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-steel">Locations</dt>
              <dd className="mt-1 font-medium text-ink">{LOCATIONS}</dd>
            </div>
          </dl>
        </Row>
      </Container>
    </>
  );
}
