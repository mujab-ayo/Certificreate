/** Rearranged as text because `Date` can shift the day by time zone. */
export function formatDate(isoDate: string): string {
  return isoDate.replace(/^(\d{4})-(\d{2})-(\d{2})$/, "$2/$3/$1");
}
