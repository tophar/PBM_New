export const TENANT_ID = '91937a67-cb57-442b-a625-b815ff63e3d8';
export const TENANT_KEY = 'pk_live_4c5948358418147eb5480b22030a2bf8';
export const LIVE_CRM_BASE = 'https://apicrm.dpanalyticsolution.com';
export const DEV_CRM_BASE = 'https://devapicrm.dpanalyticsolution.com';
export const LIVE_PBM_API_BASE = 'https://api.personalbuildmanager.com/api/v1';
export const DEV_PBM_API_BASE = 'https://devapi.personalbuildmanager.com/api/v1';

export function isLocalhostEnv(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'localhost' || host === '127.0.0.1';
}

export const CRM_BASE = isLocalhostEnv() ? DEV_CRM_BASE : LIVE_CRM_BASE;
export const PBM_API_BASE = isLocalhostEnv() ? DEV_PBM_API_BASE : LIVE_PBM_API_BASE;

export class ApiError extends Error {
  statusCode: number;
  details?: unknown;

  constructor(message: string, statusCode: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.details = details;
  }
}

export function clip(val: string | undefined | null, max: number): string | undefined {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, max);
}

export function crmError(body: unknown, fallback = 'Request failed. Please try again.'): string {
  if (!body || typeof body !== 'object') {
    return typeof body === 'string' && body.trim() ? body.trim() : fallback;
  }
  const record = body as Record<string, unknown>;
  const msg = record.message;

  if (typeof msg === 'string' && msg.trim()) {
    return msg.trim();
  }
  if (Array.isArray(msg)) {
    const joined = msg
      .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
      .join('. ');
    if (joined) return joined;
  }
  if (msg && typeof msg === 'object') {
    const nested = (msg as Record<string, unknown>).message;
    if (typeof nested === 'string' && nested.trim()) {
      return nested.trim();
    }
    if (Array.isArray(nested)) {
      const joined = nested
        .filter((item): item is string => typeof item === 'string' && item.trim().length > 0)
        .join('. ');
      if (joined) return joined;
    }
  }
  if (typeof record.error === 'string' && record.error.trim()) {
    return record.error.trim();
  }
  return fallback;
}

async function parseJsonSafe(res: Response): Promise<unknown> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}

function stripUndefined<T extends Record<string, unknown>>(obj: T): Record<string, unknown> {
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v !== undefined) {
      clean[k] = v;
    }
  }
  return clean;
}

/* ============================================================================
 * Contact & Support Inbox API
 * ========================================================================== */

export interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}

export interface InboxSubmissionResponse {
  success: boolean;
  id?: string;
  message?: string;
  raw?: unknown;
}

