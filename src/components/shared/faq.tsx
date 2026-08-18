import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FaqItem {
  question: string;
  answer: string;
}

export function Faq({
  title = "Frequently asked questions",
  eyebrow,
  items,
  id,
}: {
  title?: string;
  eyebrow?: string;
  items: FaqItem[];
  id?: string;
}) {
  return (
    <section aria-label={title} className="mx-auto max-w-3xl px-4 py-24 sm:px-6" id={id}>
      {eyebrow && (
        <p className="mb-2 text-center text-xs font-medium tracking-wider text-primary uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-center font-serif text-3xl font-light text-foreground sm:text-4xl">
        {title}
      </h2>
      <Accordion className="mt-10 w-full">
        {items.map((item, i) => (
          <AccordionItem key={item.question} value={`item-${i}`}>
            <AccordionTrigger className="text-left font-medium">
              {item.question}
            </AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
