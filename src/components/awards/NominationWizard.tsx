import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { FileDropzone } from "@/components/awards/FileDropzone";
import { fieldClass, labelClass } from "@/components/awards/form-styles";
import { nominationCategories, nomineeTypes, publicationOptions } from "@/data/awards";
import {
  emailField,
  nameField,
  optionalUrlField,
  phoneField,
  requiredTextField,
} from "@/lib/form-validation";

const wordCount = (text: string) => text.trim().split(/\s+/).filter(Boolean).length;

const schema = z.object({
  nominatorName: nameField,
  nominatorOrg: z.string().optional(),
  nominatorEmail: emailField,
  nominatorPhone: phoneField,
  relationship: z.string().optional(),
  nomineeType: z.enum(nomineeTypes, { message: "Select a nomination type" }),
  nomineeName: requiredTextField("Nominee name"),
  nomineeDesignation: z.string().optional(),
  nomineePhone: phoneField,
  nomineeEmail: emailField,
  nomineeLocation: requiredTextField("Location"),
  nomineeSocial: z.string().optional(),
  category: z.enum(nominationCategories, { message: "Select a category" }),
  publications: z.array(z.string()).min(1, "Select at least one publication"),
  executiveSummary: z
    .string()
    .trim()
    .min(1, "Executive summary is required")
    .refine((v) => wordCount(v) <= 100, "Maximum 100 words"),
  achievement: requiredTextField("Achievement description"),
  impact: z.string().optional(),
  futureGoals: z.string().optional(),
  altVideoLink: optionalUrlField,
  declaration: z.literal(true, {
    errorMap: () => ({ message: "You must accept the declaration" }),
  }),
});

type FormData = z.infer<typeof schema>;

const STEPS = [
  "Nominator",
  "Nominee",
  "Categories",
  "Justification",
  "Media",
  "Declaration",
] as const;

const stepFields: Record<number, (keyof FormData)[]> = {
  0: ["nominatorName", "nominatorEmail", "nominatorPhone"],
  1: ["nomineeType", "nomineeName", "nomineePhone", "nomineeEmail", "nomineeLocation"],
  2: ["category", "publications"],
  3: ["executiveSummary", "achievement"],
  4: [],
  5: ["declaration"],
};

