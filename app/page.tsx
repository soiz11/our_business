import FAQSection from "@/components/custom/sections/FAQSection";
import HeroSection from "@/components/custom/sections/HeroSection";
import StepsSection from "@/components/custom/sections/StepsSection";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 dark:bg-black">
      <HeroSection />
      <StepsSection />
      <FAQSection />
    </div>
  );
}
