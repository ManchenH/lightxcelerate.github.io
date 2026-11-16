import type { ReactNode } from "react";
import { Container, PageHeader, Prose } from "../site/ui";
import { CONTACT_EMAIL } from "../site/content";

// Placeholder legal pages. Replace the bracketed text with the wording approved by legal counsel.

function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <PageHeader title={title} />
      <Container className="py-14 md:py-20">
        <Prose>{children}</Prose>
      </Container>
    </>
  );
}

export function PrivacyPolicy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>[Privacy policy text to be provided.]</p>
      <p>
        Questions about how we handle personal information can be sent to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-signal underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
        .
      </p>
    </LegalPage>
  );
}

export function TermsOfUse() {
  return (
    <LegalPage title="Terms of Use">
      <p>[Terms of use text to be provided.]</p>
      <p>UCIe, UALink, PCIe and CXL are trademarks of their respective owners.</p>
    </LegalPage>
  );
}
