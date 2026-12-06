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
import { QUOTE_DIALOG_CONTENT, SITE_META } from "../../data/content";

export function QuoteDialog({ open, onOpenChange }) {
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    city: "",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleOpenChange = (nextOpen) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      window.setTimeout(() => setSubmitted(false), 200);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        {!submitted ? (
          <>
            <DialogHeader>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                {SITE_META.brandUpper}
              </span>
              <DialogTitle>{QUOTE_DIALOG_CONTENT.title}</DialogTitle>
              <DialogDescription>
                {QUOTE_DIALOG_CONTENT.description}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="quote-name"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-700"
                >
                  {QUOTE_DIALOG_CONTENT.fields.nameLabel}
                </label>
                <input
                  id="quote-name"
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder={QUOTE_DIALOG_CONTENT.fields.namePlaceholder}
                  className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-phone"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-700"
                  >
                    {QUOTE_DIALOG_CONTENT.fields.phoneLabel}
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    required
                    value={formState.phone}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    placeholder={QUOTE_DIALOG_CONTENT.fields.phonePlaceholder}
                    className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="quote-city"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-700"
                  >
                    {QUOTE_DIALOG_CONTENT.fields.cityLabel}
                  </label>
                  <input
                    id="quote-city"
                    type="text"
                    value={formState.city}
                    onChange={(e) =>
                      setFormState((prev) => ({ ...prev, city: e.target.value }))
                    }
                    placeholder={QUOTE_DIALOG_CONTENT.fields.cityPlaceholder}
                    className="w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-neutral-700"
                >
                  {QUOTE_DIALOG_CONTENT.fields.notesLabel}
                </label>
                <textarea
                  id="quote-notes"
                  rows={2}
                  value={formState.notes}
                  onChange={(e) =>
                    setFormState((prev) => ({ ...prev, notes: e.target.value }))
                  }
                  placeholder={QUOTE_DIALOG_CONTENT.fields.notesPlaceholder}
                  className="w-full resize-none rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-neutral-400 focus:border-black focus:outline-none"
                />
              </div>

              <div className="border-t border-neutral-200 pt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-neutral-500">
                  {QUOTE_DIALOG_CONTENT.note}
                </p>
                <Button type="submit" className="shrink-0">
                  {QUOTE_DIALOG_CONTENT.submitLabel}
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-left">
            <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200">
              <CheckCircle2 className="h-5 w-5 text-accent" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-black">
              {QUOTE_DIALOG_CONTENT.successTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600">
              {QUOTE_DIALOG_CONTENT.successMessage}
            </p>
            <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4">
              <span className="text-xs font-medium text-neutral-500">
                {SITE_META.totalPriceLabel}
              </span>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleOpenChange(false)}
              >
                Done
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
