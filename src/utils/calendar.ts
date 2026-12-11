import type { AvailabilitySlot } from '../services/apiService';

export const DEFAULT_TIMEZONE = 'Africa/Lagos';
const WAT_TIMEZONE = 'Africa/Lagos';
const FALLBACK_HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];

export interface CalendarTimeSlot {
  time: string;
  label: string;
  scheduledAt: string;
  available: boolean;
  source: 'api' | 'fallback';
}

export interface CalendarDayAvailability {
  date: string;
  weekday: string;
  label: string;
  shortLabel: string;
  slots: CalendarTimeSlot[];
}

export function getBrowserTimezone(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz && tz.trim() ? tz : DEFAULT_TIMEZONE;
  } catch {
    return DEFAULT_TIMEZONE;
  }
}

export function formatTimezoneBadge(timezone: string): string {
  const safeTz = timezone || DEFAULT_TIMEZONE;
  if (safeTz === 'Africa/Lagos') {
    return 'Africa/Lagos (WAT, +01:00)';
  }
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: safeTz,
      timeZoneName: 'shortOffset',
    }).formatToParts(now);
    const offsetPart = parts.find((p) => p.type === 'timeZoneName')?.value ?? '';
    const shortParts = new Intl.DateTimeFormat('en-US', {
      timeZone: safeTz,
      timeZoneName: 'short',
    }).formatToParts(now);
    const abbr = shortParts.find((p) => p.type === 'timeZoneName')?.value ?? '';
    const cleanOffset = offsetPart.replace('GMT', '').trim();
    if (abbr && cleanOffset && abbr !== offsetPart) {
      return `${safeTz} (${abbr}, ${cleanOffset})`;
    }
    if (offsetPart) {
      return `${safeTz} (${offsetPart})`;
    }
    return safeTz;
  } catch {
    return safeTz;
  }
}

function getZonedDateParts(
  date: Date,
  timezone: string
): { year: number; month: number; day: number; hour: number; minute: number; weekdayIndex: number } {
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'short',
    hourCycle: 'h23',
  });
  const parts = fmt.formatToParts(date);
  const lookup = (type: string) => parts.find((p) => p.type === type)?.value ?? '0';
  const wdMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };
  return {
    year: Number(lookup('year')),
    month: Number(lookup('month')),
    day: Number(lookup('day')),
    hour: Number(lookup('hour')) % 24,
    minute: Number(lookup('minute')),
    weekdayIndex: wdMap[lookup('weekday')] ?? 0,
  };
}

/**
 * Convert a wall-clock YYYY-MM-DD + HH:mm in a given IANA timezone to an exact UTC Date.
 */
function zonedWallClockToUtc(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
  timezone: string
): Date {
  const guessMs = Date.UTC(year, month - 1, day, hour, minute, 0, 0);
  const zoned = getZonedDateParts(new Date(guessMs), timezone);
  const zonedAsUtc = Date.UTC(
    zoned.year,
    zoned.month - 1,
    zoned.day,
    zoned.hour,
    zoned.minute,
    0,
    0
  );
  const diffMs = zonedAsUtc - guessMs;
  return new Date(guessMs - diffMs);
}

