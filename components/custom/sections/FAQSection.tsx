// components/Faq.tsx
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const FAQS = [
  {
    question: "Do I need technical knowledge?",
    answer:
      "Not at all. Just tell us your idea in plain words. We handle the design, code, hosting and launch, and we explain everything in simple language.",
  },
  {
    question: "How long does a project take?",
    answer:
      "A simple website or landing page usually takes 1 to 2 weeks. Larger websites, online stores and apps take longer. We give you a clear timeline before we start.",
  },
  {
    question: "Can you build both a website and a mobile app?",
    answer:
      "Yes. We build websites, web apps, online stores and mobile apps for iOS and Android. We can start with a website and add an app later.",
  },
  {
    question: "Will you help after my website or app is live?",
    answer:
      "Yes. We stay with you after launch with updates, security, backups and friendly support whenever you need help.",
  },
  {
    question: "Can I request changes after the design is ready?",
    answer:
      "Of course. You review the design at every step and tell us what to change. We refine it until you are happy before we start building.",
  },
  {
    question: "How do I get started?",
    answer:
      "Fill in the contact form with a short description of your idea. Our team replies within 24 hours to arrange a free consultation and plan the next steps.",
  },
];

const FAQSection = () => {
  return (
    <section className="w-full  px-6 py-20 sm:px-12 lg:px-40 lg:py-28">
      {/* Heading */}
      <div className="mx-auto mb-14 text-center">
        <h2 className="mt-6 text-4xl font-bold tracking-[-0.045em] text-[#141416] sm:text-5xl">
          Frequently asked <span className="text-extra">questions.</span>
        </h2>

        <p className="mx-auto mt-4 text-sm leading-7 text-[#71717A] sm:text-lg">
          Everything you need to know before getting started. Can't find what
          you're looking for? We're here to help.
        </p>
      </div>

      {/* Accordion */}
      <div className="mx-auto ">
        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="space-y-3"
        >
          {FAQS.map((faq, i) => (
            <AccordionItem
              key={faq.question}
              value={`item-${i}`}
              className="group overflow-hidden rounded-md border border-[#E7E7E9] bg-black/5 px-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-all duration-200 hover:border-[#C9C9CE] data-[state=open]:border-[#B7B7BE] data-[state=open]:shadow-[0_8px_25px_rgba(0,0,0,0.045)]"
            >
              <AccordionTrigger className="pt-4 pb-4 data-[state=open]:pb-0 text-left text-[15px] font-semibold tracking-tight text-[#242428] hover:no-underline [&>svg]:text-[#71717A] [&>svg]:transition-transform sm:text-base">
                <span className="flex items-center gap-4">
                  <span className="text-xs font-semibold tabular-nums text-[#A1A1AA]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {faq.question}
                </span>
              </AccordionTrigger>

              <AccordionContent className="h-fit text-sm leading-7 text-[#71717A] sm:text-[15px] pb-3">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      {/* Bottom Contact Link */}
      {/* <div className="mt-12 text-center">
        <p className="text-sm text-[#71717A]">
          Still have questions?{" "}
          <a
            href="/contact"
            className="font-semibold text-[#27272A] underline decoration-[#A1A1AA] underline-offset-4 transition-colors hover:text-[#71717A]"
          >
            Talk to our team
          </a>
        </p>
      </div> */}
    </section>
  );
};

export default FAQSection;
