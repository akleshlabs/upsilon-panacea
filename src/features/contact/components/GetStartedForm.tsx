"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, Mail } from "lucide-react";
import { DataIcon } from "@/lib/utils/icons";
import { CONTACT_EMAIL } from "@/lib/data/contact";
import { useContactForm } from "../hooks/useContactForm";
import type { ContactEcosystemOption } from "../types/contact.types";

const ECOSYSTEM_OPTIONS: ContactEcosystemOption[] = [
  "Financial Solutions",
  "Agriculture & Lifestyle Solutions",
  "Telecom & Mobility Solutions",
  "API & Developer Solutions",
  "Professional Services Development",
];

/* Ecosystem icon keys mapped to the exact option strings from CONTENT.md */
const ECOSYSTEM_ICONS: Record<ContactEcosystemOption, string> = {
  "Financial Solutions": "Wallet",
  "Agriculture & Lifestyle Solutions": "Sprout",
  "Telecom & Mobility Solutions": "Car",
  "API & Developer Solutions": "Zap",
  "Professional Services Development": "Code2",
};

/*
  Cubic-bezier equivalent of GSAP power3.out.
  motion/react uses its own Easing type and does not accept GSAP
  easing strings, so the curve is expressed as a bezier tuple to keep
  the confirmation reveal visually consistent with the GSAP entrances.
*/
const POWER3_OUT_BEZIER = [0.215, 0.61, 0.355, 1] as const;

const INPUT_CLASS =
  "w-full border-b-2 border-black/70 bg-transparent px-1 text-black outline-none transition-colors duration-200 placeholder:text-black/35 focus:border-brand focus-visible:outline-none";

function getFieldError(
  field: string,
  errors: { field: string; message: string }[],
) {
  return errors.find((error) => error.field === field)?.message;
}

