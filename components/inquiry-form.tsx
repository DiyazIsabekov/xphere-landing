"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRightIcon, CalendarBlankIcon } from "@phosphor-icons/react/ssr";
import { Button } from "@/components/ui/button";

const address = "hello@xphere.ae";

export function InquiryForm() {
  const [draft, setDraft] = useState("");

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const values = new FormData(event.currentTarget);
    const email = String(values.get("email")).trim();
    const date = String(values.get("date"));
    const details = String(values.get("details")).trim();
    const detailsField = event.currentTarget.elements.namedItem("details");

    if (!details && detailsField instanceof HTMLTextAreaElement) {
      detailsField.setCustomValidity("Tell us a little about your event.");
      detailsField.reportValidity();
      return;
    }

    const subject = encodeURIComponent("Xphere event inquiry");
    const body = encodeURIComponent(
      `Hello Xphere,\r\n\r\n${details}\r\n\r\nEvent date: ${date || "To be confirmed"}\r\nWork email: ${email}`,
    );
    setDraft(`mailto:${address}?subject=${subject}&body=${body}`);
  }

  return (
    <form className="inquiry-form" onSubmit={prepareEmail} onChange={() => setDraft("")}>
      <div className="form-row">
        <label>
          Work email
          <input name="email" type="email" autoComplete="email" placeholder="you@company.com" maxLength={254} required />
        </label>
        <label>
          Event date <span>(optional)</span>
          <span className="date-field">
            <input name="date" type="date" />
            <CalendarBlankIcon aria-hidden="true" className="interface-icon date-icon" />
          </span>
        </label>
      </div>
      <label>
        Tell us about your event
        <textarea
          name="details"
          rows={4}
          maxLength={500}
          required
          placeholder="What are you planning, and what would you like guests to do?"
          onChange={(event) => event.currentTarget.setCustomValidity("")}
        />
      </label>
      <Button className="button button-primary" size={null} type="submit">
        Prepare inquiry <ArrowUpRightIcon aria-hidden="true" className="interface-icon button-icon" />
      </Button>
      <div className="form-status" role="status" aria-live="polite">
        {draft ? "Your draft is ready to open in your email app." : "Review and send your inquiry from your email app."}
      </div>
      {draft && <a className="text-link" href={draft}>Open email app <ArrowUpRightIcon aria-hidden="true" className="interface-icon" /></a>}
    </form>
  );
}
