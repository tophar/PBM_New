export interface DemoFormInput {
  role: string;
  country: string;
  activeProjects: string;
  challenges: string[];
  currentTools: string[];
  name: string;
  company: string;
  email: string;
  phone: string;
  interestAreas: string[];
  preferredDate: string;
  preferredTime: string;
  timezone: string;
}

export interface ContactFormInput {
  name: string;
  email: string;
  company: string;
  topic: string;
  message: string;
}

export interface ValidationResult<T> {
  isValid: boolean;
  errors: Partial<Record<keyof T, string>>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateDemoForm(input: DemoFormInput): ValidationResult<DemoFormInput> {
  const errors: Partial<Record<keyof DemoFormInput, string>> = {};

  if (!input.role.trim()) {
    errors.role = 'Please select what best describes your role.';
  }

  if (!input.country.trim()) {
    errors.country = 'Please select your country.';
  }

  if (!input.activeProjects.trim()) {
    errors.activeProjects = 'Please select how many active projects your organization manages.';
  }

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const trimmedEmail = input.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please enter your work email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid work email address (for example, name@company.com).';
  }

  const trimmedPhone = input.phone.trim();
  const phoneDigits = trimmedPhone.replace(/\D/g, '');
  if (!trimmedPhone || phoneDigits.length < 7) {
    errors.phone = 'Please enter a valid phone number (at least 7 digits).';
  }

  if (!input.preferredDate.trim()) {
    errors.preferredDate = 'Please select a preferred demo date.';
  }

  if (!input.preferredTime.trim()) {
    errors.preferredTime = 'Please select a preferred demo time.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm(input: ContactFormInput): ValidationResult<ContactFormInput> {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  const trimmedEmail = input.email.trim();
  if (!trimmedEmail || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!input.topic.trim()) {
    errors.topic = 'Please select an enquiry topic.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please include a brief summary of your enquiry (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export type AnalyticsEventName =
  | 'demo_start'
  | 'demo_submit_success'
  | 'project_open'
  | 'project_to_module_visit'
  | 'tour_step_view';

export interface SafeAnalyticsEvent {
  event: AnalyticsEventName;
  path: string;
  timestamp: string;
  metadata?: Record<string, string | number | boolean>;
}

const DISALLOWED_PII_KEYS = new Set([
  'name',
  'email',
  'workemail',
  'company',
  'role',
  'country',
  'activeprojects',
  'priorities',
  'message',
  'phone',
  'notes',
  'preferreddate',
  'preferredtime',
  'timezone',
]);

/**
 * Strips any form field values or PII keys before recording an analytics event,
 * complying with the PBM build brief analytics specification.
 */
export function buildSafeAnalyticsEvent(
  event: AnalyticsEventName,
  path: string,
  rawMeta?: Record<string, string | number | boolean>
): SafeAnalyticsEvent {
  const sanitized: Record<string, string | number | boolean> = {};
  if (rawMeta) {
    for (const [key, value] of Object.entries(rawMeta)) {
      if (!DISALLOWED_PII_KEYS.has(key.toLowerCase())) {
        sanitized[key] = value;
      }
    }
  }

  return {
    event,
    path,
    timestamp: new Date().toISOString(),
    ...(Object.keys(sanitized).length > 0 ? { metadata: sanitized } : {}),
  };
}

const analyticsLog: SafeAnalyticsEvent[] = [];

export function trackEvent(
  event: AnalyticsEventName,
  path: string,
  rawMeta?: Record<string, string | number | boolean>
): SafeAnalyticsEvent {
  const payload = buildSafeAnalyticsEvent(event, path, rawMeta);
  analyticsLog.push(payload);
  return payload;
}

export function getTrackedEvents(): readonly SafeAnalyticsEvent[] {
  return analyticsLog;
}
