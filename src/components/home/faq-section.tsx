import { ArrowRightIcon, CheckCircle2Icon } from "lucide-react";
import Link from "next/link";

import { Eyebrow } from "@/components/shared/eyebrow";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/shared/motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

import { FAQ_ITEMS } from "@/data/faq";

export function FaqSection() {
  return (
    <section id="faq" className="bg-surface-container py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-28">
            <Eyebrow>Answers for Leadership &amp; IT</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#030359] sm:text-[2.6rem] sm:leading-[1.12] dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Key deployment, localization, payroll, and governance details
              before rollout.
            </p>
            <Button asChild variant="secondary" className="mt-8">
              <Link href="/contact">
                Ask our team
                <ArrowRightIcon className="size-4" />
              </Link>
            </Button>
          </Reveal>
        </div>

        <Accordion type="single" collapsible className="lg:col-span-8">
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
                            <CheckCircle2Icon className="size-4 shrink-0 text-[#f27c22]" />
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
      </div>
    </section>
  );
}
