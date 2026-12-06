import { Check, Circle } from "lucide-react";
import ContactForm from "../forms/ContactForm";
import { HeroMainLinePattern } from "../patterns/LinePatterns";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-100 justify-between overflow-hidden bg-[radial-gradient(ellipse_70%_80%_at_0%_0%,rgba(161,161,170,0.13),transparent_65%),radial-gradient(ellipse_60%_70%_at_100%_100%,rgba(99,102,117,0.12),transparent_65%),linear-gradient(135deg,#09090B_0%,#1C1C22_50%,#0A0A0D_100%)] px-7 py-10 text-white sm:px-12 lg:min-h-100 lg:px-40 lg:py-11 shadow">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,0.055),transparent_40%,rgba(255,255,255,0.025)_75%,transparent)]" />

      <HeroMainLinePattern />
      <div className="flex flex-col">
        {/* Logo */}
        <div className="relative z-10 flex items-center gap-1.5">
          <Circle className="h-4 w-4 fill-white stroke-white" />
          <span className="text-xl font-bold tracking-tight">Nexora</span>
        </div>

        {/* Main Content */}
        <div className="relative my-auto z-10">
          <h1 className="font-extrabold text-5xl ">
            Tell us your idea.
            <br />
            <span className="text-extra sm:text-6xl xl:text-[68px] leading-20">
              We'll handle it.
            </span>
          </h1>

          <p className="mt-5 text-white/85 text-lg ">
            A website for your business, without the headache.
            <br />
            Fill in the form and our team will get back to you within 24 hours.
          </p>

          {/* Benefits */}
          <ul className="mt-8 space-y-3.5">
            {[
              "Free consultation",
              "No tech skills needed",
              "Design, development & marketing",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-extra text-[#19152D]">
                  <Check className="h-3.5 w-3.5 stroke-[3]" />
                </span>
                <span className="text-sm font-semibold sm:text-base">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ContactForm />
    </section>
  );
};

export default HeroSection;
