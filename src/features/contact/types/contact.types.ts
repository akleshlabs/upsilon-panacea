export type ContactEcosystemOption =
  | 'Financial Solutions'
  | 'Agriculture & Lifestyle Solutions'
  | 'Telecom & Mobility Solutions'
  | 'API & Developer Solutions'
  | 'Professional Services Development';

export interface ContactPayload {
  fullName: string;
  email: string;
  company?: string;
  phone?: string;
  ecosystems: string[];
  details?: string;
}

/* mailto flow: idle until submission opens the mail client, then success.
   Field-level validation errors render inline, not as a form-level state. */
export type FormState = 'idle' | 'success';

export interface FieldError {
  field: string;
  message: string;
}

export interface ContactFormSnapshot {
  values: ContactPayload;
  errors: FieldError[];
  state: FormState;
  mailtoUrl: string;
}

export interface ContactFormActions {
  setValue: <K extends keyof ContactPayload>(field: K, value: ContactPayload[K]) => void;
  toggleEcosystem: (ecosystem: ContactEcosystemOption) => void;
  submit: () => void;
  reset: () => void;
}