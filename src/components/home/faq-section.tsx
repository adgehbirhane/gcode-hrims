import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react";
import Link from "next/link";

import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { FAQ_ITEMS } from "@/data/faq";

export function FaqSection() {
  return (
    <section id="faq" className="bg-surface-container py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal className="space-y-2 text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-[#030359] dark:text-[#fdba74]">
            Answers for Leadership &amp; IT
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Key deployment, localization, payroll, and governance details before
            rollout.
          </p>
        </Reveal>

        <Accordion type="single" collapsible className="mt-10">
          <StaggerGrid className="space-y-3">
            {FAQ_ITEMS.map((item) => (
              <StaggerItem key={item.id}>
                <AccordionItem value={item.id}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>
                    <p>{item.answer}</p>
                    {item.bullets ? (
                      <ul className="mt-3 space-y-2">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-center gap-2 text-foreground"
                          >
                            <CheckCircle2Icon className="size-4 shrink-0 text-[#d15f0c] dark:text-[#f27c22]" />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </AccordionContent>
                </AccordionItem>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </Accordion>

        <Reveal delay={0.08} className="mt-8 text-center">
          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#030359] hover:underline dark:text-[#fdba74]"
          >
            <span>
              Have a question specific to your institution&apos;s setup? Contact
              our team
            </span>
            <ArrowRightIcon className="size-4 text-[#f27c22]" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
