import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

export interface ServiceFaqItem {
  q: string;
  a: React.ReactNode;
}

interface ServiceFaqProps {
  title: string;
  items: ServiceFaqItem[];
  ordered?: boolean;
  /** Collapsible questions; every answer stays in the markup while closed. */
  accordion?: boolean;
}

/** Questions that open on click. Closed answers are hidden, not removed, so they are in the served HTML. */
function FaqAccordion({ items }: { items: ServiceFaqItem[] }) {
  const baseId = useId();
  const [open, setOpen] = useState<number[]>([]);
  const toggle = (index: number) =>
    setOpen((current) => (current.includes(index) ? current.filter((item) => item !== index) : [...current, index]));

  return (
    <div>
      {items.map((item, index) => {
        const isOpen = open.includes(index);
        const triggerId = `${baseId}-q-${index}`;
        const panelId = `${baseId}-a-${index}`;
        return (
          <div key={item.q} className="border-b last:border-b-0">
            <h3 className="flex">
              <button
                type="button"
                id={triggerId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(index)}
                className="flex flex-1 items-center justify-between gap-4 rounded-sm py-4 text-left text-base font-semibold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                {item.q}
                <ChevronDown aria-hidden="true" className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={triggerId} hidden={!isOpen} className="pb-4">
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function ServiceFaq({ title, items, ordered = false, accordion = false }: ServiceFaqProps) {
  const List = ordered ? "ol" : "ul";
  const listClassName = ordered ? "list-decimal pl-6 space-y-3" : "space-y-2";

  return (
    <Card className="mt-8 border-accent">
      <CardHeader>
        <h2 className="text-2xl font-semibold leading-none tracking-tight">{title}</h2>
      </CardHeader>
      <CardContent className="text-base leading-relaxed">
        {accordion ? (
          <FaqAccordion items={items} />
        ) : (
          <List className={listClassName}>
            {items.map((item) => (
              <li key={item.q}>
                <h3 className="text-base font-semibold inline">{item.q}</h3>
                {ordered ? (
                  <div className="mt-1">{item.a}</div>
                ) : (
                  <span className="text-foreground"> {item.a}</span>
                )}
              </li>
            ))}
          </List>
        )}
      </CardContent>
    </Card>
  );
}
