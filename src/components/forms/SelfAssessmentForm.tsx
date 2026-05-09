"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  User,
  FileText,
  PoundSterling,
  Send,
  AlertCircle,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const INCOME_SOURCES = [
  { id: "employment", label: "Employment (PAYE)", description: "You work for an employer" },
  { id: "selfEmployment", label: "Self-Employment", description: "You run your own business" },
  { id: "rental", label: "Rental Income", description: "Buy-to-let or other property income" },
  { id: "pension", label: "Pension", description: "Private, workplace, or state pension" },
  { id: "savings", label: "Savings & Investments", description: "Interest, ISA income over threshold" },
  { id: "dividends", label: "Dividends", description: "Shares or company dividends" },
  { id: "foreignIncome", label: "Foreign Income", description: "Income earned outside the UK" },
  { id: "capitalGains", label: "Capital Gains", description: "Sale of property, shares, or assets" },
  { id: "other", label: "Other Income", description: "Any other untaxed income" },
] as const;

const TAX_YEARS = [
  { value: "2025-26", label: "2025/26 (6 Apr 2025 – 5 Apr 2026)" },
  { value: "2024-25", label: "2024/25 (6 Apr 2024 – 5 Apr 2025)" },
  { value: "2023-24", label: "2023/24 (6 Apr 2023 – 5 Apr 2024)" },
  { value: "2022-23", label: "2022/23 (6 Apr 2022 – 5 Apr 2023)" },
];

const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(10, "Please enter a valid phone number"),
  taxYear: z.string().min(1, "Please select a tax year"),
  utr: z.string().optional(),
  incomeSources: z
    .array(z.string())
    .min(1, "Please select at least one income source"),
  numberOfProperties: z.string().optional(),
  businessName: z.string().optional(),
  annualTurnover: z.string().optional(),
  claimingRelief: z.boolean().optional(),
  hadHmrcLetters: z.boolean().optional(),
  previousAccountant: z.boolean().optional(),
  previousAccountantName: z.string().optional(),
  additionalNotes: z.string().optional(),
  privacyConsent: z.literal(true, {
    message: "You must agree to the privacy policy",
  }),
});

type FormData = z.infer<typeof schema>;

const STEPS = [
  { id: 1, title: "Personal Details", icon: User },
  { id: 2, title: "Tax Year & Income", icon: FileText },
  { id: 3, title: "Additional Info", icon: PoundSterling },
  { id: 4, title: "Review & Submit", icon: Send },
];

