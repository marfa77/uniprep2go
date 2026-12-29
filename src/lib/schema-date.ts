/** Google asks for a time zone in article dates. We store days, so use noon UTC: the same day almost everywhere. */
export function schemaDateTime(day: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(day) ? `${day}T12:00:00+00:00` : day;
}
