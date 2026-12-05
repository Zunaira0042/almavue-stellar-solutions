import { useState, type ChangeEvent, type FormEvent } from "react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LoaderCircle, Mail, Send } from "lucide-react";
import { Linkedin } from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

// Formspree endpoint
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mdezonvo";

const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your full name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address.").max(254, "Email must be 254 characters or fewer."),
  subject: z.string().trim().max(150, "Subject must be 150 characters or fewer."),
  message: z.string().trim().min(1, "Please enter a message.").max(4000, "Message must be 4,000 characters or fewer."),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;
type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;
type SubmissionStatus = "idle" | "success" | "error";

const initialFormValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const Contact = () => {
  const [values, setValues] = useState<ContactFormValues>(initialFormValues);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [honeypot, setHoneypot] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>("idle");
  const [submissionMessage, setSubmissionMessage] = useState("");

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSubmissionStatus("idle");
    setSubmissionMessage("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const result = contactFormSchema.safeParse(values);

    if (!result.success) {
      const nextErrors: ContactFormErrors = {};

      for (const issue of result.error.issues) {
        const field = issue.path[0];

        if (typeof field === "string" && field in initialFormValues) {
          nextErrors[field as keyof ContactFormValues] ??= issue.message;
        }
      }

      setErrors(nextErrors);
      setSubmissionStatus("idle");
      setSubmissionMessage("");
      return;
    }

    if (honeypot.trim()) {
      setSubmissionStatus("error");
      setSubmissionMessage("We couldn't send your message. Please try again.");
      return;
    }

    if (FORMSPREE_ENDPOINT.includes("REPLACE_WITH_YOUR_FORM_ID")) {
      setSubmissionStatus("error");
      setSubmissionMessage("The contact form is not configured yet. Please try again later.");
      return;
    }

    setIsSending(true);
    setSubmissionStatus("idle");
    setSubmissionMessage("");

    const payload = new FormData();
    payload.set("name", result.data.name);
    payload.set("email", result.data.email);
    payload.set("_replyto", result.data.email);
    payload.set("subject", result.data.subject);
    payload.set("_subject", result.data.subject || "New message from the Almavue website");
    payload.set("message", result.data.message);
    payload.set("_gotcha", honeypot);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: payload,
      });

      if (!response.ok) {
        throw new Error("Formspree did not accept the message.");
      }

      setValues(initialFormValues);
      setSubmissionStatus("success");
      setSubmissionMessage("Thanks for reaching out. Your message has been sent.");
    } catch {
      setSubmissionStatus("error");
      setSubmissionMessage("We couldn't send your message just now. Please try again in a moment.");
    } finally {
      setIsSending(false);
    }
  };

  const renderError = (field: keyof ContactFormValues) =>
    errors[field] ? (
      <span id={`${field}-error`} className="mt-1 block text-sm text-destructive">
        {errors[field]}
      </span>
    ) : null;

  const inputClassName =
    "mt-2 w-full rounded-md border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  return (
    <section id="contact" className="scroll-mt-20 bg-muted/30 py-20 sm:py-24">
      <div className="container mx-auto px-4">

        {/* Section Heading */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <h2 className="mb-5 text-3xl font-bold sm:text-4xl md:text-5xl">
            Have an Idea?{" "}
            <span className="bg-gradient-accent bg-clip-text text-transparent">
              Let&apos;s Hear From You.
            </span>
          </h2>

          <p className="text-base leading-relaxed text-foreground/80 sm:text-lg">
            Whether you have a question, a project proposal, an educational initiative,
            or an opportunity to explore, we&apos;d be happy to hear from you.
          </p>
        </div>

        {/* Contact Form */}
        <div className="mx-auto max-w-[800px]">

          <Card className="border-border/60 bg-gradient-card shadow-card">
            <CardContent className="p-5 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">

                {/* Honeypot */}
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <label htmlFor="contact-website">Leave this field empty</label>
                  <input
                    id="contact-website"
                    name="_gotcha"
                    type="text"
                    value={honeypot}
                    onChange={(event: ChangeEvent<HTMLInputElement>) =>
                      setHoneypot(event.target.value)
                    }
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* Name and Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-medium text-foreground"
                    >
                      Full Name <span className="text-destructive">*</span>
                    </label>

                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={100}
                      required
                      value={values.name}
                      onChange={(event) => handleFieldChange("name", event.target.value)}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "name-error" : undefined}
                      className={inputClassName}
                      placeholder="Your name"
                    />

                    {renderError("name")}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="text-sm font-medium text-foreground"
                    >
                      Email Address <span className="text-destructive">*</span>
                    </label>

                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      maxLength={254}
                      required
                      value={values.email}
                      onChange={(event) => handleFieldChange("email", event.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      className={inputClassName}
                      placeholder="you@example.com"
                    />

                    {renderError("email")}
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="text-sm font-medium text-foreground"
                  >
                    Subject <span className="text-muted-foreground">(optional)</span>
                  </label>

                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    maxLength={150}
                    value={values.subject}
                    onChange={(event) => handleFieldChange("subject", event.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    className={inputClassName}
                    placeholder="What is this about?"
                  />

                  {renderError("subject")}
                </div>

                {/* Message */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-foreground"
                  >
                    Message <span className="text-destructive">*</span>
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    maxLength={4000}
                    required
                    value={values.message}
                    onChange={(event) => handleFieldChange("message", event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className={`${inputClassName} min-h-36 resize-y`}
                    placeholder="Tell us a little about your idea..."
                  />

                  {renderError("message")}
                </div>

                {/* Submit Button */}
                <div className="flex flex-col items-start gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
                  <Button
                    type="submit"
                    disabled={isSending}
                    className="min-w-40 bg-gradient-accent font-semibold text-background transition-all hover:shadow-glow"
                  >
                    {isSending ? (
                      <LoaderCircle
                        className="mr-2 h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                    ) : (
                      <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                    )}

                    {isSending ? "Sending..." : "Send Message"}
                  </Button>

                  <p
                    aria-live="polite"
                    role={submissionStatus === "error" ? "alert" : "status"}
                    className={
                      submissionStatus === "success"
                        ? "text-sm text-accent"
                        : submissionStatus === "error"
                          ? "text-sm text-destructive"
                          : "sr-only"
                    }
                  >
                    {submissionMessage}
                  </p>
                </div>

              </form>
            </CardContent>
          </Card>

          {/* Divider and Contact Links */}
          <div className="mt-8 border-t border-border/60 pt-6">
            <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">

              {/* Email */}
              <a
                href="mailto:contact@almavue.com"
                className="inline-flex items-center gap-3 text-sm font-medium text-foreground transition-colors hover:text-accent sm:text-base"
              >
                <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
                contact@almavue.com
              </a>

              {/* Social Media Icons */}
              <div className="flex items-center gap-6">

                <a
                  href="https://www.linkedin.com/company/almavue"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Almavue on LinkedIn"
                  className="text-accent transition-transform duration-300 hover:scale-110 hover:text-accent/80"
                >
                  <Linkedin size={24} />
                </a>

                <a
                  href="https://www.instagram.com/_almavue"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Almavue on Instagram"
                  className="text-accent transition-transform duration-300 hover:scale-110 hover:text-accent/80"
                >
                  <FaInstagram size={24} />
                </a>

                <a
                  href="https://www.facebook.com/almavue"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Almavue on Facebook"
                  className="text-accent transition-transform duration-300 hover:scale-110 hover:text-accent/80"
                >
                  <FaFacebook size={24} />
                </a>

                <a
                  href="https://www.youtube.com/@Almavue"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Almavue on YouTube"
                  className="text-accent transition-transform duration-300 hover:scale-110 hover:text-accent/80"
                >
                  <FaYoutube size={24} />
                </a>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;