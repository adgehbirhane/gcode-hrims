"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import {
  AsteriskIcon,
  CheckCircle2Icon,
  Loader2Icon,
  SendIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { EASE_ORGANIC } from "@/components/shared/motion";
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
  "11 Request Desks",
  "CR-80 ID Cards",
] as const;

interface DemoRequestFormProps {
  initialInterests?: string[];
  compact?: boolean;
}

export function DemoRequestForm({
  initialInterests = [],
  compact = false,
}: DemoRequestFormProps) {
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [pickedModules, setPickedModules] =
    useState<string[]>(initialInterests);

  const defaultNotes =
    initialInterests.length > 0
      ? `Interested in: ${initialInterests.join(", ")}`
      : "";

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<DemoRequestInput>({
    resolver: zodResolver(demoRequestSchema),
    defaultValues: {
      sectorType: "civil-service",
      employeeScale: "500-2500",
      deploymentPreference: "on-premise",
      notes: defaultNotes,
    },
  });

  useEffect(() => {
    if (initialInterests.length > 0) {
      setPickedModules(initialInterests);
      setValue("notes", `Interested in: ${initialInterests.join(", ")}`);
    }
  }, [initialInterests, setValue]);

  function toggleQuickModule(label: string) {
    setPickedModules((prev) => {
      const next = prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label];
      setValue(
        "notes",
        next.length > 0 ? `Interested in: ${next.join(", ")}` : "",
      );
      return next;
    });
  }

  async function onSubmit(data: DemoRequestInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/demo-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        setServerError(
          "Unable to submit your request right now. Please try again.",
        );
        return;
      }

      const payload = (await res.json()) as { referenceId: string };
      setSubmittedRef(payload.referenceId);
      reset();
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
              <div className="mx-auto flex size-14 items-center justify-center bg-primary/10 text-primary">
                <CheckCircle2Icon className="size-7" />
              </div>
              <h2 className="text-2xl font-bold text-foreground">
                Demo Request Received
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
                <CardTitle>Get Your Free HRIMS Demo</CardTitle>
              </CardHeader>
            ) : null}
            <CardContent className={compact ? "p-0" : undefined}>
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4"
                noValidate
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="fullName"
                      className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      <AsteriskIcon
                        aria-hidden="true"
                        strokeWidth={2.5}
                        className="size-3.5 shrink-0 text-destructive"
                      />
                      Full Name
                    </label>
                    <Input
                      id="fullName"
                      autoComplete="name"
                      placeholder="Abebe Bikila"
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
                      <AsteriskIcon
                        aria-hidden="true"
                        strokeWidth={2.5}
                        className="size-3.5 shrink-0 text-destructive"
                      />
                      Work Email
                    </label>
                    <Input
                      id="workEmail"
                      type="email"
                      autoComplete="email"
                      placeholder="name@institution.gov.et"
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

                <div className="space-y-1.5">
                  <label
                    htmlFor="organizationName"
                    className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    <AsteriskIcon
                      aria-hidden="true"
                      strokeWidth={2.5}
                      className="size-3.5 shrink-0 text-destructive"
                    />
                    Institution / Organization Name
                  </label>
                  <Input
                    id="organizationName"
                    autoComplete="organization"
                    placeholder="Ministry / University / Regional Bureau"
                    aria-invalid={Boolean(errors.organizationName)}
                    {...register("organizationName")}
                  />
                  {errors.organizationName ? (
                    <p className="text-xs text-destructive">
                      {errors.organizationName.message}
                    </p>
                  ) : null}
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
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
                      <option value="2500-10000">2,500 – 10,000</option>
                      <option value="10000-plus">10,000+</option>
                    </SelectField>
                  </div>

                  <div className="space-y-1.5">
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
                      <option value="managed-saas">Managed SaaS</option>
                    </SelectField>
                  </div>
                </div>

                {!compact ? (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Quick-Select Focus Areas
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
                              "border px-2.5 py-1 text-xs font-medium transition-colors",
                              active
                                ? "border-primary/40 border-b-2 border-b-primary bg-primary/[0.08] font-semibold text-primary dark:border-primary/50 dark:border-b-secondary dark:bg-primary/20 dark:text-white"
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
                    Priority Modules or Notes
                  </label>
                  <Textarea
                    id="notes"
                    placeholder="Tell us about your organization's priorities, workforce size, or rollout timeline..."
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
                    className="border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs font-medium text-destructive"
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
                      Get My Free Demo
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