export function SelfAssessmentForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      incomeSources: [],
      claimingRelief: false,
      hadHmrcLetters: false,
      previousAccountant: false,
      privacyConsent: undefined,
    },
  });

  const watchedIncomeSources = watch("incomeSources") ?? [];
  const watchedValues = watch();

  const validateStep = async (currentStep: number) => {
    const stepFields: Record<number, (keyof FormData)[]> = {
      1: ["firstName", "lastName", "email", "phone"],
      2: ["taxYear", "incomeSources"],
      3: [],
    };
    const fields = stepFields[currentStep];
    if (!fields) return true;
    return await trigger(fields);
  };

  const nextStep = async () => {
    const valid = await validateStep(step);
    if (valid) setStep((s) => Math.min(s + 1, 4));
  };

  const prevStep = () => setStep((s) => Math.max(s - 1, 1));

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    setError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please call us or try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-16 px-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle className="w-8 h-8 text-green-600" aria-hidden="true" />
        </div>
        <h2 className="text-2xl font-black text-[#2d1b6b] mb-3">
          Self Assessment Request Received
        </h2>
        <p className="text-gray-500 max-w-md mx-auto mb-6">
          Thank you, {watchedValues.firstName}! We&apos;ve received your details and will contact you
          within 1 business day to discuss your {watchedValues.taxYear} Self Assessment return.
        </p>
        <div className="bg-blue-50 rounded-2xl p-5 max-w-sm mx-auto">
          <p className="text-sm text-gray-600 font-medium mb-2">What happens next?</p>
          <ol className="text-sm text-gray-500 space-y-1 list-decimal list-inside text-left">
            <li>We&apos;ll call or email you within 1 working day</li>
            <li>We&apos;ll send a secure document upload link</li>
            <li>We&apos;ll prepare and review your return</li>
            <li>We&apos;ll file with HMRC once approved</li>
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Progress stepper */}
      <nav aria-label="Form progress" className="mb-8">
        <ol className="flex items-center" role="list">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            const isActive = s.id === step;
            const isDone = s.id < step;
            return (
              <React.Fragment key={s.id}>
                <li className="flex flex-col items-center gap-1 flex-1" aria-current={isActive ? "step" : undefined}>
                  <div
                    className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200 border-2",
                      isDone
                        ? "bg-[#2d1b6b] border-[#2d1b6b] text-white"
                        : isActive
                        ? "border-[#2d1b6b] bg-white text-[#2d1b6b]"
                        : "border-gray-200 bg-gray-50 text-gray-400"
                    )}
                    aria-hidden="true"
                  >
                    {isDone ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : (
                      <Icon className="w-4 h-4" />
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-xs font-medium hidden sm:block text-center",
                      isActive ? "text-[#2d1b6b]" : isDone ? "text-gray-600" : "text-gray-400"
                    )}
                  >
                    {s.title}
                  </span>
                </li>
                {i < STEPS.length - 1 && (
                  <div
                    className={cn(
                      "h-0.5 flex-1 mx-2 mb-5 rounded-full transition-colors",
                      isDone ? "bg-[#2d1b6b]" : "bg-gray-200"
                    )}
                    aria-hidden="true"
                  />
                )}
              </React.Fragment>
            );
          })}
        </ol>
      </nav>

      <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Self Assessment submission form">
        {/* Step 1: Personal details */}
        {step === 1 && (
          <fieldset>
            <legend className="text-xl font-bold text-[#2d1b6b] mb-6">
              Your Personal Details
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField label="First Name" error={errors.firstName?.message} required>
                <input
                  {...register("firstName")}
                  type="text"
                  autoComplete="given-name"
                  className={inputClass(!!errors.firstName)}
                  placeholder="John"
                  aria-required="true"
                />
              </FormField>
              <FormField label="Last Name" error={errors.lastName?.message} required>
                <input
                  {...register("lastName")}
                  type="text"
                  autoComplete="family-name"
                  className={inputClass(!!errors.lastName)}
                  placeholder="Smith"
                  aria-required="true"
                />
              </FormField>
              <FormField label="Email Address" error={errors.email?.message} required>
                <input
                  {...register("email")}
                  type="email"
                  autoComplete="email"
                  className={inputClass(!!errors.email)}
                  placeholder="john@example.com"
                  aria-required="true"
                />
              </FormField>
              <FormField label="Phone Number" error={errors.phone?.message} required>
                <input
                  {...register("phone")}
                  type="tel"
                  autoComplete="tel"
                  className={inputClass(!!errors.phone)}
                  placeholder="07700 900000"
                  aria-required="true"
                />
              </FormField>
              <FormField
                label="Unique Taxpayer Reference (UTR)"
                error={errors.utr?.message}
                hint="Optional — 10 digits, found on HMRC correspondence"
                className="sm:col-span-2"
              >
                <input
                  {...register("utr")}
                  type="text"
                  className={inputClass(!!errors.utr)}
                  placeholder="1234567890"
                  inputMode="numeric"
                  maxLength={10}
                />
              </FormField>
            </div>
          </fieldset>
        )}

        {/* Step 2: Tax year & income */}
        {step === 2 && (
          <fieldset>
            <legend className="text-xl font-bold text-[#2d1b6b] mb-6">
              Tax Year & Income Sources
            </legend>
            <FormField label="Tax Year" error={errors.taxYear?.message} required className="mb-6">
              <select
                {...register("taxYear")}
                className={inputClass(!!errors.taxYear)}
                aria-required="true"
              >
                <option value="">Select tax year…</option>
                {TAX_YEARS.map((y) => (
                  <option key={y.value} value={y.value}>
                    {y.label}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              label="Income Sources"
              error={errors.incomeSources?.message}
              hint="Select all that apply to you for this tax year"
              required
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                {INCOME_SOURCES.map((source) => {
                  const checked = watchedIncomeSources.includes(source.id);
                  return (
                    <label
                      key={source.id}
                      className={cn(
                        "flex items-start gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all",
                        checked
                          ? "border-[#2d1b6b] bg-blue-50"
                          : "border-gray-200 hover:border-[#2d1b6b]/40"
                      )}
                    >
                      <input
                        type="checkbox"
                        value={source.id}
                        {...register("incomeSources")}
                        className="mt-0.5 w-4 h-4 accent-[#2d1b6b]"
                        aria-describedby={`income-${source.id}-desc`}
                      />
                      <div>
                        <span className="block font-semibold text-sm text-gray-800">
                          {source.label}
                        </span>
                        <span
                          id={`income-${source.id}-desc`}
                          className="block text-xs text-gray-400 mt-0.5"
                        >
                          {source.description}
                        </span>
                      </div>
                    </label>
                  );
                })}
              </div>
            </FormField>

            {watchedIncomeSources.includes("rental") && (
              <FormField label="Number of Rental Properties" className="mt-5">
                <select {...register("numberOfProperties")} className={inputClass(false)}>
                  <option value="">Select…</option>
                  {["1", "2", "3", "4", "5", "6–10", "10+"].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </FormField>
            )}

            {watchedIncomeSources.includes("selfEmployment") && (
              <div className="grid sm:grid-cols-2 gap-5 mt-5">
                <FormField label="Business / Trade Name">
                  <input
                    {...register("businessName")}
                    type="text"
                    className={inputClass(false)}
                    placeholder="e.g. Smith Consulting"
                  />
                </FormField>
                <FormField label="Approximate Annual Turnover">
                  <select {...register("annualTurnover")} className={inputClass(false)}>
                    <option value="">Select range…</option>
                    {[
                      "Under £10,000",
                      "£10,000–£20,000",
                      "£20,000–£50,000",
                      "£50,000–£85,000",
                      "£85,000–£150,000",
                      "Over £150,000",
                    ].map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </FormField>
              </div>
            )}
          </fieldset>
        )}

        {/* Step 3: Additional info */}
        {step === 3 && (
          <fieldset>
            <legend className="text-xl font-bold text-[#2d1b6b] mb-6">
              Additional Information
            </legend>
            <div className="space-y-4">
              {[
                {
                  id: "claimingRelief",
                  label: "Are you claiming any tax reliefs or allowances?",
                  hint: "e.g. Gift Aid, pension contributions, EIS/SEIS investment relief",
                },
                {
                  id: "hadHmrcLetters",
                  label: "Have you received any letters or notices from HMRC?",
                  hint: "Including late filing notices, enquiry notices, or penalty notices",
                },
                {
                  id: "previousAccountant",
                  label: "Did you use an accountant last year?",
                  hint: "We can request your previous records directly",
                },
              ].map(({ id, label, hint }) => (
                <label
                  key={id}
                  className="flex items-start gap-4 p-4 rounded-xl border border-gray-200 cursor-pointer hover:border-[#2d1b6b]/30 transition-colors"
                >
                  <input
                    type="checkbox"
                    {...register(id as keyof FormData)}
                    className="mt-1 w-4 h-4 accent-[#2d1b6b]"
                    aria-describedby={`${id}-hint`}
                  />
                  <div>
                    <span className="block font-semibold text-sm text-gray-800">{label}</span>
                    <span id={`${id}-hint`} className="block text-xs text-gray-400 mt-0.5">
                      {hint}
                    </span>
                  </div>
                </label>
              ))}

              {watch("previousAccountant") && (
                <FormField label="Previous Accountant's Name (optional)">
                  <input
                    {...register("previousAccountantName")}
                    type="text"
                    className={inputClass(false)}
                    placeholder="Previous firm name"
                  />
                </FormField>
              )}

              <FormField
                label="Additional Notes"
                hint="Anything else we should know about your tax situation"
              >
                <textarea
                  {...register("additionalNotes")}
                  rows={4}
                  className={cn(inputClass(false), "resize-none")}
                  placeholder="e.g. I also have a P11D from my employer, or I made a pension contribution of £5,000…"
                />
              </FormField>
            </div>
          </fieldset>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <div>
            <h2 className="text-xl font-bold text-[#2d1b6b] mb-6">Review Your Submission</h2>
            <div className="bg-gray-50 rounded-2xl p-5 space-y-4 mb-6">
              <ReviewRow label="Name" value={`${watchedValues.firstName} ${watchedValues.lastName}`} />
              <ReviewRow label="Email" value={watchedValues.email} />
              <ReviewRow label="Phone" value={watchedValues.phone} />
              {watchedValues.utr && <ReviewRow label="UTR" value={watchedValues.utr} />}
              <ReviewRow label="Tax Year" value={watchedValues.taxYear} />
              <ReviewRow
                label="Income Sources"
                value={
                  (watchedValues.incomeSources ?? [])
                    .map((id) => INCOME_SOURCES.find((s) => s.id === id)?.label)
                    .filter(Boolean)
                    .join(", ") || "—"
                }
              />
              {watchedValues.businessName && (
                <ReviewRow label="Business Name" value={watchedValues.businessName} />
              )}
              {watchedValues.numberOfProperties && (
                <ReviewRow label="Properties" value={watchedValues.numberOfProperties} />
              )}
            </div>

            {/* Privacy consent */}
            <label className="flex items-start gap-3 p-4 rounded-xl border-2 border-gray-200 cursor-pointer hover:border-[#2d1b6b]/30 transition-colors mb-2">
              <input
                type="checkbox"
                {...register("privacyConsent")}
                className="mt-1 w-4 h-4 accent-[#2d1b6b]"
                aria-required="true"
              />
              <span className="text-sm text-gray-600">
                I agree to the{" "}
                <a href="/privacy" className="text-[#2d1b6b] underline" target="_blank" rel="noopener">
                  Privacy Policy
                </a>{" "}
                and consent to Velly Professional Services contacting me about my self assessment
                return. My data will not be shared with third parties.
              </span>
            </label>
            {errors.privacyConsent && (
              <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" aria-hidden="true" />
                {errors.privacyConsent.message}
              </p>
            )}

            {error && (
              <div className="mt-4 p-4 bg-red-50 rounded-xl border border-red-200 flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 shrink-0" aria-hidden="true" />
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-100">
          {step > 1 ? (
            <button
              type="button"
              onClick={prevStep}
              className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-[#2d1b6b] transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              Back
            </button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <Button type="button" onClick={nextStep} size="lg" variant="primary">
              Continue
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          ) : (
            <Button type="submit" size="lg" variant="gold" loading={submitting}>
              Submit Self Assessment
              <Send className="w-4 h-4" aria-hidden="true" />
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

function FormField({
  label,
  error,
  hint,
  required,
  className,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const id = label.toLowerCase().replace(/\s+/g, "-");
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-semibold text-gray-700">
        {label}
        {required && (
          <span className="text-red-500 ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-gray-400">
          {hint}
        </p>
      )}
      {/* Children rendered without cloneElement to avoid generic type conflict */}
      <div
        id={`wrapper-${id}`}
        data-field-id={id}
        className="[&_input]:w-full [&_select]:w-full [&_textarea]:w-full"
      >
        {children}
      </div>
      {error && (
        <p role="alert" className="text-red-500 text-xs flex items-center gap-1">
          <AlertCircle className="w-3 h-3" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-sm text-gray-500 font-medium shrink-0">{label}:</span>
      <span className="text-sm text-gray-800 text-right">{value || "—"}</span>
    </div>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    "w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#2d1b6b]/30",
    hasError
      ? "border-red-400 bg-red-50 focus:border-red-400"
      : "border-gray-200 bg-white focus:border-[#2d1b6b]"
  );
}
