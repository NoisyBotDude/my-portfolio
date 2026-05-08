"use client";

import { startTransition, useState } from "react";

const projectTypeOptions = [
  "Full-stack web app",
  "SaaS dashboard",
  "CRM / automation",
  "AI / LLM feature",
  "Backend / API work",
  "Other",
];

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "launching" | "ready">("idle");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("launching");

    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const company = String(formData.get("company") || "");
    const projectType = String(formData.get("projectType") || "");
    const message = String(formData.get("message") || "");

    const subject = encodeURIComponent(
      `${projectType || "Project inquiry"} from ${name || "a potential client"}`,
    );
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company / Organization: ${company || "Not provided"}`,
        `Project type: ${projectType || "Not specified"}`,
        "",
        message,
      ].join("\n"),
    );

    startTransition(() => {
      setStatus("ready");
    });

    window.location.href = `mailto:ashishsarmah11@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact-form glass-card" onSubmit={handleSubmit}>
      <div className="contact-form__grid">
        <label>
          <span>Name</span>
          <input name="name" placeholder="Your name" required />
        </label>
        <label>
          <span>Email</span>
          <input name="email" type="email" placeholder="you@company.com" required />
        </label>
        <label>
          <span>Company / Organization</span>
          <input name="company" placeholder="Team, startup, or company" />
        </label>
        <label>
          <span>Project type</span>
          <select name="projectType" defaultValue={projectTypeOptions[0]}>
            {projectTypeOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label>
        <span>Message</span>
        <textarea
          name="message"
          rows={6}
          placeholder="Tell me what you're building, what stage you're at, and where you'd like help."
          required
        />
      </label>
      <div className="contact-form__footer">
        <button type="submit" className="glow-button">
          {status === "launching" ? "Launching mail client..." : "Send Project Brief"}
        </button>
        <p>
          {status === "ready"
            ? "Your message payload is ready in your email client."
            : "This form opens your default email client with the project brief pre-filled."}
        </p>
      </div>
    </form>
  );
}