export function formatDateParam(date: Date, timezone = DEFAULT_TIMEZONE): string {
  try {
    const p = getZonedDateParts(date, timezone);
    return `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
  } catch {
    return date.toISOString().slice(0, 10);
  }
}

function isWatBlackout(utcDate: Date): boolean {
  try {
    const wat = getZonedDateParts(utcDate, WAT_TIMEZONE);
    // Hide Sundays in WAT and Mon/Fri 1:00 PM to 4:00 PM WAT (13:00, 14:00, 15:00)
    if (wat.weekdayIndex === 0) return true;
    const isMonOrFri = wat.weekdayIndex === 1 || wat.weekdayIndex === 5;
    if (isMonOrFri && wat.hour >= 13 && wat.hour < 16) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function formatDayLabels(
  year: number,
  month: number,
  day: number
): { weekday: string; label: string; shortLabel: string; weekdayIndex: number } {
  const anchor = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const weekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'UTC',
  }).format(anchor);
  const shortWeekday = new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    timeZone: 'UTC',
  }).format(anchor);
  const monthName = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    timeZone: 'UTC',
  }).format(anchor);
  const shortMonth = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    timeZone: 'UTC',
  }).format(anchor);

  return {
    weekday,
    label: `${weekday} ${day} ${monthName}`,
    shortLabel: `${shortWeekday}, ${shortMonth} ${day}`,
    weekdayIndex: anchor.getUTCDay(),
  };
}

function formatSlotTimeLabel(hour: number, minute: number): string {
  return `${hour}:${String(minute).padStart(2, '0')}`;
}

/**
 * Builds a clean 30-day availability grid in the requested timezone.
 * - Merges live API availability slots when provided
 * - Hides Sundays, past hours, and Mon/Fri 1:00 PM - 4:00 PM WAT blackouts
 * - Falls back smoothly to standard hourly slots when `slots` is empty/offline
 */
export function buildThirtyDayAvailabilityGrid(
  slots: AvailabilitySlot[],
  timezone: string = DEFAULT_TIMEZONE
): CalendarDayAvailability[] {
  const safeTz = timezone || DEFAULT_TIMEZONE;
  const nowMs = Date.now();
  const minBookableMs = nowMs + 15 * 60 * 1000;

  const today = getZonedDateParts(new Date(nowMs), safeTz);
  const apiByDate = new Map<string, CalendarTimeSlot[]>();

  // Index live API slots by local calendar date in `safeTz`
  for (const slot of slots) {
    if (!slot.available) continue;
    const parsedUtc = new Date(slot.scheduled_at);
    if (Number.isNaN(parsedUtc.getTime())) continue;
    if (parsedUtc.getTime() < minBookableMs) continue;
    if (isWatBlackout(parsedUtc)) continue;

    const local = getZonedDateParts(parsedUtc, safeTz);
    if (local.weekdayIndex === 0) continue;

    const dateKey = `${local.year}-${String(local.month).padStart(2, '0')}-${String(local.day).padStart(2, '0')}`;
    const timeKey = `${String(local.hour).padStart(2, '0')}:${String(local.minute).padStart(2, '0')}`;
    const existing = apiByDate.get(dateKey) ?? [];
    if (!existing.some((item) => item.scheduledAt === parsedUtc.toISOString())) {
      existing.push({
        time: timeKey,
        label: slot.label || formatSlotTimeLabel(local.hour, local.minute),
        scheduledAt: parsedUtc.toISOString(),
        available: true,
        source: 'api',
      });
      apiByDate.set(dateKey, existing);
    }
  }

  const hasLiveSlots = apiByDate.size > 0;
  const days: CalendarDayAvailability[] = [];

  for (let offset = 0; offset < 30; offset += 1) {
    const cursor = new Date(Date.UTC(today.year, today.month - 1, today.day + offset, 12, 0, 0));
    const y = cursor.getUTCFullYear();
    const m = cursor.getUTCMonth() + 1;
    const d = cursor.getUTCDate();
    const meta = formatDayLabels(y, m, d);

    // Always exclude Sundays
    if (meta.weekdayIndex === 0) continue;

    const dateKey = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

    let daySlots: CalendarTimeSlot[];
    if (hasLiveSlots) {
      daySlots = (apiByDate.get(dateKey) ?? []).sort((a, b) =>
        a.scheduledAt.localeCompare(b.scheduledAt)
      );
    } else {
      daySlots = [];
      for (const hour of FALLBACK_HOURS) {
        const utcDate = zonedWallClockToUtc(y, m, d, hour, 0, safeTz);
        if (utcDate.getTime() < minBookableMs) continue;
        if (isWatBlackout(utcDate)) continue;
        daySlots.push({
          time: `${String(hour).padStart(2, '0')}:00`,
          label: formatSlotTimeLabel(hour, 0),
          scheduledAt: utcDate.toISOString(),
          available: true,
          source: 'fallback',
        });
      }
    }

    if (daySlots.length > 0) {
      days.push({
        date: dateKey,
        weekday: meta.weekday,
        label: meta.label,
        shortLabel: meta.shortLabel,
        slots: daySlots,
      });
    }
  }

  return days;
}
