"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2Icon, Loader2Icon, SendIcon, XIcon } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";

import { EASE_ORGANIC } from "@/components/shared/motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, SelectField, Textarea } from "@/components/ui/input";
import { useT } from "@/i18n/client";
import { cn } from "@/lib/utils";
import {
  createDemoRequestSchema,
  type DemoRequestInput,
} from "@/lib/validations/demo-request";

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
  const { t } = useT("pages");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [urlMode, setUrlMode] = useState<"demo" | "quote" | null>(null);
  const [pickedModules, setPickedModules] =
    useState<string[]>(initialInterests);

  const interestsKey = initialInterests.join("\0");
  const isQuoteMode = (urlMode ?? mode) === "quote";

  const quickModules = t("contact.form.quickModules", {
    returnObjects: true,
  }) as string[];

  const localizedSchema = useMemo(
    () =>
      createDemoRequestSchema({
        fullNameMin: t("contact.form.validation.fullNameMin"),
        workEmailInvalid: t("contact.form.validation.workEmailInvalid"),
        phoneMax: t("contact.form.validation.phoneMax"),
        phoneInvalid: t("contact.form.validation.phoneInvalid"),
        organizationMin: t("contact.form.validation.organizationMin"),
        notesMax: t("contact.form.validation.notesMax"),
      }),
    [t],
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoRequestInput>({
    resolver: zodResolver(localizedSchema),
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
    if (interestsKey) {
      setPickedModules(interestsKey.split("\0"));
      return;
    }

    if (typeof window === "undefined") {
      setPickedModules(EMPTY_INTERESTS);
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const focusParams = Array.from(
      new Set(
        params
          .getAll("focus")
          .map((item) => item.trim())
          .filter(Boolean),
      ),
    );
    const modeParam = params.get("mode");

    setPickedModules(focusParams.length > 0 ? focusParams : EMPTY_INTERESTS);
    if (modeParam === "quote" || modeParam === "demo") {
      setUrlMode(modeParam);
    }
  }, [interestsKey]);

  const hasCustomFocus = pickedModules.some(
    (item) => !quickModules.includes(item),
  );
  const showSelectedScope =
    pickedModules.length > 0 && (compact || hasCustomFocus);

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
        let message = t("contact.form.fallbackError");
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
      setServerError(t("contact.form.networkError"));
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
                  ? t("contact.form.receivedQuote")
                  : t("contact.form.receivedDemo")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t("contact.form.referenceLabel")}{" "}
                <span className="font-mono font-semibold text-foreground">
                  {submittedRef}
                </span>
                . {t("contact.form.receivedFollowUp")}
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => setSubmittedRef(null)}
              >
                {t("contact.form.submitAnother")}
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
                    ? t("contact.form.titleQuote")
                    : t("contact.form.titleDemo")}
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
                  <label htmlFor="companyWebsite">
                    {t("contact.form.honeypotLabel")}
                  </label>
                  <input
                    id="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register("companyWebsite")}
                  />
                </div>
                {showSelectedScope ? (
                  <div className="space-y-1.5 rounded-lg border border-border bg-surface-container-low p-3">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {t("contact.form.selectedScope")}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {pickedModules.map((item) => (
                        <Badge
                          key={item}
                          variant="gold"
                          className="gap-1.5 pr-1.5"
                        >
                          <span>{item}</span>
                          {!compact ? (
                            <button
                              type="button"
                              aria-label={`Remove ${item}`}
                              onClick={() => toggleQuickModule(item)}
                              className="inline-flex size-4 items-center justify-center rounded-full transition-colors hover:bg-brand-secondary/15 dark:hover:bg-white/15"
                            >
                              <XIcon className="size-3" />
                            </button>
                          ) : null}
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
                      <span>{t("contact.form.fullNameLabel")}</span>
                      <span aria-hidden="true" className="text-destructive">
                        *
                      </span>
                    </label>
                    <Input
                      id="fullName"
                      required
                      aria-required="true"
                      autoComplete="name"
                      placeholder={t("contact.form.fullNamePlaceholder")}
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
                      <span>{t("contact.form.workEmailLabel")}</span>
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
                      placeholder={t("contact.form.workEmailPlaceholder")}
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
                      <span>{t("contact.form.organizationLabel")}</span>
                      <span aria-hidden="true" className="text-destructive">
                        *
                      </span>
                    </label>
                    <Input
                      id="organizationName"
                      required
                      aria-required="true"
                      autoComplete="organization"
                      placeholder={t("contact.form.organizationPlaceholder")}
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
                      {t("contact.form.phoneLabel")}
                    </label>
                    <Input
                      id="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder={t("contact.form.phonePlaceholder")}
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
                      {t("contact.form.sectorLabel")}
                    </label>
                    <SelectField id="sectorType" {...register("sectorType")}>
                      <option value="civil-service">
                        {t("contact.form.sectorOptions.civil-service")}
                      </option>
                      <option value="university">
                        {t("contact.form.sectorOptions.university")}
                      </option>
                      <option value="regional-bureau">
                        {t("contact.form.sectorOptions.regional-bureau")}
                      </option>
                      <option value="public-enterprise">
                        {t("contact.form.sectorOptions.public-enterprise")}
                      </option>
                      <option value="other">
                        {t("contact.form.sectorOptions.other")}
                      </option>
                    </SelectField>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="employeeScale"
                      className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {t("contact.form.scaleLabel")}
                    </label>
                    <SelectField
                      id="employeeScale"
                      {...register("employeeScale")}
                    >
                      <option value="under-500">
                        {t("contact.form.scaleOptions.under-500")}
                      </option>
                      <option value="500-2500">
                        {t("contact.form.scaleOptions.500-2500")}
                      </option>
                      <option value="2500-5000">
                        {t("contact.form.scaleOptions.2500-5000")}
                      </option>
                      <option value="5000-plus">
                        {t("contact.form.scaleOptions.5000-plus")}
                      </option>
                    </SelectField>
                  </div>

                  <div
                    className={cn("space-y-1.5", compact && "sm:col-span-2")}
                  >
                    <label
                      htmlFor="deploymentPreference"
                      className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                    >
                      {t("contact.form.deploymentLabel")}
                    </label>
                    <SelectField
                      id="deploymentPreference"
                      {...register("deploymentPreference")}
                    >
                      <option value="on-premise">
                        {t("contact.form.deploymentOptions.on-premise")}
                      </option>
                      <option value="private-cloud">
                        {t("contact.form.deploymentOptions.private-cloud")}
                      </option>
                      <option value="managed-saas">
                        {t("contact.form.deploymentOptions.managed-saas")}
                      </option>
                    </SelectField>
                  </div>
                </div>

                {!compact ? (
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      {t("contact.form.focusAreasLabel")}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {(Array.isArray(quickModules) ? quickModules : []).map(
                        (mod) => {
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
                                  ? "border-brand-secondary border-b-2 border-b-brand-primary bg-brand-secondary/[0.08] font-semibold text-brand-secondary dark:border-brand-primary dark:bg-brand-primary/20 dark:text-white"
                                  : "border-border bg-surface-container-low text-muted-foreground hover:border-primary/40 hover:text-foreground",
                              )}
                            >
                              {active ? "✓ " : "+ "}
                              {mod}
                            </motion.button>
                          );
                        },
                      )}
                    </div>
                  </div>
                ) : null}

                <div className="space-y-1.5">
                  <label
                    htmlFor="notes"
                    className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                  >
                    {t("contact.form.notesLabel")}
                  </label>
                  <Textarea
                    id="notes"
                    placeholder={t("contact.form.notesPlaceholder")}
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
                      {t("contact.form.submitting")}
                    </>
                  ) : (
                    <>
                      <SendIcon className="size-4" />
                      {isQuoteMode
                        ? t("contact.form.submitQuote")
                        : t("contact.form.submitDemo")}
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