export function NominationWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null);
  const [supportingDocs, setSupportingDocs] = useState<File | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      publications: [],
      declaration: undefined,
    },
    mode: "onChange",
  });

  const {
    register,
    watch,
    setValue,
    trigger,
    handleSubmit,
    formState: { errors },
  } = form;

  const publications = watch("publications") ?? [];
  const executiveSummary = watch("executiveSummary") ?? "";
  const summaryWords = wordCount(executiveSummary);

  async function nextStep() {
    if (step === 4 && !profilePhoto) {
      toast.error("Profile photo or company logo is required.");
      return;
    }
    const fields = stepFields[step];
    const valid = fields.length === 0 || (await trigger(fields));
    if (valid) setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }

  function prevStep() {
    setStep((s) => Math.max(s - 1, 0));
  }

  function togglePublication(pub: string) {
    const current = publications;
    const next = current.includes(pub) ? current.filter((p) => p !== pub) : [...current, pub];
    setValue("publications", next, { shouldValidate: true });
  }

  async function onSubmit(data: FormData) {
    if (!profilePhoto) {
      toast.error("Profile photo or company logo is required.");
      setStep(4);
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    toast.success("Nomination submitted successfully. Thank you!");
    void navigate({ to: "/awards" });
    void data;
    void supportingDocs;
    void videoFile;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="rounded-3xl border border-border bg-surface p-6 shadow-2xl shadow-black/20 sm:p-8 md:p-10 lg:p-12"
    >
      <nav aria-label="Nomination steps" className="mb-10">
        <div className="flex gap-1">
          {STEPS.map((label, i) => (
            <div
              key={label}
              aria-current={i === step ? "step" : undefined}
              className={`h-1 flex-1 rounded-full transition-colors ${
                i <= step ? "bg-gold" : "bg-border"
              }`}
              title={label}
            />
          ))}
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          Step {step + 1} of {STEPS.length}: <span className="text-foreground">{STEPS[step]}</span>
        </p>
      </nav>

      {step === 0 && (
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="nominatorName">
              Full Name <span className="text-gold">*</span>
            </label>
            <input id="nominatorName" {...register("nominatorName")} className={fieldClass} />
            {errors.nominatorName && (
              <p className="mt-1 text-xs text-en">{errors.nominatorName.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass} htmlFor="nominatorOrg">
              Organization / Affiliation
            </label>
            <input id="nominatorOrg" {...register("nominatorOrg")} className={fieldClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="nominatorEmail">
              Email Address <span className="text-gold">*</span>
            </label>
            <input
              id="nominatorEmail"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              {...register("nominatorEmail")}
              className={fieldClass}
            />
            {errors.nominatorEmail && (
              <p className="mt-1 text-xs text-en">{errors.nominatorEmail.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass} htmlFor="nominatorPhone">
              Phone / WhatsApp <span className="text-gold">*</span>
            </label>
            <input
              id="nominatorPhone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              placeholder="10-digit mobile number"
              maxLength={15}
              {...register("nominatorPhone")}
              className={fieldClass}
            />
            {errors.nominatorPhone && (
              <p className="mt-1 text-xs text-en">{errors.nominatorPhone.message}</p>
            )}
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass} htmlFor="relationship">
              Relationship to Nominee
            </label>
            <input
              id="relationship"
              {...register("relationship")}
              placeholder="e.g. Self, Colleague, Manager, Client"
              className={fieldClass}
            />
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-6">
          <div>
            <p className={labelClass}>
              Type of Nomination <span className="text-gold">*</span>
            </p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {nomineeTypes.map((type) => (
                <label
                  key={type}
                  className={`flex cursor-pointer items-center gap-3 rounded-2xl border p-4 transition-colors ${
                    watch("nomineeType") === type
                      ? "border-gold/40 bg-gold/10"
                      : "border-border bg-card hover:border-gold/20"
                  }`}
                >
                  <input
                    type="radio"
                    value={type}
                    {...register("nomineeType")}
                    className="accent-gold"
                  />
                  <span className="text-sm">{type}</span>
                </label>
              ))}
            </div>
            {errors.nomineeType && (
              <p className="mt-1 text-xs text-en">{errors.nomineeType.message}</p>
            )}
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="nomineeName">
                Nominee Name <span className="text-gold">*</span>
              </label>
              <input id="nomineeName" {...register("nomineeName")} className={fieldClass} />
              {errors.nomineeName && (
                <p className="mt-1 text-xs text-en">{errors.nomineeName.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass} htmlFor="nomineeDesignation">
                Designation / Job Title
              </label>
              <input
                id="nomineeDesignation"
                {...register("nomineeDesignation")}
                className={fieldClass}
              />
            </div>
            <div>
              <label className={labelClass} htmlFor="nomineePhone">
                Contact Number <span className="text-gold">*</span>
              </label>
              <input
                id="nomineePhone"
                type="tel"
                inputMode="numeric"
                autoComplete="tel"
                placeholder="10-digit mobile number"
                maxLength={15}
                {...register("nomineePhone")}
                className={fieldClass}
              />
              {errors.nomineePhone && (
                <p className="mt-1 text-xs text-en">{errors.nomineePhone.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass} htmlFor="nomineeEmail">
                Email Address <span className="text-gold">*</span>
              </label>
              <input
                id="nomineeEmail"
                type="email"
                autoComplete="email"
                placeholder="name@example.com"
                {...register("nomineeEmail")}
                className={fieldClass}
              />
              {errors.nomineeEmail && (
                <p className="mt-1 text-xs text-en">{errors.nomineeEmail.message}</p>
              )}
            </div>
            <div>
              <label className={labelClass} htmlFor="nomineeLocation">
                Location <span className="text-gold">*</span>
              </label>
              <input
                id="nomineeLocation"
                {...register("nomineeLocation")}
                placeholder="City, State, Country"
                className={fieldClass}
              />
              {errors.nomineeLocation && (
                <p className="mt-1 text-xs text-en">{errors.nomineeLocation.message}</p>
              )}
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="nomineeSocial">
                Social Media Links
              </label>
              <textarea
                id="nomineeSocial"
                {...register("nomineeSocial")}
                rows={3}
                placeholder="LinkedIn, Twitter/X, Instagram, Website..."
                className={fieldClass}
              />
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div>
            <label className={labelClass} htmlFor="category">
              HIT Awards Nomination Category <span className="text-gold">*</span>
            </label>
            <select id="category" {...register("category")} className={fieldClass} defaultValue="">
              <option value="" disabled>
                Select category...
              </option>
              {nominationCategories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            {errors.category && <p className="mt-1 text-xs text-en">{errors.category.message}</p>}
          </div>
          <div>
            <p className={labelClass}>
              Preferred Publication <span className="text-gold">*</span>
            </p>
            <div className="mt-3 space-y-3">
              {publicationOptions.map((pub) => (
                <label
                  key={pub}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition-colors ${
                    publications.includes(pub)
                      ? "border-gold/40 bg-gold/10"
                      : "border-border bg-card"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={publications.includes(pub)}
                    onChange={() => togglePublication(pub)}
                    className="accent-gold"
                  />
                  <span className="text-sm">{pub}</span>
                </label>
              ))}
            </div>
            {errors.publications && (
              <p className="mt-1 text-xs text-en">{errors.publications.message}</p>
            )}
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between">
              <label className={labelClass} htmlFor="executiveSummary">
                Executive Summary <span className="text-gold">*</span>
              </label>
              <span
                className={`text-xs ${summaryWords > 100 ? "text-en" : "text-muted-foreground"}`}
              >
                {summaryWords}/100 words
              </span>
            </div>
            <textarea
              id="executiveSummary"
              {...register("executiveSummary")}
              rows={4}
              placeholder="Briefly summarize why this nominee is being recommended (max 100 words)."
              className={fieldClass}
            />
            {errors.executiveSummary && (
              <p className="mt-1 text-xs text-en">{errors.executiveSummary.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass} htmlFor="achievement">
              Detailed Description of Achievement <span className="text-gold">*</span>
            </label>
            <textarea
              id="achievement"
              {...register("achievement")}
              rows={5}
              className={fieldClass}
            />
            {errors.achievement && (
              <p className="mt-1 text-xs text-en">{errors.achievement.message}</p>
            )}
          </div>
          <div>
            <label className={labelClass} htmlFor="impact">
              Measurable Impact and Outcomes
            </label>
            <textarea id="impact" {...register("impact")} rows={4} className={fieldClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="futureGoals">
              Future Goals & Vision
            </label>
            <textarea
              id="futureGoals"
              {...register("futureGoals")}
              rows={4}
              className={fieldClass}
            />
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <FileDropzone
            label="High-Resolution Profile Photo / Company Logo"
            required
            accept="image/jpeg,image/png,image/webp"
            hint="JPG, PNG supported"
            value={profilePhoto}
            onChange={setProfilePhoto}
          />
          <FileDropzone
            label="Supporting Documents"
            accept=".pdf,.doc,.docx,.ppt,.pptx,application/pdf"
            hint="PDF, DOCX, PPTX supported"
            value={supportingDocs}
            onChange={setSupportingDocs}
          />
          <FileDropzone
            label="Introduction or Showcase Video (Max 3 minutes)"
            accept="video/mp4,video/quicktime"
            hint="MP4, MOV supported"
            value={videoFile}
            onChange={setVideoFile}
          />
          <div>
            <label className={labelClass} htmlFor="altVideoLink">
              Alternative Video Link
            </label>
            <input
              id="altVideoLink"
              type="url"
              {...register("altVideoLink")}
              placeholder="https://youtube.com/... or Google Drive link"
              className={fieldClass}
            />
            {errors.altVideoLink && (
              <p className="mt-1 text-xs text-en">{errors.altVideoLink.message}</p>
            )}
          </div>
        </div>
      )}

      {step === 5 && (
        <div>
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-border bg-card p-6">
            <input type="checkbox" {...register("declaration")} className="mt-1 accent-gold" />
            <span className="text-sm leading-relaxed text-muted-foreground">
              I confirm that the information provided is accurate and authentic to the best of my
              knowledge. I grant FG MEDIA GROUP the rights to utilize the submitted details and
              media for publication in the Special Editions and for the HIT Awards consideration
              process. <span className="text-gold">*</span>
            </span>
          </label>
          {errors.declaration && (
            <p className="mt-2 text-xs text-en">{errors.declaration.message}</p>
          )}
        </div>
      )}

      <div className="mt-10 flex flex-wrap gap-4">
        {step > 0 && (
          <button
            type="button"
            onClick={prevStep}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-6 py-3.5 text-sm font-medium transition-colors hover:bg-accent"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        )}
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={nextStep}
            className="inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Next <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-gold px-7 py-3.5 text-sm font-semibold text-primary-foreground hover:opacity-90 disabled:opacity-60"
          >
            <Send className="h-4 w-4" /> {submitting ? "Submitting..." : "Submit Nomination"}
          </button>
        )}
      </div>
    </form>
  );
}
