"use client";

import Link from "next/link";
import type * as React from "react";
import { useCurrentLocale } from "@/i18n/client";
import type { AppLocale } from "@/i18n/config";
import { localizeHref } from "@/i18n/routing";

export interface LocalizedLinkProps
  extends Omit<React.ComponentProps<typeof Link>, "href"> {
  href: string;
  locale?: AppLocale;
}

export function LocalizedLink({ href, locale, ...props }: LocalizedLinkProps) {
  const currentLocale = useCurrentLocale();
  const targetLocale = locale ?? currentLocale;
  return <Link href={localizeHref(href, targetLocale)} {...props} />;
}
