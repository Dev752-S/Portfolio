"use client";

import { useState, type FormEvent } from "react";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personalInfo } from "@/data/personal";
import {
  Send,
  Mail,
  FileText,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";


interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitStatus = "idle" | "loading" | "success" | "error";

function validateForm(form: FormState): FormErrors {
  const errors: FormErrors = {};

  if (!form.name.trim()) errors.name = "Name is required";
  else if (form.name.length > 100) errors.name = "Name is too long";

  if (!form.email.trim()) errors.email = "Email is required";
  else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(form.email))
    errors.email = "Please enter a valid email";

  if (!form.subject.trim()) errors.subject = "Subject is required";
  else if (form.subject.length > 200) errors.subject = "Subject is too long";

  if (!form.message.trim()) errors.message = "Message is required";
  else if (form.message.length < 10) errors.message = "Message must be at least 10 characters";
  else if (form.message.length > 5000) errors.message = "Message is too long";

  return errors;
}

export function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Client-side validation
    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");
    setErrors({});
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "", website: "" });
      } else {
        setStatus("error");
        setErrorMessage(
          data.error || "Something went wrong. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Unable to send message. Please check your connection and try again."
      );
    }
  };

  return (
    <section id="contact" className="section" aria-label="Contact">
      <div className="container">
        <ScrollReveal>
          <SectionHeading
            number="07"
            title="Let's Build Something Secure"
            subtitle="Have a project in mind? Want to collaborate? Drop me a message."
            align="center"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <ScrollReveal delay={0.1} className="lg:col-span-3">
            <div className="card p-6 md:p-8">
              {status === "success" ? (
                <div className="text-center py-8">
                  <CheckCircle2
                    size={48}
                    className="text-success mx-auto mb-4"
                  />
                  <h3 className="heading-3 text-foreground mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-body mb-6">
                    Thank you for reaching out. I&apos;ll get back to you soon.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="btn-secondary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  {/* Honeypot — hidden from real users */}
                  <div className="honeypot" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      value={form.website}
                      onChange={handleChange}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="space-y-5">
                    {/* Name */}
                    <div>
                      <label htmlFor="name" className="form-label">
                        Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className={`form-input ${errors.name ? "border-error" : ""}`}
                        placeholder="Your name"
                        value={form.name}
                        onChange={handleChange}
                        maxLength={100}
                        required
                        aria-describedby={errors.name ? "name-error" : undefined}
                        aria-invalid={!!errors.name}
                      />
                      {errors.name && (
                        <p id="name-error" className="form-error">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="form-label">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className={`form-input ${errors.email ? "border-error" : ""}`}
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={handleChange}
                        maxLength={254}
                        required
                        aria-describedby={errors.email ? "email-error" : undefined}
                        aria-invalid={!!errors.email}
                      />
                      {errors.email && (
                        <p id="email-error" className="form-error">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Subject */}
                    <div>
                      <label htmlFor="subject" className="form-label">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        className={`form-input ${errors.subject ? "border-error" : ""}`}
                        placeholder="What's this about?"
                        value={form.subject}
                        onChange={handleChange}
                        maxLength={200}
                        required
                        aria-describedby={
                          errors.subject ? "subject-error" : undefined
                        }
                        aria-invalid={!!errors.subject}
                      />
                      {errors.subject && (
                        <p id="subject-error" className="form-error">
                          {errors.subject}
                        </p>
                      )}
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" className="form-label">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        className={`form-input min-h-[140px] resize-y ${errors.message ? "border-error" : ""}`}
                        placeholder="Your message..."
                        value={form.message}
                        onChange={handleChange}
                        maxLength={5000}
                        required
                        aria-describedby={
                          errors.message ? "message-error" : undefined
                        }
                        aria-invalid={!!errors.message}
                      />
                      {errors.message && (
                        <p id="message-error" className="form-error">
                          {errors.message}
                        </p>
                      )}
                      <p className="text-xs text-muted mt-1 text-right">
                        {form.message.length} / 5000
                      </p>
                    </div>

                    {/* Error message */}
                    {status === "error" && (
                      <div className="flex items-center gap-2 p-3 rounded-md bg-error/10 border border-error/20">
                        <AlertCircle size={16} className="text-error flex-shrink-0" />
                        <p className="text-sm text-error">{errorMessage}</p>
                      </div>
                    )}

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="btn-primary w-full justify-center"
                    >
                      {status === "loading" ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Contact Info Sidebar */}
          <ScrollReveal delay={0.2} className="lg:col-span-2">
            <div className="space-y-6">
              <div>
                <h3 className="heading-3 text-foreground mb-4">
                  Get in Touch
                </h3>
                <p className="text-body text-sm leading-relaxed">
                  I&apos;m always open to discussing new projects, security
                  challenges, or opportunities to collaborate.
                </p>
              </div>

              {/* Direct links */}
              <div className="space-y-3">
                <a
                  href={`mailto:${personalInfo.social.email}`}
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-accent-light hover:bg-accent-subtle transition-all duration-200 group"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent-subtle">
                    <Mail size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted uppercase tracking-wider">
                      Email
                    </p>
                    <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                      {personalInfo.social.email}
                    </p>
                  </div>
                </a>

                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-accent-light hover:bg-accent-subtle transition-all duration-200 group"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent-subtle">
                    <GithubIcon size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted uppercase tracking-wider">
                      GitHub
                    </p>
                    <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                      GitHub Profile
                    </p>
                  </div>
                </a>

                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-accent-light hover:bg-accent-subtle transition-all duration-200 group"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent-subtle">
                    <LinkedinIcon size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted uppercase tracking-wider">
                      LinkedIn
                    </p>
                    <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                      LinkedIn Profile
                    </p>
                  </div>
                </a>

                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg border border-border hover:border-accent-light hover:bg-accent-subtle transition-all duration-200 group"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-md bg-accent-subtle">
                    <FileText size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-mono text-muted uppercase tracking-wider">
                      Resume
                    </p>
                    <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">
                      Download Resume
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
