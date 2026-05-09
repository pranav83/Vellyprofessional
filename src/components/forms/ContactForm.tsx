"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle, AlertCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { SERVICES } from "@/constants/services";

const schema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().optional(),
  company: z.string().optional(),
  service: z.string().min(1, "Please select a service"),
  message: z.string().min(10, "Please provide a brief message (min 10 characters)"),
  preferredContact: z.enum(["email", "phone", "whatsapp"]),
  privacyConsent: z.literal(true, {
    message: "You must agree to the privacy policy",
  }),
});

type FormData = z.infer<typeof schema>;

function inputClass(hasError: boolean) {
  return cn(
    "w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#2d1b6b]/30",
    hasError
      ? "border-red-400 bg-red-50 focus:border-red-400"
      : "border-gray-200 bg-white focus:border-[#2d1b6b]"
  );
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { preferredContact: "email" },
  });

  const onSubmit = async (_data: FormData) => {
    setSubmitting(true);
    setError(null);
    try {
      await new Promise((r) => setTimeout(r, 1200));
      setSubmitted(true);
    } catch {
      setError("Something went wrong. Please call us or try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-7 h-7 text-green-600" aria-hidden="true" />
        </div>
        <h3 className="text-xl font-black text-[#2d1b6b] mb-2">Message Received!</h3>
        <p className="text-gray-500 text-sm max-w-sm mx-auto">
          Thank you for getting in touch. We&apos;ll respond within 1 business day. If urgent,
          please call us directly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Contact form">
      <div className="grid sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="firstName" className="text-sm font-semibold text-gray-700">
            First Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="firstName"
            {...register("firstName")}
            type="text"
            autoComplete="given-name"
            className={inputClass(!!errors.firstName)}
            aria-required="true"
          />
          {errors.firstName && (
            <p role="alert" className="text-red-500 text-xs flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.firstName.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="lastName" className="text-sm font-semibold text-gray-700">
            Last Name <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="lastName"
            {...register("lastName")}
            type="text"
            autoComplete="family-name"
            className={inputClass(!!errors.lastName)}
            aria-required="true"
          />
          {errors.lastName && (
            <p role="alert" className="text-red-500 text-xs flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.lastName.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="text-sm font-semibold text-gray-700">
            Email <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <input
            id="contact-email"
            {...register("email")}
            type="email"
            autoComplete="email"
            className={inputClass(!!errors.email)}
            aria-required="true"
          />
          {errors.email && (
            <p role="alert" className="text-red-500 text-xs flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.email.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-phone" className="text-sm font-semibold text-gray-700">
            Phone
          </label>
          <input
            id="contact-phone"
            {...register("phone")}
            type="tel"
            autoComplete="tel"
            className={inputClass(false)}
          />
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="service" className="text-sm font-semibold text-gray-700">
            Service Required <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <select
            id="service"
            {...register("service")}
            className={inputClass(!!errors.service)}
            aria-required="true"
          >
            <option value="">Select a service…</option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
            <option value="general">General Enquiry</option>
          </select>
          {errors.service && (
            <p role="alert" className="text-red-500 text-xs flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.service.message}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label htmlFor="message" className="text-sm font-semibold text-gray-700">
            Message <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            {...register("message")}
            rows={4}
            className={cn(inputClass(!!errors.message), "resize-none")}
            placeholder="Tell us briefly about your business and what you need help with…"
            aria-required="true"
          />
          {errors.message && (
            <p role="alert" className="text-red-500 text-xs flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.message.message}
            </p>
          )}
        </div>

        {/* Preferred contact */}
        <div className="sm:col-span-2">
          <p className="text-sm font-semibold text-gray-700 mb-2">Preferred Contact Method</p>
          <div className="flex gap-3 flex-wrap">
            {(["email", "phone", "whatsapp"] as const).map((method) => (
              <label
                key={method}
                className={cn(
                  "flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 cursor-pointer transition-all text-sm font-medium capitalize",
                  watch("preferredContact") === method
                    ? "border-[#2d1b6b] bg-blue-50 text-[#2d1b6b]"
                    : "border-gray-200 text-gray-500 hover:border-[#2d1b6b]/30"
                )}
              >
                <input
                  type="radio"
                  value={method}
                  {...register("preferredContact")}
                  className="sr-only"
                />
                {method === "whatsapp" ? "WhatsApp" : method.charAt(0).toUpperCase() + method.slice(1)}
              </label>
            ))}
          </div>
        </div>

        {/* Privacy */}
        <div className="sm:col-span-2">
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              {...register("privacyConsent")}
              className="mt-1 w-4 h-4 accent-[#2d1b6b]"
              aria-required="true"
            />
            <span className="text-sm text-gray-500">
              I agree to the{" "}
              <a href="/privacy" className="text-[#2d1b6b] underline" target="_blank" rel="noopener">
                Privacy Policy
              </a>{" "}
              and consent to being contacted about my enquiry.
            </span>
          </label>
          {errors.privacyConsent && (
            <p role="alert" className="text-red-500 text-xs mt-1 flex items-center gap-1">
              <AlertCircle className="w-3 h-3" /> {errors.privacyConsent.message}
            </p>
          )}
        </div>
      </div>

      {error && (
        <div className="mt-4 p-4 bg-red-50 rounded-xl border border-red-200 flex gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
          <p className="text-red-600 text-sm">{error}</p>
        </div>
      )}

      <div className="mt-6">
        <Button type="submit" size="lg" variant="primary" fullWidth loading={submitting}>
          Send Message
          <Send className="w-4 h-4" aria-hidden="true" />
        </Button>
      </div>
    </form>
  );
}
