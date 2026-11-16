import { openTallyForm } from "./tally";

// Job applications are collected by a Tally form (tally.so) shown as a pop-up.
// Set this to the ID at the end of the form's share link, e.g. https://tally.so/r/abc123 -> "abc123".
export const TALLY_FORM_ID = "RWxed9";

const APPLY_EMAIL = "manchen@lightxcelerate.com";

// Opens the application form with the job title passed into the form's hidden "position" field.
export function openApplication(position: string) {
  return openTallyForm({
    formId: TALLY_FORM_ID,
    hiddenFields: { position },
    fallbackEmail: APPLY_EMAIL,
    fallbackSubject: `Application: ${position}`,
  });
}
