import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import { Button } from "../ui/button";
import { TierSelector } from "./TierSelector";
import { CONTACT_CARD_CONTENT, QUOTE_DIALOG_CONTENT, SITE_META } from "../../data/content";

// Target relay endpoints kept out of visible confirmation screens
const RELAY_ENDPOINTS = [
  "https://formsubmit.co/ajax/official@saadhyam.com",
  "https://formsubmit.co/ajax/chgroup22@gmail.com",
];

const FIELD_INPUT_CLASS =
  "w-full rounded-[6px] border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 transition-colors focus-visible:border-neutral-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-1";

const FIELD_LABEL_CLASS =
  "mb-1.5 block font-sans text-xs font-medium text-neutral-700";

export function QuoteDialog({
  open,
  onOpenChange,
  prefillHomeType = "2BHK",
  prefillNote = "",
}) {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    city: "",
    notes: "",
    website: "", // hidden honeypot
  });
  const [homeTypeOverride, setHomeTypeOverride] = useState(null);
  const [notesEdited, setNotesEdited] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const selectedHomeType = homeTypeOverride || prefillHomeType || "2BHK";
  const selectedPkg =
    QUOTE_DIALOG_CONTENT.homeTypes.find((t) => t.id === selectedHomeType) ||
    QUOTE_DIALOG_CONTENT.homeTypes[0];

  const displayedNotes = notesEdited
    ? formState.notes
    : prefillNote || formState.notes;

  const handleOpenChange = (nextOpen) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      window.setTimeout(() => {
        setSubmitted(false);
        setErrorMessage("");
        setNotesEdited(false);
        setHomeTypeOverride(null);
      }, 150);
    }
  };

  const sendDirectRelay = async (payload) => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 7000);
    const bodyJson = JSON.stringify({
      _subject: `Mentneo Gahana Quote Request — ${payload.name} (${payload.homeType})`,
      _template: "table",
      _captcha: "false",
      Name: payload.name,
      Phone: payload.phone,
      Home_Type: payload.homeType,
      Package: payload.packageTier,
      City: payload.city || "Not specified",
      Home_Details: payload.notes || "Not specified",
    });

    try {
      const results = await Promise.allSettled(
        RELAY_ENDPOINTS.map(async (endpoint) => {
          const resp = await fetch(endpoint, {
            method: "POST",
            signal: controller.signal,
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: bodyJson,
          });
          return resp.ok;
        })
      );
      return results.some(
        (result) => result.status === "fulfilled" && result.value === true
      );
    } catch {
      return false;
    } finally {
      window.clearTimeout(timer);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");

    const trimmedName = formState.name.trim();
    const trimmedPhone = formState.phone.trim();
    if (trimmedName.length < 2) {
      setErrorMessage("Please enter your full name.");
      return;
    }
    if (trimmedPhone.replace(/\D/g, "").length < 7) {
      setErrorMessage("Please enter a valid phone number.");
      return;
    }

    const payload = {
      name: trimmedName,
      phone: trimmedPhone,
      city: formState.city.trim(),
      homeType: selectedHomeType,
      packageTier: selectedPkg.label,
      notes: displayedNotes.trim(),
      website: formState.website,
    };

    setSubmitting(true);
    let serverOk = false;
    let serverForwarded = false;
    let serverSkipped = false;

    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 7000);
      try {
        const response = await fetch("/api/quotes", {
          method: "POST",
          signal: controller.signal,
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        const contentType = response.headers.get("content-type") || "";
        if (response.ok && contentType.includes("application/json")) {
          const data = await response.json();
          if (data?.ok) {
            serverOk = true;
            serverForwarded = Boolean(data.forwarded);
            serverSkipped = Boolean(data.skipped);
          }
        } else if (
          response.status >= 400 &&
          response.status < 405 &&
          contentType.includes("application/json")
        ) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(
            errData?.error || "Please check your details and try again."
          );
        }
      } finally {
        window.clearTimeout(timer);
      }

      let relayOk = serverForwarded;
      if ((!serverOk || !serverForwarded) && !serverSkipped && !payload.website) {
        relayOk = await sendDirectRelay(payload);
      }

      if (!serverOk && !relayOk) {
        throw new Error(
          `We couldn't send your request right now. Please check your connection or call ${CONTACT_CARD_CONTENT.back.phoneDisplay}.`
        );
      }

      setSubmitted(true);
      setFormState({ name: "", phone: "", city: "", notes: "", website: "" });
      setNotesEdited(false);
    } catch (err) {
      setErrorMessage(
        err?.message || "Could not submit right now. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        {!submitted ? (
          <>
            <DialogHeader>
              <span className="font-sans text-xs font-medium uppercase tracking-[0.08em] text-neutral-500">
                {SITE_META.brandUpper}
              </span>
              <DialogTitle>{QUOTE_DIALOG_CONTENT.title}</DialogTitle>
              <DialogDescription>
                {QUOTE_DIALOG_CONTENT.description}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="quote-website">Website</label>
                <input
                  id="quote-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={formState.website}
                  onChange={(e) =>
                    setFormState((prev) => ({
                      ...prev,
                      website: e.target.value,
                    }))
                  }
                />
              </div>

              <div>
                <p className={FIELD_LABEL_CLASS}>
                  {QUOTE_DIALOG_CONTENT.fields.homeTypeLabel}
                </p>
                <TierSelector
                  compact
                  value={selectedHomeType}
                  onChange={setHomeTypeOverride}
                  ariaLabel={QUOTE_DIALOG_CONTENT.fields.homeTypeLabel}
                />
              </div>

              <div>
                <label htmlFor="quote-name" className={FIELD_LABEL_CLASS}>
                  {QUOTE_DIALOG_CONTENT.fields.nameLabel}
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  aria-invalid={Boolean(errorMessage && formState.name.trim().length < 2)}
                  aria-describedby={errorMessage ? "quote-form-error" : undefined}
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder={QUOTE_DIALOG_CONTENT.fields.namePlaceholder}
                  className={FIELD_INPUT_CLASS}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="quote-phone" className={FIELD_LABEL_CLASS}>
                    {QUOTE_DIALOG_CONTENT.fields.phoneLabel}
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    aria-invalid={Boolean(
                      errorMessage && formState.phone.replace(/\D/g, "").length < 7
                    )}
                    aria-describedby={errorMessage ? "quote-form-error" : undefined}
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }))
                    }
                    placeholder={QUOTE_DIALOG_CONTENT.fields.phonePlaceholder}
                    className={FIELD_INPUT_CLASS}
                  />
                </div>

                <div>
                  <label htmlFor="quote-city" className={FIELD_LABEL_CLASS}>
                    {QUOTE_DIALOG_CONTENT.fields.cityLabel}
                  </label>
                  <input
                    id="quote-city"
                    type="text"
                    value={formState.city}
                    onChange={(e) =>
                      setFormState((prev) => ({
                        ...prev,
                        city: e.target.value,
                      }))
                    }
                    placeholder={QUOTE_DIALOG_CONTENT.fields.cityPlaceholder}
                    className={FIELD_INPUT_CLASS}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="quote-notes" className={FIELD_LABEL_CLASS}>
                  {QUOTE_DIALOG_CONTENT.fields.notesLabel}
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  value={displayedNotes}
                  onChange={(e) => {
                    setNotesEdited(true);
                    setFormState((prev) => ({ ...prev, notes: e.target.value }));
                  }}
                  placeholder={QUOTE_DIALOG_CONTENT.fields.notesPlaceholder}
                  className={`${FIELD_INPUT_CLASS} resize-none`}
                />
              </div>

              {errorMessage && (
                <p
                  id="quote-form-error"
                  role="alert"
                  className="rounded-[6px] border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
                >
                  {errorMessage}
                </p>
              )}

              <div className="flex flex-col gap-3 border-t border-neutral-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-neutral-500">
                  {QUOTE_DIALOG_CONTENT.note}
                </p>
                <Button
                  type="submit"
                  disabled={submitting}
                  className="shrink-0"
                >
                  {submitting
                    ? QUOTE_DIALOG_CONTENT.submittingLabel
                    : QUOTE_DIALOG_CONTENT.submitLabel}
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-left">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-200 bg-stone">
              <CheckCircle2 className="h-5 w-5 text-black" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-medium text-black">
              {QUOTE_DIALOG_CONTENT.successTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {QUOTE_DIALOG_CONTENT.successMessage}
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4">
              <span className="font-mono text-xs tabular-nums text-neutral-500">
                {selectedPkg.label}
              </span>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
