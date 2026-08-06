import { createFileRoute } from "@tanstack/react-router";
import { Globe, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { FgLogo } from "@/components/brand/FgLogo";
import { Toaster } from "@/components/ui/sonner";
import { emailField, nameField, requiredTextField, validateField } from "@/lib/form-validation";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact FG Media Group — Advertising, Partnerships & Press" },
      {
        name: "description",
        content:
          "Get in touch with FG Media Group in Bengaluru for advertising, partnerships, the TEASER platform, AP Media Application or press inquiries.",
      },
      { property: "og:title", content: "Contact FG Media Group" },
      {
        property: "og:description",
        content: "Email info@fgco.in or call +91 73820 98888 — Bengaluru, Karnataka.",
      },
    ],
  }),
  component: Contact,
});

const details = [
  { icon: Globe, label: "Website", value: "www.fgco.in" },
  { icon: Mail, label: "Email", value: "info@fgco.in" },
  { icon: Mail, label: "CEO Email", value: "ceo.teaser@gmail.com" },
  { icon: Phone, label: "Mobile", value: "+91 73820 98888" },
  { icon: MessageCircle, label: "WhatsApp", value: "+91 89850 98888" },
  { icon: MapPin, label: "Office", value: "#107, 2nd Main, MLA Layout, RT Nagar, Bengaluru 560032" },
];

const inquiryTypes = [
  "General Inquiry",
  "Advertising & Partnerships",
  "TEASER Platform",
  "Publications",
  "AP Media Application",
  "Press & Media",
  "Other",
];

const fieldClass =
  "mt-3 w-full rounded-xl border border-border bg-black/50 px-4 py-3.5 text-sm text-foreground outline-none placeholder:text-muted-foreground/60 focus:border-gold/50";
const labelClass = "text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase";

function Contact() {
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const message = (form.elements.namedItem("message") as HTMLInputElement).value;

    const nextErrors: Record<string, string> = {};
    const nameError = validateField(nameField, name);
    const emailError = validateField(emailField, email);
    const messageError = validateField(requiredTextField("Message"), message);

    if (nameError) nextErrors.name = nameError;
    if (emailError) nextErrors.email = emailError;
    if (messageError) nextErrors.message = messageError;

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent — we'll get back to you shortly.");
      form.reset();
    }, 600);
  }

  return (
    <>
      <Toaster />
      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="section-label">Get In Touch</p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] md:text-7xl">
          Contact <span className="italic text-gold">Us</span>
        </h1>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 pb-28 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <h2 className="font-serif text-3xl">Let's Connect</h2>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
            Whether you're interested in advertising, partnerships, the TEASER platform, AP Media
            Application, or have a press inquiry — we'd love to hear from you.
          </p>

          <ul className="mt-10 space-y-4">
            {details.map((d) => (
              <li
                key={d.label}
                className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-accent">
                  <d.icon className="h-4 w-4 text-gold" />
                </span>
                <div>
                  <p className={labelClass}>{d.label}</p>
                  <p className="mt-1 text-sm">{d.value}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-start gap-4 rounded-2xl border border-gold/25 bg-gold/[0.06] p-6">
            <FgLogo size="sm" showText={false} className="shrink-0" />
            <div>
              <p className="text-sm font-semibold">FG Media Group</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Advertising across HIT News · Happy India Times · Kurukshetra · AP Media
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={onSubmit}
          className="rounded-3xl border border-border bg-surface p-8 md:p-12"
        >
          <h2 className="font-serif text-3xl">Send a Message</h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="name">
                Full Name <span className="text-gold">*</span>
              </label>
              <input id="name" name="name" required placeholder="John Smith" className={fieldClass} />
              {errors.name && <p className="mt-1 text-xs text-en">{errors.name}</p>}
            </div>
            <div>
              <label className={labelClass} htmlFor="email">
                Email Address <span className="text-gold">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="name@example.com"
                className={fieldClass}
              />
              {errors.email && <p className="mt-1 text-xs text-en">{errors.email}</p>}
            </div>
            <div>
              <label className={labelClass} htmlFor="company">
                Company / Organisation
              </label>
              <input
                id="company"
                name="company"
                placeholder="Your Organisation"
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="type">
                Inquiry Type
              </label>
              <select id="type" name="type" className={fieldClass} defaultValue="">
                <option value="" disabled>
                  Select type...
                </option>
                {inquiryTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6">
            <label className={labelClass} htmlFor="message">
              Message <span className="text-gold">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              placeholder="Tell us how we can help..."
              className={fieldClass}
            />
            {errors.message && <p className="mt-1 text-xs text-en">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={sending}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold px-7 py-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
          >
            <Send className="h-4 w-4" /> {sending ? "Sending..." : "Send Message"}
          </button>
        </form>
      </section>
    </>
  );
}
