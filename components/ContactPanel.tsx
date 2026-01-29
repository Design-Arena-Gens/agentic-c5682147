"use client";

import { ChangeEvent, FormEvent, useMemo, useState } from "react";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Come say hi with a name."),
  email: z.string().email("Use a valid email so we can reply."),
  focus: z.string().min(8, "Share a bit more so we can help precisely.")
});

type ContactFormData = z.infer<typeof contactSchema>;

export function ContactPanel() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    focus: ""
  });
  const [errors, setErrors] = useState<Record<keyof ContactFormData, string | null>>({
    name: null,
    email: null,
    focus: null
  });

  const isDisabled = useMemo(() => status === "submitting", [status]);

  const updateField =
    (field: keyof ContactFormData) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [field]: event.target.value }));
      setErrors((prev) => ({ ...prev, [field]: null }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");

    const result = contactSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<keyof ContactFormData, string | null> = {
        name: null,
        email: null,
        focus: null
      };
      result.error.errors.forEach((issue) => {
        const field = issue.path[0] as keyof ContactFormData;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      setStatus("idle");
      return;
    }

    await new Promise((resolve) => setTimeout(resolve, 800));
    if (Math.random() > 0.1) {
      setStatus("success");
      setFormData({ name: "", email: "", focus: "" });
    } else {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900/70 via-slate-950 to-slate-950 p-10 shadow-soft"
    >
      <div className="grid gap-10 lg:grid-cols-[360px_1fr]">
        <div>
          <h2 className="text-3xl font-semibold text-white">Create momentum together</h2>
          <p className="mt-3 text-base text-slate-300">
            Share where you need lift. We&apos;ll reply with a short plan, a recommended facilitator,
            and a concrete next step within one business day.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-400">
            <p>✅ Tailored roadmap in under 24 hours</p>
            <p>✅ Complimentary first alignment session</p>
            <p>✅ Priority slot for critical launches</p>
          </div>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-slate-200">
              Your name
            </label>
            <input
              id="name"
              name="name"
              value={formData.name}
              onChange={updateField("name")}
              autoComplete="off"
              disabled={isDisabled}
              className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30 disabled:opacity-70"
            />
            {errors.name ? <p className="mt-1 text-xs text-rose-400">{errors.name}</p> : null}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-slate-200">
              Work email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={updateField("email")}
              autoComplete="off"
              disabled={isDisabled}
              className="mt-2 w-full rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30 disabled:opacity-70"
            />
            {errors.email ? <p className="mt-1 text-xs text-rose-400">{errors.email}</p> : null}
          </div>
          <div>
            <label htmlFor="focus" className="block text-sm font-semibold text-slate-200">
              Where do you need support?
            </label>
            <textarea
              id="focus"
              name="focus"
              value={formData.focus}
              onChange={updateField("focus")}
              rows={4}
              disabled={isDisabled}
              className="mt-2 w-full resize-none rounded-2xl border border-slate-800 bg-slate-900/80 px-4 py-3 text-sm text-white outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30 disabled:opacity-70"
            />
            {errors.focus ? <p className="mt-1 text-xs text-rose-400">{errors.focus}</p> : null}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={isDisabled}
              className="inline-flex w-full items-center justify-center rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {status === "submitting" ? "Sending..." : "Send request"}
            </button>
            {status === "success" ? (
              <p className="text-sm font-medium text-emerald-400">Sent! We&apos;ll reply shortly.</p>
            ) : null}
            {status === "error" ? (
              <p className="text-sm font-medium text-rose-400">
                Something hiccuped—try again or reach us at hello@momentum.studio.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
