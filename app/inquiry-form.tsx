"use client";

import { FormEvent, useState } from "react";

export default function InquiryForm() {
  const [emailPrepared, setEmailPrepared] = useState(false);
  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const website = String(data.get("website") ?? "").trim();
    const project = String(data.get("project") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Website inquiry${business ? ` — ${business}` : name ? ` — ${name}` : ""}`;
    const body = [
      `Name: ${name}`,
      `Business: ${business || "Not provided"}`,
      `Email: ${email}`,
      `Current website: ${website || "None"}`,
      `Project type: ${project}`,
      "",
      "What I would like help with:",
      message,
    ].join("\n");

    setEmailPrepared(true);
    window.location.href = `mailto:matthewmcginley@live.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="inquiry-form" onSubmit={prepareEmail}>
      <div className="form-row">
        <label>
          <span>Your name</span>
          <input type="text" name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Email address</span>
          <input type="email" name="email" autoComplete="email" required />
        </label>
      </div>
      <div className="form-row">
        <label>
          <span>Business name</span>
          <input type="text" name="business" autoComplete="organization" required />
        </label>
        <label>
          <span>Current website <i>Optional</i></span>
          <input type="url" name="website" placeholder="https://" inputMode="url" />
        </label>
      </div>
      <label>
        <span>What can I help with?</span>
        <select name="project" defaultValue="New website">
          <option>New website</option>
          <option>Website redesign</option>
          <option>Ongoing website care</option>
          <option>Not sure yet</option>
        </select>
      </label>
      <label>
        <span>Tell me about the project</span>
        <textarea name="message" rows={3} required placeholder="What does your business do, and what would you like the website to accomplish?" />
      </label>
      <button className="button primary" type="submit">Let’s start the conversation <span aria-hidden="true">→</span></button>
      {emailPrepared && <p className="form-status" role="status">Your email draft is ready to open. If your email app didn’t open, contact me at <a href="mailto:matthewmcginley@live.com">matthewmcginley@live.com</a>. Your inquiry has not been sent yet.</p>}
      <p className="form-note">Opens a draft in your email app. Review it and hit send to get in touch.</p>
    </form>
  );
}
