'use client';

import { useCallback, useState } from 'react';
import { CONTACT_EMAIL } from '@/lib/data/contact';
import type {
  ContactEcosystemOption,
  ContactFormActions,
  ContactFormSnapshot,
  ContactPayload,
  FieldError,
  FormState,
} from '../types/contact.types';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const INITIAL_VALUES: ContactPayload = {
  fullName: '',
  email: '',
  company: '',
  phone: '',
  ecosystems: [],
  details: '',
};

function validate(values: ContactPayload): FieldError[] {
  const errors: FieldError[] = [];

  if (!values.fullName.trim()) {
    errors.push({ field: 'fullName', message: 'Full name is required' });
  }

  if (!values.email.trim()) {
    errors.push({ field: 'email', message: 'Email address is required' });
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.push({ field: 'email', message: 'Enter a valid email address' });
  }

  if (values.ecosystems.length === 0) {
    errors.push({ field: 'ecosystems', message: 'Select at least one ecosystem' });
  }

  return errors;
}

/*
  Professional email composition. Every form field maps to a labeled block
  so the inbound message reads like a structured project brief.
*/
function buildMailtoUrl(values: ContactPayload): string {
  const subject = `Project Inquiry from ${values.fullName.trim()} | Upsilon Panacea Get Started`;

  const lines = [
    'Hello Upsilon Panacea Team,',
    '',
    'I would like to start a project conversation. My details are below.',
    '',
    'FULL NAME',
    values.fullName.trim(),
    '',
    'EMAIL ADDRESS',
    values.email.trim(),
    '',
    'COMPANY / ORGANIZATION',
    values.company?.trim() || 'Not provided',
    '',
    'PHONE NUMBER',
    values.phone?.trim() || 'Not provided',
    '',
    'ECOSYSTEMS OF INTEREST',
    values.ecosystems.join(', '),
    '',
    'ADDITIONAL PROJECT PARAMETERS',
    values.details?.trim() || 'Not provided',
    '',
    'Sent from the Upsilon Panacea Get Started form.',
  ];

  const body = encodeURIComponent(lines.join('\n'));
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${body}`;
}

/*
  Form state machine hook. Returns a tuple to satisfy the React Compiler.
  Submission performs no network call: it opens the device mail client
  with a fully populated professional draft.
*/
export function useContactForm() {
  const [values, setValues] = useState<ContactPayload>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FieldError[]>([]);
  const [state, setState] = useState<FormState>('idle');
  const [mailtoUrl, setMailtoUrl] = useState('');

  const setValue = useCallback(
    <K extends keyof ContactPayload>(field: K, value: ContactPayload[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => prev.filter((error) => error.field !== field));
    },
    [],
  );

  const toggleEcosystem = useCallback((ecosystem: ContactEcosystemOption) => {
    setValues((prev) => {
      const exists = prev.ecosystems.includes(ecosystem);
      const next = exists
        ? prev.ecosystems.filter((item) => item !== ecosystem)
        : [...prev.ecosystems, ecosystem];
      return { ...prev, ecosystems: next };
    });
    setErrors((prev) => prev.filter((error) => error.field !== 'ecosystems'));
  }, []);

  const submit = useCallback(() => {
    const validationErrors = validate(values);
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }

    const url = buildMailtoUrl(values);
    setMailtoUrl(url);
    window.location.href = url;
    setState('success');
  }, [values]);

  const reset = useCallback(() => {
    setValues(INITIAL_VALUES);
    setErrors([]);
    setState('idle');
    setMailtoUrl('');
  }, []);

  const snapshot: ContactFormSnapshot = { values, errors, state, mailtoUrl };
  const actions: ContactFormActions = { setValue, toggleEcosystem, submit, reset };

  return [snapshot, actions] as const;
}