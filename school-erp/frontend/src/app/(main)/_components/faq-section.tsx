import { Badge } from "~/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "~/components/ui/accordion"

const faqs = [
  {
    q: "Can I test the ERP now?",
    a: "Yes. The dashboard, module pages, and backend APIs are wired with seeded school records.",
  },
  {
    q: "Can I migrate data from my existing system?",
    a: "Yes. Start with the seeded demo records, then import students, staff, fee records, library data, and transport records.",
  },
  {
    q: "Is my data secure?",
    a: "The app is structured for a dedicated deployment, with production data isolated at hosting level.",
  },
  {
    q: "Can I manage campus setup?",
    a: "Yes. School profile, academic year, departments, and operational settings are available in the admin area.",
  },
  {
    q: "What can I test now?",
    a: "Dashboard modules, seeded API endpoints, auth screens, settings, notifications, reports, and common school operations are wired with dummy data.",
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="secondary" className="mb-4">FAQ</Badge>
          <h2 className="text-3xl font-bold tracking-normal sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mx-auto mt-16 max-w-3xl">
          <Accordion
            type="single"
            collapsible
            className="rounded-lg border border-border bg-card px-6 shadow-xs"
          >
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.q} value={`faq-${index}`}>
                <AccordionTrigger className="text-sm font-medium">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
