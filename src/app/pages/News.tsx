import { Container, PageHeader, ButtonLink, ContactButton } from "../site/ui";
import { NEWS, LINKEDIN_URL } from "../site/content";

/** "2026-12-03" → "December 3, 2026". Anything else (e.g. "March 2027") is shown as written. */
function formatDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const d = new Date(value + "T00:00:00");
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function isExternal(href: string) {
  return /^https?:\/\//.test(href) || href.startsWith("mailto:");
}

export default function News() {
  return (
    <>
      <PageHeader
        group="News and events"
        title="News and events"
        intro="Company announcements, conference talks and where to meet the team."
      />
      <Container className="py-14 md:py-20">
        {NEWS.length > 0 && (
          <ol className="divide-y divide-line border-y border-line">
            {NEWS.map((n) => (
              <li key={n.date + n.title} className="grid grid-cols-1 gap-3 py-8 md:grid-cols-12 md:gap-10">
                <div className="flex flex-wrap items-center gap-x-3 md:col-span-3 md:block">
                  <p className="tnum text-sm text-steel">{formatDate(n.date)}</p>
                  <p className="text-sm font-medium text-signal md:mt-1">{n.kind}</p>
                  {n.youtubeId && (
                    <div className="mt-3 aspect-video w-full basis-full overflow-hidden rounded-md border border-line bg-ink md:mt-6">
                      <iframe
                        className="h-full w-full"
                        src={`https://www.youtube-nocookie.com/embed/${n.youtubeId}`}
                        title={n.title}
                        loading="lazy"
                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                      />
                    </div>
                  )}
                  {/* Same frame as the video above: full column width, 16:9. Logos sit inside it, photos fill it,
                      wide banners show in full over a blurred copy of themselves. */}
                  {n.logo && (
                    <div className="relative mt-6 hidden aspect-video w-full overflow-hidden rounded-md border border-line bg-white md:block">
                      {n.logo.fit === "banner" && (
                        <img
                          src={n.logo.src}
                          alt=""
                          aria-hidden="true"
                          className="absolute inset-0 h-full w-full scale-150 object-cover blur-xl"
                        />
                      )}
                      <img
                        src={n.logo.src}
                        alt={n.logo.alt}
                        loading="lazy"
                        className={`relative h-full w-full ${
                          n.logo.fit === "cover" ? "object-cover" : n.logo.fit === "banner" ? "object-contain" : "object-contain p-4"
                        }`}
                      />
                    </div>
                  )}
                </div>
                <div className="md:col-span-9">
                  <h2 className="text-xl font-semibold text-ink">
                    {n.link ? (
                      <a
                        href={n.link}
                        {...(isExternal(n.link) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="hover:text-signal"
                      >
                        {n.title}
                      </a>
                    ) : (
                      n.title
                    )}
                  </h2>
                  {n.place && <p className="mt-1 text-steel">{n.place}</p>}
                  {n.summary && <p className="mt-3 max-w-[64ch] leading-relaxed text-steel">{n.summary}</p>}
                  {(n.cta || n.link || n.youtubeId) && (
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                      {n.cta?.topic && <ContactButton topic={n.cta.topic}>{n.cta.label}</ContactButton>}
                      {n.cta?.href && <ButtonLink href={n.cta.href}>{n.cta.label}</ButtonLink>}
                      {n.youtubeId && (
                        <a
                          href={`https://youtu.be/${n.youtubeId}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-medium text-signal underline decoration-signal/30 underline-offset-4 hover:decoration-signal"
                        >
                          Watch on YouTube
                        </a>
                      )}
                      {n.link && (
                        <a
                          href={n.link}
                          {...(isExternal(n.link) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="font-medium text-signal underline decoration-signal/30 underline-offset-4 hover:decoration-signal"
                        >
                          {n.link.includes("lnkd.in") || n.link.includes("linkedin.com") ? "Read on LinkedIn" : "Read more"}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-14 max-w-[56ch]">
          <h2 className="text-2xl font-semibold text-ink">Stay in touch</h2>
          <p className="mt-3 text-lg leading-relaxed text-steel">
            Follow LightXcelerate on LinkedIn to hear about news and events first. For press and speaking requests, send us a message.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={LINKEDIN_URL}>Follow on LinkedIn</ButtonLink>
            <ContactButton topic="Press inquiry" variant="secondary">
              Press inquiries
            </ContactButton>
          </div>
        </div>
      </Container>
    </>
  );
}
