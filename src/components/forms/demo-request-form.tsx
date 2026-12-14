"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2Icon, Loader2Icon, SendIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { EASE_ORGANIC } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, SelectField, Textarea } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  type DemoRequestInput,
  demoRequestSchema,
} from "@/lib/validations/demo-request";

const QUICK_MODULES = [
  "Employee & Org",
  "Recruitment Portal",
  "Biometric Attendance",
  "Payroll & Finance",
  "Self-Service & Approvals",
  "CR-80 ID Cards",
] as const;

const EMPTY_INTERESTS: string[] = [];

interface DemoRequestFormProps {
  initialInterests?: string[];
  compact?: boolean;
  mode?: "demo" | "quote";
}

export function DemoRequestForm({
  initialInterests = EMPTY_INTERESTS,
  compact = false,
  mode = "demo",
}: DemoRequestFormProps) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [pickedModules, setPickedModules] =
    useState<string[]>(initialInterests);

  const interestsKey = initialInterests.join("\0");
  const isQuoteMode = mode === "quote";

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoRequestInput>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues: {
      phone: "",
      sectorType: "civil-service",
      employeeScale: "500-2500",
      deploymentPreference: "on-premise",
      notes: "",
      companyWebsite: "",
    },
  });

  useEffect(() => {
    setPickedModules(interestsKey ? interestsKey.split("\0") : EMPTY_INTERESTS);
  }, [interestsKey]);

  function toggleQuickModule(label: string) {
    setPickedModules((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label],
    );
  }

  async function onSubmit(data: DemoRequestInput) {
    setServerError(null);
    try {
      const payloadBody: DemoRequestInput = {
        ...data,
        interestedModules: pickedModules.length > 0 ? pickedModules : undefined,
      };
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payloadBody),
      });

      if (!res.ok) {
        let message =
          "Unable to submit your request right now. Please review your details and try again.";
        try {
          const errPayload = (await res.json()) as {
            error?: string;
            issues?: Record<string, string[] | undefined>;
          };
          const firstIssue = errPayload.issues
            ? Object.values(errPayload.issues).flat().find(Boolean)
            : undefined;
          if (firstIssue) {
            message = firstIssue;
          } else if (errPayload.error) {
            message = errPayload.error;
          }
        } catch {
          // Keep fallback error message if response body is not JSON.
        }
        setServerError(message);
        return;
      }

      const payload = (await res.json()) as { referenceId: string };
      setSubmittedRef(payload.referenceId);
      reset();
      setPickedModules(initialInterests);
    } catch {
      setServerError(
        "Network error while submitting your request. Please check your connection and try again.",
      );
    }
  }

  return (
    <AnimatePresence mode="wait">
      {submittedRef ? (
        <motion.div
          key="submitted"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EASE_ORGANIC }}
        >
          <Card className="border-t-4 border-t-primary">
            <CardContent className="space-y-4 p-8 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <CheckCircle2Icon className="size-7" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                {isQuoteMode
                  ? "Quote Request Received"
                  : "Demo Request Received"}
              </h2>
              <p className="text-sm text-muted-foreground">
                Reference ID:{" "}
                <span className="font-mono font-semibold text-foreground">
                  {submittedRef}
                </span>
                . A gCODE Technologies solutions specialist will reach out
                within one business day.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setSubmittedRef(null)}
              >
                Submit Another Request
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      ) : (
        <motion.div
          key="form"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: EASE_ORGANIC }}
        >
          <Card className={compact ? "border-0 shadow-none" : undefined}>
            {!compact ? (
              <CardHeader>
                <CardTitle>
                  {isQuoteMode
                    ? "Request a Custom Quote"
                    : "Schedule Your HRMS Demo"}
                </CardTitle>
              </CardHeader>
            ) : null}
            <CardContent className={compact ? "p-0" : undefined}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className={compact ? "space-y-3" : "space-y-4"}
                noValidate
              >
                <div aria-hidden="true" className="hidden">
                  <label htmlFor="companyWebsite">Company Website</label>
                  <input
                    id="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("companyWebsite")}
                  />
                </div>
                {compact && pickedModules.length > 0 ? (
                  <div className="space-y-1.5 rounded-lg border border-border bg-surface-container-low p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Selected Scope
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {pickedModules.map((item) => (
                        <Badge key={item} variant="gold">
                          {item}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      <span>Full Name</span>
                      <span aria-hidden="true" className="text-destructive">
                        *
                      </span>
                    </label>
                    <Input
                      id="fullName"
                      required
                      aria-required="true"
                      autoComplete="name"
                      placeholder="e.g., Selamawit Tadesse"
                      aria-invalid={Boolean(errors.fullName)}
                      {...register("fullName")}
                    />
                    {errors.fullName ? (
                      <p className="text-xs text-destructive">
                        {errors.fullName.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="workEmail"
                      className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      <span>Work Email</span>
                      <span aria-hidden="true" className="text-destructive">
                        *
                      </span>
                    </label>
                    <Input
                      id="workEmail"
                      type="email"
                      inputMode="email"
                      required
                      aria-required="true"
                      autoComplete="email"
                      placeholder="you@institution.gov.et"
                      aria-invalid={Boolean(errors.workEmail)}
                      {...register("workEmail")}
                    />
                    {errors.workEmail ? (
                      <p className="text-xs text-destructive">
                        {errors.workEmail.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="organizationName"
                      className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      <span>Institution / Organization</span>
                      <span aria-hidden="true" className="text-destructive">
                        *
                      </span>
                    </label>
                    <Input
                      id="organizationName"
                      required
                      aria-required="true"
                      autoComplete="organization"
                      placeholder="e.g., Ministry of Finance"
                      aria-invalid={Boolean(errors.organizationName)}
                      {...register("organizationName")}
                    />
                    {errors.organizationName ? (
                      <p className="text-xs text-destructive">
                        {errors.organizationName.message}
                      </p>
                    ) : null}
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="phone"
                      className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Phone Number (Optional)
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="+251 911 234 567"
                      aria-invalid={Boolean(errors.phone)}
                      {...register("phone")}
                    />
                    {errors.phone ? (
                      <p className="text-xs text-destructive">
                        {errors.phone.message}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div
                  className={cn(
                    "grid gap-3",
                    compact ? "sm:grid-cols-2" : "sm:grid-cols-3",
                  )}
                >
                  <div className="space-y-1.5">
                    <label
                      htmlFor="sectorType"
                      className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Sector Type
                    </label>
                    <SelectField id="sectorType" {...register("sectorType")}>
                      <option value="civil-service">
                        Civil Service / Ministry
                      </option>
                      <option value="university">Public University</option>
                      <option value="regional-bureau">
                        Regional / Zone Bureau
                      </option>
                      <option value="public-enterprise">
                        Public Enterprise
                      </option>
                      <option value="other">Other Organization</option>
                    </SelectField>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="employeeScale"
                      className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Employee Scale
                    </label>
                    <SelectField
                      id="employeeScale"
                      {...register("employeeScale")}
                    >
                      <option value="under-500">Under 500</option>
                      <option value="500-2500">500 – 2,500</option>
                      <option value="2500-5000">2,500 – 5,000</option>
                      <option value="5000-plus">5,000+ Multi-Tier</option>
                    </SelectField>
                  </div>

                  <div
                    className={cn("space-y-1.5", compact && "sm:col-span-2")}
                  >
                    <label
                      htmlFor="deploymentPreference"
                      className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      Deployment
                    </label>
                    <SelectField
                      id="deploymentPreference"
                      {...register("deploymentPreference")}
                    >
                      <option value="on-premise">On-Premise Server</option>
                      <option value="private-cloud">Private Cloud</option>
                      <option value="managed-saas">Managed Cloud</option>
                    </SelectField>
                  </div>
                </div>

                {!compact ? (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Focus Areas (Optional)
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_MODULES.map((mod) => {
                        const active = pickedModules.includes(mod);
                        return (
                          <motion.button
                            key={mod}
                            type="button"
                            whileTap={{ scale: 0.98 }}
                            aria-pressed={active}
                            onClick={() => toggleQuickModule(mod)}
                            className={cn(
                              "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                              active
                                ? "border-[#030359] border-b-2 border-b-[#f27c22] bg-[#030359]/[0.08] font-semibold text-[#030359] dark:border-[#f27c22] dark:bg-[#f27c22]/20 dark:text-white"
                                : "border-border bg-surface-container-low text-muted-foreground hover:border-primary/40 hover:text-foreground",
                            )}
                          >
                            {active ? "✓ " : "+ "}
                            {mod}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                <div className="space-y-1.5">
                  <label
                    htmlFor="notes"
                    className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    Additional Notes (Optional)
                  </label>
                  <Textarea
                    id="notes"
                    placeholder="Share your organization's priorities, branch count, or preferred rollout timeline..."
                    aria-invalid={Boolean(errors.notes)}
                    {...register("notes")}
                  />
                  {errors.notes ? (
                    <p className="text-xs text-destructive">
                      {errors.notes.message}
                    </p>
                  ) : null}
                </div>

                {serverError ? (
                  <p
                    role="alert"
                    className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
                  >
                    {serverError}
                  </p>
                ) : null}

                <Button
                  type="submit"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2Icon className="size-4 animate-spin" />
                      Submitting Request...
                    </>
                  ) : (
                    <>
                      <SendIcon className="size-4" />
                      {isQuoteMode ? "Request Custom Quote" : "Request a Demo"}
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
