"use client";

import { createContext, useCallback, useContext, useState } from "react";

import { DemoRequestForm } from "@/components/forms/demo-request-form";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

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
        <DialogContent className="max-w-2xl">
          <div className="mb-5 space-y-2 border-b border-border pb-4 pr-6">
            <Badge variant="gold">gCODE HRIMS · Guided Walkthrough</Badge>
            <DialogTitle className="text-2xl font-bold text-foreground">
              Get Your Free Institutional Demo
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
              See how gCODE Technologies HRIMS brings employee records,
              biometric attendance, approvals, and payroll together in one
              unified system.
            </p>
          </div>
          <DemoRequestForm compact initialInterests={interests} />
        </DialogContent>
      </Dialog>
    </DemoModalContext.Provider>
  );
}
