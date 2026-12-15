"use client";

import { createContext, useCallback, useContext, useState } from "react";

import { DemoRequestForm } from "@/components/forms/demo-request-form";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { useT } from "@/i18n/client";

interface DemoModalContextValue {
  openDemoModal: (interests?: string[]) => void;
  closeDemoModal: () => void;
}

const DemoModalContext = createContext<DemoModalContextValue | null>(null);

export function useDemoModal() {
  const ctx = useContext(DemoModalContext);
  if (!ctx) {
    return {
      openDemoModal: () => {},
      closeDemoModal: () => {},
    };
  }
  return ctx;
}

export function DemoModalProvider({ children }: { children: React.ReactNode }) {
  const { t } = useT("common");
  const [open, setOpen] = useState(false);
  const [interests, setInterests] = useState<string[]>([]);

  const openDemoModal = useCallback((selected?: string[]) => {
    setInterests(selected ?? []);
    setOpen(true);
  }, []);

  const closeDemoModal = useCallback(() => {
    setOpen(false);
  }, []);

  return (
    <DemoModalContext.Provider value={{ openDemoModal, closeDemoModal }}>
      {children}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl p-5 sm:p-6">
          <div className="mb-3 space-y-1.5 border-b border-border pb-3 pr-6">
            <Badge variant="gold">
              <span className="normal-case">{t("demoModal.badge")}</span>
            </Badge>
            <DialogTitle className="text-xl font-bold text-foreground sm:text-2xl">
              {t("demoModal.title")}
            </DialogTitle>
            <DialogDescription>{t("demoModal.description")}</DialogDescription>
          </div>
          <DemoRequestForm compact initialInterests={interests} />
        </DialogContent>
      </Dialog>
    </DemoModalContext.Provider>
  );
}
