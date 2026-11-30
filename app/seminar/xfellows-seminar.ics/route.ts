import { upcomingSeminar } from "../upcoming-seminar";

export const dynamic = "force-static";

function calendarDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function calendarText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/[;,]/g, "\\$&");
}

export function GET() {
  const startsAt = new Date(upcomingSeminar.startsAt);
  const endsAt = new Date(startsAt.getTime() + upcomingSeminar.durationMinutes * 60_000);

  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//XFELLOWs//Seminar Series//EN",
    "BEGIN:VEVENT",
    `UID:${calendarDate(startsAt)}@x-fellows.com`,
    `DTSTAMP:${calendarDate(new Date())}`,
    `DTSTART:${calendarDate(startsAt)}`,
    `DTEND:${calendarDate(endsAt)}`,
    `SUMMARY:${calendarText(upcomingSeminar.title)}`,
    `DESCRIPTION:${calendarText(`XFELLOWs seminar with ${upcomingSeminar.speaker}.`)}`,
    `URL:${upcomingSeminar.zoomLink}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");

  return new Response(calendar, {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
