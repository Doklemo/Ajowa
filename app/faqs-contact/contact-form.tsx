"use client";

import { useState, type FormEvent } from "react";
import heroStyles from "../hero.module.css";
import styles from "./page.module.css";

const subjects = [
  "General Enquiry", "Account Registration", "Identity Verification",
  "Creating a Savings Circle", "Joining a Savings Circle", "Contribution or Payment Issue",
  "Payout Enquiry", "Technical Support", "Other",
];

export default function ContactForm({ endpoint }: { endpoint?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!endpoint || status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className={styles.form} method="post" action={endpoint} onSubmit={sendMessage}>
      <div className={styles.fields}>
        <label>Full Name<input name="name" autoComplete="name" required /></label>
        <label>Email Address<input name="email" type="email" autoComplete="email" required /></label>
        <label>Phone Number<input name="phone" type="tel" autoComplete="tel" /></label>
        <label>
          Subject
          <select name="subject" defaultValue="" required>
            <option value="" disabled>Select a subject</option>
            {subjects.map((subject) => <option key={subject}>{subject}</option>)}
          </select>
        </label>
      </div>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button type="submit" className={heroStyles.primary} disabled={!endpoint || status === "sending"}>
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
      <div role="status">
        {!endpoint && <p>Online support messaging is currently unavailable.</p>}
        {status === "sent" && <p>Thank you for contacting Ajowa. Your message has been received. Our team will review your enquiry and get back to you through the contact details provided.</p>}
        {status === "error" && <p>Your message couldn’t be sent. Please try again.</p>}
      </div>
    </form>
  );
}
