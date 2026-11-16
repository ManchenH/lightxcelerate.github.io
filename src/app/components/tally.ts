// Forms on the site are Tally forms (tally.so) shown as a pop-up over the page.
// A form's ID is the part at the end of its share link, e.g. https://tally.so/r/abc123 -> "abc123".

const EMBED_SCRIPT = "https://tally.so/widgets/embed.js";

declare global {
  interface Window {
    Tally?: {
      openPopup: (formId: string, options?: Record<string, unknown>) => void;
    };
  }
}

let loading: Promise<void> | null = null;

function loadTally(): Promise<void> {
  if (window.Tally) return Promise.resolve();
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = EMBED_SCRIPT;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      loading = null;
      reject(new Error("Could not load Tally"));
    };
    document.body.appendChild(script);
  });
  return loading;
}

/**
 * Opens a Tally form as a pop-up, passing `hiddenFields` into the form's hidden fields.
 * If the pop-up script can't load, opens the form in a new tab instead; if that is blocked too
 * (or no form ID is set), starts an email to `fallbackEmail` with `fallbackSubject`.
 */
export async function openTallyForm({
  formId,
  hiddenFields = {},
  fallbackEmail,
  fallbackSubject,
}: {
  formId: string;
  hiddenFields?: Record<string, string>;
  fallbackEmail: string;
  fallbackSubject: string;
}) {
  const emailFallback = () => {
    window.location.href = `mailto:${fallbackEmail}?subject=${encodeURIComponent(fallbackSubject)}`;
  };
  if (!formId) {
    emailFallback();
    return;
  }
  try {
    await loadTally();
    window.Tally!.openPopup(formId, {
      layout: "modal",
      width: 640,
      overlay: true,
      hiddenFields,
    });
  } catch {
    const query = new URLSearchParams(hiddenFields).toString();
    const tab = window.open(`https://tally.so/r/${formId}${query ? `?${query}` : ""}`, "_blank");
    if (!tab) emailFallback();
  }
}
