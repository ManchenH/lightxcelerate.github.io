import { openTallyForm } from "./tally";
import { CONTACT_EMAIL } from "../site/content";

// Contact requests (book a demo, datasheets, press, investors …) are collected by a Tally form
// shown as a pop-up: https://tally.so/r/o9RGGM
// Each button passes its topic (e.g. "Book a demo") into the form's hidden field "topic".
export const CONTACT_FORM_ID = "o9RGGM";

/** Opens the contact form with `topic` passed into the form's hidden "topic" field. */
export function openContact(topic: string) {
  return openTallyForm({
    formId: CONTACT_FORM_ID,
    hiddenFields: { topic },
    fallbackEmail: CONTACT_EMAIL,
    fallbackSubject: topic,
  });
}
