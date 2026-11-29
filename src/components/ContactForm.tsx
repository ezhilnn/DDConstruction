"use client";

import { type FormEvent, useState } from "react";
import { site, waLink } from "@/data/site";

type Enquiry = {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  builtUpArea: string;
  budget: string;
  message: string;
};
const initial: Enquiry = {
  name: "",
  phone: "",
  email: "",
  service: "",
  location: "",
  builtUpArea: "",
  budget: "",
  message: "",
};

export default function ContactForm() {
  const [values, setValues] = useState(initial);
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const lines = [
      "Hello D&D Construction, I’d like to discuss a project.",
      "",
      `Name: ${form.get("name")}`,
      `Phone: ${form.get("phone")}`,
      `Email: ${form.get("email")}`,
      `Service: ${form.get("service")}`,
      form.get("location") ? `Project location: ${form.get("location")}` : "",
      form.get("builtUpArea")
        ? `Approximate built-up area: ${form.get("builtUpArea")}`
        : "",
      form.get("budget") ? `Project budget: ${form.get("budget")}` : "",
      form.get("message") ? `Project details: ${form.get("message")}` : "",
    ].filter(Boolean);
    window.location.assign(waLink(lines.join("\n")));
  }
  function update(field: keyof Enquiry, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
  }
  return (
    <form className="enquiry" onSubmit={onSubmit}>
      <p className="eyebrow">PROJECT ENQUIRY</p>
      <label>
        Full name
        <input
          name="name"
          required
          autoComplete="name"
          placeholder="Your name"
          value={values.name}
          onChange={(event) => update("name", event.target.value)}
        />
      </label>
      <label>
        Phone number
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="Your phone number"
          value={values.phone}
          onChange={(event) => update("phone", event.target.value)}
        />
      </label>
      <label>
        Email address
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
        />
      </label>
      <label>
        Service required
        <select
          name="service"
          required
          value={values.service}
          onChange={(event) => update("service", event.target.value)}
        >
          <option value="" disabled>
            Select a service
          </option>
          <option>Construction & Development</option>
          <option>Architecture & Planning</option>
          <option>Structural Design & Engineering</option>
          <option>Interior Design</option>
          <option>Property Management</option>
          <option>Real Estate & Property Consultancy</option>
          <option>Approvals & Documentation Support</option>
          <option>Other</option>
        </select>
      </label>
      <label>
        Approximate built-up area <span>(optional)</span>
        <input
          name="builtUpArea"
          placeholder="For example, 2,000 sq. ft."
          value={values.builtUpArea}
          onChange={(event) => update("builtUpArea", event.target.value)}
        />
      </label>
      <label>
        Project budget <span>(optional)</span>
        <input
          name="budget"
          placeholder="Your approximate budget"
          value={values.budget}
          onChange={(event) => update("budget", event.target.value)}
        />
      </label>
      <label>
        Project location
        <input
          name="location"
          placeholder="City or area"
          value={values.location}
          onChange={(event) => update("location", event.target.value)}
        />
      </label>
      <label>
        Tell us about the project
        <textarea
          name="message"
          rows={4}
          placeholder="A few details about what you’re planning"
          value={values.message}
          onChange={(event) => update("message", event.target.value)}
        />
      </label>
      <button className="button whatsapp-button" type="submit">
        Continue to WhatsApp ↗
      </button>
      <p className="form-note">
        Your details will be added to a WhatsApp draft. Review it there and tap
        send; this form does not send anything automatically.
      </p>
    </form>
  );
}