export function GetStartedForm() {
  const [snapshot, actions] = useContactForm();
  const { values, errors, state, mailtoUrl } = snapshot;
  const { setValue, toggleEcosystem, submit, reset } = actions;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
    } catch {
      /* Legacy fallback for non-secure contexts and low-tier browsers */
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT_EMAIL;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  /* SKILL.md pre-flight: custom success confirmation surface.
     The mail client holds the populated draft; the user presses send there. */
  if (state === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: POWER3_OUT_BEZIER }}
        className="mt-10 flex flex-col items-start gap-8"
      >
        <div
          className="grid size-16 place-items-center bg-brand"
          data-cursor-theme="invert"
        >
          <Check className="size-8 text-black" aria-hidden="true" />
        </div>

        <div>
          <p className="label-micro text-black/60">Draft Ready</p>
          <h3 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Your email draft is open.
          </h3>
          <p className="mt-4 max-w-md leading-relaxed text-black/65">
            We populated your project details into a structured email addressed
            to our engineering team. Press send inside your email app to
            complete the request.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <motion.button
            type="button"
            onClick={() => {
              window.location.href = mailtoUrl;
            }}
            className="inline-flex min-h-11 items-center gap-3 bg-brand px-6 font-semibold text-black transition-colors duration-200 hover:bg-brand-bright active:bg-brand-deep"
            whileTap={{ scale: 0.96 }}
            data-cursor-theme="invert"
          >
            <Mail className="size-5" aria-hidden="true" />
            Reopen Email App
          </motion.button>

          <motion.button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center gap-3 bg-black px-6 font-semibold text-white transition-colors duration-200 hover:bg-brand hover:text-black"
            whileTap={{ scale: 0.96 }}
          >
            Submit Another Request
            <ArrowRight className="size-5" aria-hidden="true" />
          </motion.button>
        </div>

        {/* Fallback for devices without a configured mail client */}
        <div className="w-full max-w-md bg-black p-6 text-white">
          <p className="label-micro text-white/50">
            If Your Email App Did Not Open
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="break-all font-display text-lg font-bold tracking-tight">
              {CONTACT_EMAIL}
            </p>
            <motion.button
              type="button"
              onClick={copyEmail}
              className="inline-flex min-h-11 items-center gap-2 bg-white/10 px-4 transition-colors duration-200 hover:bg-brand hover:text-black"
              whileTap={{ scale: 0.96 }}
            >
              {copied ? (
                <>
                  <Check
                    className="size-4 text-brand-bright"
                    aria-hidden="true"
                  />
                  <span className="label-micro">Copied</span>
                </>
              ) : (
                <span className="label-micro">Copy Address</span>
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }

  const fullNameError = getFieldError("fullName", errors);
  const emailError = getFieldError("email", errors);
  const ecosystemsError = getFieldError("ecosystems", errors);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className="mt-10 grid gap-9"
    >
      {/* Full Name */}
      <div className="grid gap-2">
        <label htmlFor="fullName" className="label-micro text-black/70">
          Full Name
        </label>
        <motion.input
          id="fullName"
          name="fullName"
          type="text"
          required
          autoComplete="name"
          placeholder="e.g., Niranjan Sapkota"
          value={values.fullName}
          onChange={(event) => setValue("fullName", event.target.value)}
          className={`${INPUT_CLASS} h-12`}
          whileFocus={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
        <AnimatePresence>
          {fullNameError ? (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="label-micro text-red-600"
            >
              {fullNameError}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Email Address */}
      <div className="grid gap-2">
        <label htmlFor="email" className="label-micro text-black/70">
          Email Address
        </label>
        <motion.input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="name@company.com"
          value={values.email}
          onChange={(event) => setValue("email", event.target.value)}
          className={`${INPUT_CLASS} h-12`}
          whileFocus={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
        <AnimatePresence>
          {emailError ? (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="label-micro text-red-600"
            >
              {emailError}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>

      {/* Company / Organization */}
      <div className="grid gap-2">
        <label htmlFor="company" className="label-micro text-black/70">
          Company / Organization
        </label>
        <motion.input
          id="company"
          name="company"
          type="text"
          autoComplete="organization"
          placeholder="Your Enterprise Name"
          value={values.company}
          onChange={(event) => setValue("company", event.target.value)}
          className={`${INPUT_CLASS} h-12`}
          whileFocus={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
      </div>

      {/* Phone Number */}
      <div className="grid gap-2">
        <label htmlFor="phone" className="label-micro text-black/70">
          Phone Number
        </label>
        <motion.input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+977-98XXXXXXXX"
          value={values.phone}
          onChange={(event) => setValue("phone", event.target.value)}
          className={`${INPUT_CLASS} h-12`}
          whileFocus={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
      </div>

      {/* Ecosystems of Interest */}
      <fieldset>
        <legend className="label-micro text-black/70">
          Ecosystems of Interest
        </legend>
        <div className="mt-3 grid gap-2">
          {ECOSYSTEM_OPTIONS.map((option) => {
            const isChecked = values.ecosystems.includes(option);
            return (
              <motion.label
                key={option}
                className="flex min-h-11 cursor-pointer items-center gap-4 text-sm text-black/85"
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <input
                  type="checkbox"
                  name="ecosystems"
                  value={option}
                  checked={isChecked}
                  onChange={() => toggleEcosystem(option)}
                  className="size-5 shrink-0 accent-brand"
                />
                <DataIcon
                  name={ECOSYSTEM_ICONS[option]}
                  className={`size-5 shrink-0 transition-colors duration-200 ${
                    isChecked ? "text-brand" : "text-black/40"
                  }`}
                />
                {option}
              </motion.label>
            );
          })}
        </div>
        <AnimatePresence>
          {ecosystemsError ? (
            <motion.p
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="label-micro mt-2 text-red-600"
            >
              {ecosystemsError}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </fieldset>

      {/* Additional Project Parameters */}
      <div className="grid gap-2">
        <label htmlFor="details" className="label-micro text-black/70">
          Additional Project Parameters
        </label>
        <motion.textarea
          id="details"
          name="details"
          rows={4}
          placeholder="Describe your custom engineering scale or infrastructure scope..."
          value={values.details}
          onChange={(event) => setValue("details", event.target.value)}
          className={`${INPUT_CLASS} min-h-[140px] resize-y py-3`}
          whileFocus={{ y: -2 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        />
      </div>

      {/* Submit: opens the device mail client with the populated draft */}
      <motion.button
        type="submit"
        className="inline-flex min-h-[52px] items-center justify-center gap-2 bg-brand px-8 text-base font-semibold text-black transition-colors duration-200 hover:bg-brand-bright active:bg-brand-deep"
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.96 }}
      >
        Get Started
        <ArrowRight className="size-5" aria-hidden="true" />
      </motion.button>
    </form>
  );
}
