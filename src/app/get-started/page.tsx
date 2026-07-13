"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Mail, Send } from "lucide-react";

import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { FadeInSection } from "@/components/motion/FadeInSection";
import { formServiceGroups } from "@/data/content";

// ─── Strict Type Definitions ───

interface FormData {
  fullName: string;
  email: string;
  company: string;
  phone: string;
  message: string;
  selectedServices: string[];
}

interface FormErrors {
  fullName?: string;
  email?: string;
}

const initialFormData: FormData = {
  fullName: "",
  email: "",
  company: "",
  phone: "",
  message: "",
  selectedServices: [],
};

// 🚨 UPDATE THIS to your actual company email address
const COMPANY_EMAIL = "contact@upsilonpanacea.com";

/**
 * The "Get Started" query page.
 * Handles form state, client-side validation, and redirects to the user's email client.
 */
export default function GetStartedPage() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // ─── Event Handlers ───

  const handleChange: React.ChangeEventHandler<
    HTMLInputElement | HTMLTextAreaElement
  > = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleServiceToggle = (serviceId: string, isChecked: boolean) => {
    setFormData((prev) => {
      if (isChecked) {
        return {
          ...prev,
          selectedServices: [...prev.selectedServices, serviceId],
        };
      } else {
        return {
          ...prev,
          selectedServices: prev.selectedServices.filter(
            (id) => id !== serviceId,
          ),
        };
      }
    });
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  /**
   * Constructs a mailto: link and redirects the user to their email client.
   */
  const handleSubmit: React.SubmitEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // 1. Map selected service IDs to their readable labels
    const allOptions = formServiceGroups.flatMap((group) => group.options);
    const selectedLabels = formData.selectedServices
      .map((id) => allOptions.find((opt) => opt.id === id)?.label)
      .filter(Boolean) // Remove undefined
      .join(", ");

    // 2. Construct the plain-text email body
    const emailBody = `
Hello Upsilon Panacea Team,

I would like to get started with your solutions. Here are my details:

Full Name: ${formData.fullName}
Email: ${formData.email}
Company: ${formData.company || "N/A"}
Phone: ${formData.phone || "N/A"}

Services of Interest:
${selectedLabels || "None specifically selected yet"}

Additional Message:
${formData.message || "N/A"}

Thank you!
    `.trim();

    // 3. Construct the subject line
    const emailSubject = `New Query from ${formData.fullName} - Upsilon Panacea`;

    // 4. Encode the URI components to ensure special characters don't break the URL
    const mailtoLink = `mailto:${COMPANY_EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;

    // 5. Redirect to the email client
    window.location.href = mailtoLink;

    // 6. Show success state (Assuming they will hit send in their mail app)
    setIsSubmitted(true);
  };

  // ─── Render ───

  return (
    <div className="relative min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      {/* Background Accents */}
      <div className="absolute top-20 left-1/4 w-125 h-125 bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-100 h-100 bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* ─── Top Navigation ─── */}
        <FadeInSection direction="down" distance={20}>
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-foreground/60 transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </FadeInSection>

        {/* ─── Success State ─── */}
        <AnimatePresence mode="wait">
          {isSubmitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="glass rounded-2xl p-12 text-center"
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 border border-primary/20">
                <Mail className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Your Email Client is Open!
              </h2>
              <p className="text-foreground/60 mb-8 max-w-md mx-auto">
                We&apos;ve pre-filled an email with your details. Please ensure
                you click <strong>&quot;Send&quot;</strong> in your email app so
                we can receive your query.
              </p>
              <Button variant="glass">
                <Link href="/">Return to Homepage</Link>
              </Button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              {/* ─── Header ─── */}
              <FadeInSection>
                <div className="mb-10 text-center">
                  
                  <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                    Let&apos;s build something{" "}
                    <span className="text-gradient">great.</span>
                  </h1>
                  <p className="mx-auto mt-4 max-w-xl text-foreground/60">
                    Tell us about your needs and we&apos;l get back to you with
                    the perfect solution.
                  </p>
                </div>
              </FadeInSection>

              {/* ─── Form ─── */}
              <form
                onSubmit={handleSubmit}
                className="glass rounded-2xl p-6 sm:p-8 space-y-8"
              >
                {/* Personal Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <FadeInSection delay={0.1}>
                    <div className="space-y-2">
                      <label
                        htmlFor="fullName"
                        className="text-sm font-medium text-foreground/80"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="fullName"
                        name="fullName"
                        placeholder="John Doe"
                        value={formData.fullName}
                        onChange={handleChange}
                        hasError={!!errors.fullName}
                      />
                      {errors.fullName && (
                        <p className="text-xs text-red-500">
                          {errors.fullName}
                        </p>
                      )}
                    </div>
                  </FadeInSection>

                  <FadeInSection delay={0.15}>
                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-foreground/80"
                      >
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        hasError={!!errors.email}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500">{errors.email}</p>
                      )}
                    </div>
                  </FadeInSection>

                  <FadeInSection delay={0.2}>
                    <div className="space-y-2">
                      <label
                        htmlFor="company"
                        className="text-sm font-medium text-foreground/80"
                      >
                        Company / Organization
                      </label>
                      <Input
                        id="company"
                        name="company"
                        placeholder="Acme Corp"
                        value={formData.company}
                        onChange={handleChange}
                      />
                    </div>
                  </FadeInSection>

                  <FadeInSection delay={0.25}>
                    <div className="space-y-2">
                      <label
                        htmlFor="phone"
                        className="text-sm font-medium text-foreground/80"
                      >
                        Phone Number
                      </label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+977 98XXXXXXXX"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>
                  </FadeInSection>
                </div>

                {/* Message */}
                <FadeInSection delay={0.3}>
                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="text-sm font-medium text-foreground/80"
                    >
                      Additional Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      placeholder="Tell us more about your specific needs, timeline, or any questions you have..."
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>
                </FadeInSection>

                {/* Services of Interest */}
                <FadeInSection delay={0.35}>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-1">
                        Services of Interest
                      </h3>
                      <p className="text-xs text-foreground/50">
                        Select all that apply.
                      </p>
                    </div>

                    <div className="space-y-6">
                      {formServiceGroups.map((group) => (
                        <div key={group.category} className="space-y-3">
                          <h4 className="text-xs font-bold uppercase tracking-widest text-primary/80">
                            {group.category}
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {group.options.map((option) => (
                              <Checkbox
                                key={option.id}
                                id={`service-${option.id}`}
                                label={option.label}
                                checked={formData.selectedServices.includes(
                                  option.id,
                                )}
                                onCheckedChange={(checked) =>
                                  handleServiceToggle(option.id, checked)
                                }
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </FadeInSection>

                {/* Submit Button */}
                <FadeInSection delay={0.4}>
                  <Button type="submit" size="lg" className="w-full">
                    Submit Query
                    <Send className="ml-2 h-4 w-4" />
                  </Button>
                </FadeInSection>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