export async function submitContactForm(
  data: ContactFormPayload,
  recaptchaToken?: string
): Promise<InboxSubmissionResponse> {
  const payload = stripUndefined({
    name: clip(data.name, 100),
    email: data.email.trim(),
    phone: clip(data.phone, 20),
    company: clip(data.company, 100),
    message: clip(data.message, 2000),
    recaptchaToken: recaptchaToken || undefined,
  });

  const res = await fetch(`${CRM_BASE}/inbox/${TENANT_ID}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const body = await parseJsonSafe(res);
  if (!res.ok) {
    throw new ApiError(
      crmError(body, 'Could not submit your message. Please try again.'),
      res.status,
      body
    );
  }

  const obj = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  return {
    success: true,
    id: typeof obj.id === 'string' ? obj.id : undefined,
    message: typeof obj.message === 'string' ? obj.message : undefined,
    raw: body,
  };
}

/* ============================================================================
 * Demo Request Inbox Copy API
 * ========================================================================== */

export interface DemoInboxPayload {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  productInterest?: string;
  preferredDate?: string;
  preferredTime?: string;
  message: string;
}

export async function submitDemoRequest(
  data: DemoInboxPayload,
  recaptchaToken?: string
): Promise<InboxSubmissionResponse> {
  const payload = stripUndefined({
    name: clip(data.name, 100),
    email: data.email.trim(),
    phone: clip(data.phone, 20),
    company: clip(data.company, 100),
    productInterest: clip(data.productInterest, 200),
    preferredDate: clip(data.preferredDate, 60),
    preferredTime: clip(data.preferredTime, 40),
    message: clip(data.message, 2000),
    recaptchaToken: recaptchaToken || undefined,
  });

  const res = await fetch(`${CRM_BASE}/inbox/${TENANT_ID}/demo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const body = await parseJsonSafe(res);
  if (!res.ok) {
    throw new ApiError(
      crmError(body, 'Could not submit your demo inquiry copy.'),
      res.status,
      body
    );
  }

  const obj = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  return {
    success: true,
    id: typeof obj.id === 'string' ? obj.id : undefined,
    message: typeof obj.message === 'string' ? obj.message : undefined,
    raw: body,
  };
}

/* ============================================================================
 * Demo Availability & Booking APIs (PBM API v1)
 * ========================================================================== */

export interface AvailabilitySlot {
  date: string;
  time: string;
  scheduled_at: string;
  available: boolean;
  label?: string;
  timezone?: string;
}

function normalizeAvailabilitySlots(body: unknown, fallbackTimezone: string): AvailabilitySlot[] {
  if (!body) return [];

  const unwrap = (val: unknown): unknown => {
    if (val && typeof val === 'object' && !Array.isArray(val)) {
      const rec = val as Record<string, unknown>;
      if (Array.isArray(rec.slots)) return rec.slots;
      if (Array.isArray(rec.availability)) return rec.availability;
      if (Array.isArray(rec.days)) return rec.days;
      if (rec.data !== undefined) return unwrap(rec.data);
    }
    return val;
  };

  const target = unwrap(body);
  const results: AvailabilitySlot[] = [];

  if (Array.isArray(target)) {
    for (const entry of target) {
      if (!entry || typeof entry !== 'object') continue;
      const rec = entry as Record<string, unknown>;

      // Case A: Day object containing nested slots array
      if (typeof rec.date === 'string' && Array.isArray(rec.slots)) {
        for (const sub of rec.slots) {
          if (typeof sub === 'string') {
            const isIso = sub.includes('T');
            const timePart = isIso ? sub.slice(11, 16) : sub.slice(0, 5);
            results.push({
              date: rec.date.slice(0, 10),
              time: timePart,
              scheduled_at: isIso ? sub : `${rec.date.slice(0, 10)}T${timePart}:00Z`,
              available: true,
              timezone: fallbackTimezone,
            });
          } else if (sub && typeof sub === 'object') {
            const s = sub as Record<string, unknown>;
            const scheduled =
              (typeof s.scheduled_at === 'string' && s.scheduled_at) ||
              (typeof s.scheduledAt === 'string' && s.scheduledAt) ||
              (typeof s.start === 'string' && s.start) ||
              (typeof s.iso === 'string' && s.iso) ||
              '';
            const time =
              (typeof s.time === 'string' && s.time) ||
              (typeof s.start_time === 'string' && s.start_time) ||
              (scheduled ? scheduled.slice(11, 16) : '');
            const available =
              s.available !== undefined
                ? Boolean(s.available)
                : s.is_available !== undefined
                  ? Boolean(s.is_available)
                  : s.booked !== undefined
                    ? !Boolean(s.booked)
                    : true;
            if (scheduled || time) {
              results.push({
                date: rec.date.slice(0, 10),
                time: time.slice(0, 5),
                scheduled_at: scheduled || `${rec.date.slice(0, 10)}T${time.slice(0, 5)}:00Z`,
                available,
                label: typeof s.label === 'string' ? s.label : undefined,
                timezone: typeof s.timezone === 'string' ? s.timezone : fallbackTimezone,
              });
            }
          }
        }
        continue;
      }

      // Case B: Flat slot object
      const scheduled =
        (typeof rec.scheduled_at === 'string' && rec.scheduled_at) ||
        (typeof rec.scheduledAt === 'string' && rec.scheduledAt) ||
        (typeof rec.start === 'string' && rec.start) ||
        (typeof rec.iso === 'string' && rec.iso) ||
        '';
      const dateStr =
        (typeof rec.date === 'string' && rec.date.slice(0, 10)) ||
        (scheduled ? scheduled.slice(0, 10) : '');
      const timeStr =
        (typeof rec.time === 'string' && rec.time) ||
        (typeof rec.start_time === 'string' && rec.start_time) ||
        (scheduled ? scheduled.slice(11, 16) : '');
      const available =
        rec.available !== undefined
          ? Boolean(rec.available)
          : rec.is_available !== undefined
            ? Boolean(rec.is_available)
            : rec.booked !== undefined
              ? !Boolean(rec.booked)
              : true;

      if (dateStr && (scheduled || timeStr)) {
        results.push({
          date: dateStr,
          time: timeStr.slice(0, 5),
          scheduled_at: scheduled || `${dateStr}T${timeStr.slice(0, 5)}:00Z`,
          available,
          label: typeof rec.label === 'string' ? rec.label : undefined,
          timezone: typeof rec.timezone === 'string' ? rec.timezone : fallbackTimezone,
        });
      }
    }
    return results;
  }

  // Case C: Date-keyed map { "2026-12-14": [...] }
  if (target && typeof target === 'object') {
    const mapObj = target as Record<string, unknown>;
    for (const [key, val] of Object.entries(mapObj)) {
      if (!/^\d{4}-\d{2}-\d{2}/.test(key) || !Array.isArray(val)) continue;
      const dateStr = key.slice(0, 10);
      for (const item of val) {
        if (typeof item === 'string') {
          const isIso = item.includes('T');
          const timePart = isIso ? item.slice(11, 16) : item.slice(0, 5);
          results.push({
            date: dateStr,
            time: timePart,
            scheduled_at: isIso ? item : `${dateStr}T${timePart}:00Z`,
            available: true,
            timezone: fallbackTimezone,
          });
        } else if (item && typeof item === 'object') {
          const s = item as Record<string, unknown>;
          const scheduled =
            (typeof s.scheduled_at === 'string' && s.scheduled_at) ||
            (typeof s.scheduledAt === 'string' && s.scheduledAt) ||
            (typeof s.start === 'string' && s.start) ||
            '';
          const time =
            (typeof s.time === 'string' && s.time) ||
            (typeof s.start_time === 'string' && s.start_time) ||
            (scheduled ? scheduled.slice(11, 16) : '');
          const available =
            s.available !== undefined
              ? Boolean(s.available)
              : s.booked !== undefined
                ? !Boolean(s.booked)
                : true;
          if (scheduled || time) {
            results.push({
              date: dateStr,
              time: time.slice(0, 5),
              scheduled_at: scheduled || `${dateStr}T${time.slice(0, 5)}:00Z`,
              available,
              label: typeof s.label === 'string' ? s.label : undefined,
              timezone: fallbackTimezone,
            });
          }
        }
      }
    }
  }

  return results;
}

export async function fetchDemoAvailability(
  timezone: string,
  from: string,
  to: string
): Promise<AvailabilitySlot[]> {
  const params = new URLSearchParams({ timezone, from, to });
  const res = await fetch(`${PBM_API_BASE}/demo-requests/availability?${params.toString()}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  const body = await parseJsonSafe(res);
  if (!res.ok) {
    throw new ApiError(
      crmError(body, 'Unable to load available demo slots.'),
      res.status,
      body
    );
  }

  return normalizeAvailabilitySlots(body, timezone);
}

export interface BookDemoSlotPayload {
  name: string;
  email: string;
  phone_number: string;
  company_name?: string;
  interested_area?: string;
  message?: string;
  scheduled_at: string;
  timezone: string;
}

export interface BookDemoSlotResponse {
  reference_number?: string;
  zoom_join_url?: string;
  scheduled_at?: string;
  timezone?: string;
  message?: string;
  raw?: unknown;
}

export async function bookDemoSlot(
  payload: BookDemoSlotPayload
): Promise<BookDemoSlotResponse> {
  const cleanPayload = stripUndefined({
    name: clip(payload.name, 100),
    email: payload.email.trim(),
    phone_number: clip(payload.phone_number, 30),
    company_name: clip(payload.company_name, 100),
    interested_area: clip(payload.interested_area, 200),
    message: clip(payload.message, 2500),
    scheduled_at: payload.scheduled_at,
    timezone: payload.timezone,
  });

  const res = await fetch(`${PBM_API_BASE}/demo-requests`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(cleanPayload),
  });

  const body = await parseJsonSafe(res);
  if (!res.ok) {
    const fallbackMsg =
      res.status === 422
        ? 'That time slot is no longer available. Please choose another available slot.'
        : res.status === 429
          ? 'Too many booking attempts. Please wait a moment and try again.'
          : 'Could not complete your demo booking. Please try again.';
    throw new ApiError(crmError(body, fallbackMsg), res.status, body);
  }

  const root = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const data = (root.data && typeof root.data === 'object'
    ? root.data
    : root) as Record<string, unknown>;

  return {
    reference_number:
      (typeof data.reference_number === 'string' && data.reference_number) ||
      (typeof root.reference_number === 'string' && root.reference_number) ||
      undefined,
    zoom_join_url:
      (typeof data.zoom_join_url === 'string' && data.zoom_join_url) ||
      (typeof root.zoom_join_url === 'string' && root.zoom_join_url) ||
      undefined,
    scheduled_at:
      (typeof data.scheduled_at === 'string' && data.scheduled_at) ||
      payload.scheduled_at,
    timezone:
      (typeof data.timezone === 'string' && data.timezone) ||
      payload.timezone,
    message: typeof root.message === 'string' ? root.message : undefined,
    raw: body,
  };
}

/* ============================================================================
 * Assessment API (GET /assessment)
 * ========================================================================== */

export interface AssessmentQuestion {
  id: string;
  key?: string;
  label: string;
  type: 'single' | 'multi' | 'text' | 'select';
  required?: boolean;
  options?: string[];
  placeholder?: string;
}

export interface AssessmentSection {
  id: string;
  title: string;
  description?: string;
  questions: AssessmentQuestion[];
}

export interface AssessmentResponse {
  sections: AssessmentSection[];
  raw?: unknown;
}

function normalizeQuestionType(rawType: unknown, hasOptions: boolean): AssessmentQuestion['type'] {
  if (typeof rawType === 'string') {
    const lower = rawType.toLowerCase();
    if (lower.includes('multi') || lower.includes('checkbox')) return 'multi';
    if (lower.includes('select') || lower.includes('dropdown')) return 'select';
    if (lower.includes('radio') || lower.includes('single')) return 'single';
    if (lower.includes('text') || lower.includes('input')) return 'text';
  }
  return hasOptions ? 'single' : 'text';
}

function normalizeAssessment(body: unknown): AssessmentSection[] {
  if (!body || typeof body !== 'object') return [];
  const root = body as Record<string, unknown>;
  const inner = (root.data && typeof root.data === 'object' && !Array.isArray(root.data)
    ? root.data
    : root) as Record<string, unknown>;

  const rawSections = Array.isArray(inner.sections)
    ? inner.sections
    : Array.isArray(root.data)
      ? root.data
      : Array.isArray(body)
        ? body
        : [];

  const sections: AssessmentSection[] = [];
  for (let sIdx = 0; sIdx < rawSections.length; sIdx += 1) {
    const sec = rawSections[sIdx];
    if (!sec || typeof sec !== 'object') continue;
    const secRec = sec as Record<string, unknown>;
    const rawQuestions = Array.isArray(secRec.questions)
      ? secRec.questions
      : Array.isArray(secRec.fields)
        ? secRec.fields
        : [];

    const questions: AssessmentQuestion[] = [];
    for (let qIdx = 0; qIdx < rawQuestions.length; qIdx += 1) {
      const q = rawQuestions[qIdx];
      if (!q || typeof q !== 'object') continue;
      const qRec = q as Record<string, unknown>;
      const label =
        (typeof qRec.label === 'string' && qRec.label.trim()) ||
        (typeof qRec.question === 'string' && qRec.question.trim()) ||
        (typeof qRec.text === 'string' && qRec.text.trim()) ||
        '';
      if (!label) continue;

      const rawOptions = Array.isArray(qRec.options)
        ? qRec.options
        : Array.isArray(qRec.choices)
          ? qRec.choices
          : [];
      const options = rawOptions
        .map((opt) => {
          if (typeof opt === 'string') return opt;
          if (opt && typeof opt === 'object') {
            const o = opt as Record<string, unknown>;
            return String(o.label ?? o.text ?? o.value ?? '');
          }
          return '';
        })
        .filter((opt) => opt.trim().length > 0);

      questions.push({
        id: String(qRec.id ?? qRec.key ?? `q-${sIdx}-${qIdx}`),
        key: typeof qRec.key === 'string' ? qRec.key : undefined,
        label,
        type: normalizeQuestionType(qRec.type ?? qRec.input_type, options.length > 0),
        required: Boolean(qRec.required ?? qRec.is_required),
        options: options.length > 0 ? options : undefined,
        placeholder: typeof qRec.placeholder === 'string' ? qRec.placeholder : undefined,
      });
    }

    if (questions.length > 0) {
      sections.push({
        id: String(secRec.id ?? `section-${sIdx}`),
        title: String(secRec.title ?? secRec.name ?? `Section ${sIdx + 1}`),
        description:
          typeof secRec.description === 'string' ? secRec.description : undefined,
        questions,
      });
    }
  }

  return sections;
}

export async function fetchAssessment(): Promise<AssessmentResponse> {
  const res = await fetch(`${PBM_API_BASE}/assessment`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });

  const body = await parseJsonSafe(res);
  if (!res.ok) {
    throw new ApiError(
      crmError(body, 'Unable to load assessment questions.'),
      res.status,
      body
    );
  }

  return {
    sections: normalizeAssessment(body),
    raw: body,
  };
}

/* ============================================================================
 * Public Events / Webinars API (Always LIVE_CRM_BASE)
 * ========================================================================== */

export interface PublicEvent {
  id: string;
  title: string;
  slug?: string;
  description?: string;
  summary?: string;
  status: 'PUBLISHED' | 'LIVE' | 'PAST' | string;
  startDate?: string;
  endDate?: string;
  startTime?: string;
  timezone?: string;
  location?: string;
  meetingUrl?: string;
  replayUrl?: string;
  coverImage?: string;
  category?: string;
  speaker?: string;
  capacity?: number;
  registeredCount?: number;
}

function normalizeEventRecord(item: unknown, fallbackStatus: string): PublicEvent | null {
  if (!item || typeof item !== 'object') return null;
  const rec = item as Record<string, unknown>;
  const id = String(rec.id ?? rec._id ?? '').trim();
  const title = String(rec.title ?? rec.name ?? '').trim();
  if (!id || !title) return null;

  return {
    id,
    title,
    slug: typeof rec.slug === 'string' ? rec.slug : undefined,
    description:
      typeof rec.description === 'string'
        ? rec.description
        : typeof rec.summary === 'string'
          ? rec.summary
          : undefined,
    summary: typeof rec.summary === 'string' ? rec.summary : undefined,
    status: String(rec.status ?? fallbackStatus).toUpperCase(),
    startDate:
      (typeof rec.startDate === 'string' && rec.startDate) ||
      (typeof rec.start_date === 'string' && rec.start_date) ||
      (typeof rec.startsAt === 'string' && rec.startsAt) ||
      (typeof rec.date === 'string' && rec.date) ||
      undefined,
    endDate:
      (typeof rec.endDate === 'string' && rec.endDate) ||
      (typeof rec.end_date === 'string' && rec.end_date) ||
      (typeof rec.endsAt === 'string' && rec.endsAt) ||
      undefined,
    startTime:
      (typeof rec.startTime === 'string' && rec.startTime) ||
      (typeof rec.start_time === 'string' && rec.start_time) ||
      undefined,
    timezone: typeof rec.timezone === 'string' ? rec.timezone : undefined,
    location: typeof rec.location === 'string' ? rec.location : undefined,
    meetingUrl:
      (typeof rec.meetingUrl === 'string' && rec.meetingUrl) ||
      (typeof rec.meeting_url === 'string' && rec.meeting_url) ||
      undefined,
    replayUrl:
      (typeof rec.replayUrl === 'string' && rec.replayUrl) ||
      (typeof rec.replay_url === 'string' && rec.replay_url) ||
      (typeof rec.recordingUrl === 'string' && rec.recordingUrl) ||
      undefined,
    coverImage:
      (typeof rec.coverImage === 'string' && rec.coverImage) ||
      (typeof rec.cover_image === 'string' && rec.cover_image) ||
      (typeof rec.imageUrl === 'string' && rec.imageUrl) ||
      undefined,
    category: typeof rec.category === 'string' ? rec.category : undefined,
    speaker:
      typeof rec.speaker === 'string'
        ? rec.speaker
        : typeof rec.host === 'string'
          ? rec.host
          : undefined,
    capacity: typeof rec.capacity === 'number' ? rec.capacity : undefined,
    registeredCount:
      typeof rec.registeredCount === 'number'
        ? rec.registeredCount
        : typeof rec.registered_count === 'number'
          ? rec.registered_count
          : undefined,
  };
}

function extractEventArray(body: unknown): unknown[] {
  if (Array.isArray(body)) return body;
  if (!body || typeof body !== 'object') return [];
  const rec = body as Record<string, unknown>;
  if (Array.isArray(rec.events)) return rec.events;
  if (Array.isArray(rec.items)) return rec.items;
  if (Array.isArray(rec.data)) return rec.data;
  if (rec.data && typeof rec.data === 'object') {
    const inner = rec.data as Record<string, unknown>;
    if (Array.isArray(inner.events)) return inner.events;
    if (Array.isArray(inner.items)) return inner.items;
  }
  return [];
}

async function fetchEventsByQuery(status?: string): Promise<PublicEvent[]> {
  const params = new URLSearchParams({ tenantId: TENANT_ID });
  if (status) params.set('status', status);

  const res = await fetch(`${LIVE_CRM_BASE}/events/public?${params.toString()}`, {
    method: 'GET',
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) return [];
  const body = await parseJsonSafe(res);
  const rawItems = extractEventArray(body);
  return rawItems
    .map((item) => normalizeEventRecord(item, status || 'PUBLISHED'))
    .filter((ev): ev is PublicEvent => ev !== null);
}

export async function fetchPublicEvents(): Promise<PublicEvent[]> {
  const statuses = ['PUBLISHED', 'LIVE', 'PAST'] as const;
  const settled = await Promise.allSettled(statuses.map((st) => fetchEventsByQuery(st)));

  const seen = new Map<string, PublicEvent>();
  for (const result of settled) {
    if (result.status !== 'fulfilled') continue;
    for (const ev of result.value) {
      if (!seen.has(ev.id)) {
        seen.set(ev.id, ev);
      }
    }
  }

  if (seen.size === 0) {
    try {
      const unfiltered = await fetchEventsByQuery();
      for (const ev of unfiltered) {
        if (!seen.has(ev.id)) {
          seen.set(ev.id, ev);
        }
      }
    } catch {
      return [];
    }
  }

  return Array.from(seen.values());
}

export interface EventRegistrationPayload {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  company?: string;
  role?: string;
  question?: string;
  recaptchaToken?: string;
}

export interface EventRegistrationResponse {
  success: boolean;
  message?: string;
  registrationId?: string;
  meetingUrl?: string;
  raw?: unknown;
}

export async function registerForEvent(
  eventId: string,
  payload: EventRegistrationPayload
): Promise<EventRegistrationResponse> {
  const cleanPayload = stripUndefined({
    tenantId: TENANT_ID,
    firstName: clip(payload.firstName, 80),
    lastName: clip(payload.lastName, 80),
    email: payload.email.trim(),
    phoneNumber: clip(payload.phoneNumber, 30),
    company: clip(payload.company, 100),
    role: clip(payload.role, 100),
    question: clip(payload.question, 1000),
    recaptchaToken: payload.recaptchaToken || undefined,
  });

  const res = await fetch(
    `${LIVE_CRM_BASE}/events/public/${encodeURIComponent(eventId)}/register`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(cleanPayload),
    }
  );

  const body = await parseJsonSafe(res);
  if (!res.ok) {
    const fallback =
      res.status === 409
        ? 'This email address is already registered for this event.'
        : 'Could not complete your registration. Please try again.';
    throw new ApiError(crmError(body, fallback), res.status, body);
  }

  const obj = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  return {
    success: true,
    message: typeof obj.message === 'string' ? obj.message : undefined,
    registrationId:
      (typeof obj.id === 'string' && obj.id) ||
      (typeof obj.registrationId === 'string' && obj.registrationId) ||
      undefined,
    meetingUrl:
      (typeof obj.meetingUrl === 'string' && obj.meetingUrl) ||
      (typeof obj.meeting_url === 'string' && obj.meeting_url) ||
      undefined,
    raw: body,
  };
}

/* ============================================================================
 * Visitor Pageview Tracking API
 * ========================================================================== */

const VISITOR_ID_KEY = 'dp_vid';

function getOrCreateVisitorId(): string {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const existing = window.localStorage.getItem(VISITOR_ID_KEY);
      if (existing && existing.trim()) return existing.trim();

      const generated =
        typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
          ? crypto.randomUUID()
          : `vid-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;

      window.localStorage.setItem(VISITOR_ID_KEY, generated);
      return generated;
    }
  } catch {
    // Ignore storage quota or private browsing errors
  }

  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `vid-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

export async function trackPageview(
  pageUrl: string,
  referrer: string | null
): Promise<void> {
  try {
    const visitorId = getOrCreateVisitorId();
    await fetch(`${CRM_BASE}/track/pageview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      keepalive: true,
      body: JSON.stringify({
        tenantId: TENANT_ID,
        visitorId,
        pageUrl,
        referrer,
      }),
    });
  } catch {
    // Never interrupt browsing if tracking endpoint is unreachable
  }
}
