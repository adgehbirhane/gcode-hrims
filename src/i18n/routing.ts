import { getInternalPath, getLocalizedPath } from "next-i18next";

import {
  type AppLocale,
  FALLBACK_LNG,
  i18nConfig,
  resolveLocale,
} from "./config";

const EXTERNAL_PROTOCOL_RE = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;

/**
 * Splits a relative href into pathname and trailing `?query#hash` suffix.
 */
function splitHref(href: string): { pathname: string; suffix: string } {
  const queryIdx = href.indexOf("?");
  const hashIdx = href.indexOf("#");
  let splitIdx = -1;
  if (queryIdx !== -1 && hashIdx !== -1) {
    splitIdx = Math.min(queryIdx, hashIdx);
  } else if (queryIdx !== -1) {
    splitIdx = queryIdx;
  } else if (hashIdx !== -1) {
    splitIdx = hashIdx;
  }
  if (splitIdx === -1) {
    return { pathname: href, suffix: "" };
  }
  return {
    pathname: href.slice(0, splitIdx) || "/",
    suffix: href.slice(splitIdx),
  };
}

/**
 * Converts an internal app path (or full href with query/hash) into the public
 * localized path for `lng`, preserving external links and hash-only anchors.
 */
export function localizeHref(href: string, lng: AppLocale): string {
  if (!href || EXTERNAL_PROTOCOL_RE.test(href) || href.startsWith("#")) {
    return href;
  }
  const { pathname, suffix } = splitHref(href);
  const { path: internalPath } = getInternalPath(pathname, i18nConfig);
  const localizedPath = getLocalizedPath(internalPath, lng, i18nConfig);
  return `${localizedPath}${suffix}`;
}

/**
 * Extracts the active locale and canonical internal path from a public URL pathname.
 */
export function stripLocaleFromPathname(pathname: string): {
  lng: AppLocale;
  internalPath: string;
} {
  const { lng, path } = getInternalPath(pathname || "/", i18nConfig);
  return {
    lng: resolveLocale(lng ?? FALLBACK_LNG),
    internalPath: path || "/",
  };
}

/**
 * Checks whether `currentPathname` matches a target internal `href` regardless
 * of which locale prefix is currently active.
 */
export function isActiveLocalizedPath(
  currentPathname: string,
  targetHref: string,
): boolean {
  const { internalPath } = stripLocaleFromPathname(currentPathname);
  const { pathname: targetPath } = splitHref(targetHref);
  if (targetPath === "/") {
    return internalPath === "/";
  }
  return (
    internalPath === targetPath || internalPath.startsWith(`${targetPath}/`)
  );
}
