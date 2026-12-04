import { CheckCircle2Icon } from "lucide-react";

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
        <Reveal className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Frequently Asked Questions
          </h2>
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
                            <CheckCircle2Icon className="size-4 shrink-0 text-primary" />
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
