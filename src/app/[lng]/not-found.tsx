import type { Metadata } from "next";

import { NotFoundView } from "@/components/shared/not-found-view";
import { getT } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT("common");
  return {
    title: t("notFound.metaTitle"),
  };
}

export default function NotFound() {
  return <NotFoundView />;
}
