// components/Steps.tsx
const STEPS = [
  {
    number: "01",
    title: "You contact us",
    description: "Share your idea in a message. No jargon, no pressure.",
  },
  {
    number: "02",
    title: "We design & build",
    description: "You see progress at every step and approve what you like.",
  },
  {
    number: "03",
    title: "You go live",
    description: "We launch your website or app and keep supporting you.",
  },
];

const StepsSection = () => {
  return (
    <section className="w-full py-10 px-40 shadow-2xl">
      <div className="grid gap-10 md:grid-cols-3 place-items-center md:gap-0">
        {STEPS.map((step, i) => (
          <div
            key={step.number}
            className={`md:px-10 md:border-[#ECE9FB] flex flex-col items-center`}
          >
            <span className="block text-8xl font-black leading-none tracking-tighter text-black">
              {step.number}
            </span>
            <h3 className="mt-4 text-2xl font-bold tracking-tight text-[#14122B]">
              {step.title}
            </h3>
            <p className="mt-2 max-w-xs text-base  text-[#6B6890] text-center">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StepsSection;
