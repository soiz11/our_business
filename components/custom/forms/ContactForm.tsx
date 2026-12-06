"use client";

import { FormEvent, useState } from "react";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const projectTypes = ["Website", "Mobile app", "Online store", "Not sure yet"];

export interface ContactFormData {
  name: string;
  contact: string;
  projectType: string;
  description: string;
}

interface ContactFormProps {
  onSubmit?: (data: ContactFormData) => void;
}

const ContactForm = ({ onSubmit }: ContactFormProps) => {
  const [projectType, setProjectType] = useState("Website");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const data: ContactFormData = {
      name: String(formData.get("name") || ""),
      contact: String(formData.get("contact") || ""),
      projectType,
      description: String(formData.get("description") || ""),
    };

    try {
      setIsSubmitting(true);
      await onSubmit?.(data);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative z-10 w-full max-w-[460px] rounded-md border border-white/25 bg-white/10 p-7 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_25px_65px_rgba(0,0,0,0.35)] backdrop-blur-2xl sm:p-9">
      <div className="mb-5">
        <h2 className="text-[28px] font-bold tracking-tight text-white">
          Contact us
        </h2>
        <p className="text-sm text-white/70">
          Tell us a little about what you need.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          name="name"
          placeholder="Your name"
          required
          className="h-12 rounded-md border-white/25 bg-white/10 px-4 text-sm text-white shadow-none placeholder:text-white/60 focus-visible:border-extra focus-visible:ring-extra/20"
        />

        <Input
          name="contact"
          placeholder="Email or phone number"
          required
          className="h-12 rounded-md border-white/25 bg-white/10 px-4 text-sm text-white shadow-none placeholder:text-white/60 focus-visible:border-extra focus-visible:ring-extra/20"
        />

        {/* Project Type (when you enable it)
    className={`rounded-full border px-4 py-2.5 text-xs font-semibold transition-all sm:text-[13px] ${
      projectType === type
        ? "border-extra bg-extra text-[#19152D]"
        : "border-white/25 bg-white/10 text-white hover:border-extra hover:text-extra"
    }`} */}

        <Textarea
          name="description"
          placeholder="Describe your idea..."
          required
          className="min-h-40 resize-none rounded-md border-white/25 bg-white/10 px-4 py-3 text-sm text-white shadow-none placeholder:text-white/60 focus-visible:border-extra focus-visible:ring-extra/20"
        />

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-md bg-extra text-sm font-bold text-[#19152D] shadow-none transition-colors hover:bg-white"
        >
          {isSubmitting ? (
            "Sending..."
          ) : (
            <>
              Send my idea
              <ArrowRight className="ml-1 h-4 w-4" />
            </>
          )}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;
