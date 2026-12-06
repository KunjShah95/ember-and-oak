/**
 * Service schedule + live status, always evaluated in Asia/Kolkata so a
 * visitor abroad still sees the restaurant's own clock.
 *
 * Mirrors HOURS in data.ts (Mon closed; Tue to Fri lunch 12 to 15:30, dinner 19 to 23;
 * Sat to Sun lunch 12 to 16, dinner 19 to 23:30).
 */

export const CONTACT = {
  phoneDisplay: "+91 90000 00000",
  phoneHref: "tel:+919000000000",
  whatsappHref:
    "https://wa.me/919000000000?text=" +
    encodeURIComponent("Hello Ember & Oak, I'd like to ask about a table."),
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Eros+Restaurant+VIP+Road+Ahmedabad",
  addressShort: "VIP Road, near Eros Restaurant",
  city: "Ahmedabad",
};

type Sitting = { name: "Lunch" | "Dinner"; open: number; close: number }; // minutes from midnight

const WEEKDAY: Sitting[] = [
  { name: "Lunch", open: 12 * 60, close: 15 * 60 + 30 },
  { name: "Dinner", open: 19 * 60, close: 23 * 60 },
];
const WEEKEND: Sitting[] = [
  { name: "Lunch", open: 12 * 60, close: 16 * 60 },
  { name: "Dinner", open: 19 * 60, close: 23 * 60 + 30 },
];

/** index 0 = Sunday, matching Date#getDay */
const SCHEDULE: Sitting[][] = [WEEKEND, [], WEEKDAY, WEEKDAY, WEEKDAY, WEEKDAY, WEEKEND];
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export type ServiceState = "open" | "closing-soon" | "between" | "closed";

export interface ServiceStatus {
  state: ServiceState;
  /** short line, e.g. "Open now · Dinner" */
  headline: string;
  /** supporting line, e.g. "Kitchen closes 11.00 pm" */
  detail: string;
  /** today's sittings, formatted for display */
  today: string;
}

export function fmtTime(mins: number) {
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const suffix = h24 >= 12 ? "pm" : "am";
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h}.${m.toString().padStart(2, "0")} ${suffix}`;
}

/** Current day-of-week and minutes in IST, independent of the visitor's timezone. */
function nowInKolkata(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "0";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const mins = (parseInt(get("hour"), 10) % 24) * 60 + parseInt(get("minute"), 10);
  return { day, mins };
}

const sittingsLine = (s: Sitting[]) =>
  s.length ? s.map((x) => `${fmtTime(x.open)} to ${fmtTime(x.close)}`).join(" · ") : "Closed";

export function getServiceStatus(date = new Date()): ServiceStatus {
  const { day, mins } = nowInKolkata(date);
  const today = SCHEDULE[day];
  const todayLine = sittingsLine(today);

  const current = today.find((s) => mins >= s.open && mins < s.close);
  if (current) {
    const left = current.close - mins;
    return left <= 45
      ? {
          state: "closing-soon",
          headline: `Last orders · ${current.name}`,
          detail: `Kitchen closes ${fmtTime(current.close)}`,
          today: todayLine,
        }
      : {
          state: "open",
          headline: `Open now · ${current.name}`,
          detail: `Kitchen closes ${fmtTime(current.close)}`,
          today: todayLine,
        };
  }

  const nextToday = today.find((s) => s.open > mins);
  if (nextToday) {
    return {
      state: "between",
      headline: `${nextToday.name} from ${fmtTime(nextToday.open)}`,
      detail: today.some((s) => s.close <= mins) ? "Fires are being reset" : "Opening later today",
      today: todayLine,
    };
  }

  // Find the next open day.
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const first = SCHEDULE[d][0];
    if (first) {
      const when = i === 1 ? "tomorrow" : DAY_NAMES[d];
      return {
        state: "closed",
        headline: day === 1 && i === 1 ? "Closed Mondays" : "Closed for the night",
        detail: `Opens ${when}, ${fmtTime(first.open)}`,
        today: todayLine,
      };
    }
  }
  return { state: "closed", headline: "Closed", detail: "", today: todayLine };
}
