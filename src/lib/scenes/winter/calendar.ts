/**
 * When Snowdrift is on offer. Like Pumpkin Hollow it is a
 * Limited-time Scene, but a simpler one: every snow person is out from the
 * first day, with no Unlock Days and no Newcomers. For its last week the
 * menus count down the days it has left, as the Hollow's did. Days are
 * local calendar days as `YYYY-MM-DD` (`halloween/calendar.ts` says why).
 *
 * Bringing it back another year is a matter of the dates below.
 */

/** The first day the square is open. */
export const OPENS = "2026-12-08";
/** The last day it is open, to the end of the day. It is gone the day after. */
export const LAST_DAY = "2027-01-15";
/** How many days before it goes the menus start counting down. */
export const COUNTDOWN_DAYS = 7;

export function isOpen(day: string | null): boolean {
  return day !== null && day >= OPENS && day <= LAST_DAY;
}

/**
 * How many days the square has left, counting today: 7 a week before it
 * goes, 1 on its last day. Null while it is closed, the date is unknown, or
 * it has more than a week to run.
 */
export function daysLeft(day: string | null): number | null {
  if (day === null || !isOpen(day)) return null;
  const utc = (key: string) => {
    const [y, m, d] = key.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  const left = Math.round((utc(LAST_DAY) - utc(day)) / 86_400_000) + 1;
  return left <= COUNTDOWN_DAYS ? left : null;
}
