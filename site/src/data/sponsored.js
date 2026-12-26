// Sponsored roles: paid placement on the jobs board. A sponsored role is
// pinned to the top of every list it belongs in and carries a "Sponsored"
// label, there and on its own page. Nothing else about it changes: not its
// rating, not its kind, not which filters it matches.
//
// To sponsor a role, add a line with the role's id (the last part of its
// address, /jobs/j/<id>) and the last day it is pinned, then rebuild:
//   { id: 'ionq-1234567', until: '2027-01-31' },
// The line stops counting the day after `until`, and does nothing once the
// company closes the role. The daily jobs refresh never touches this file.
export const SPONSORED = [
];

const dayOf = (d) => (typeof d === 'string' ? d : new Date(d).toISOString().slice(0, 10));
// Tests put their own list on window.__qfsSponsored.
const entries = () => (typeof window !== 'undefined' && Array.isArray(window.__qfsSponsored) ? window.__qfsSponsored : SPONSORED);

// sponsoredIds(list, today) -> Set of role ids that are sponsored on that day.
export function sponsoredIds(list = entries(), today = new Date()) {
  const day = dayOf(today);
  return new Set(list.filter((s) => s && s.id && /^\d{4}-\d{2}-\d{2}$/.test(s.until || '') && s.until >= day).map((s) => s.id));
}
export const isSponsored = (job, ids = sponsoredIds()) => ids.has(job.id);

// pinSponsored(jobs) -> the same roles, sponsored ones first, each group in its original order.
export function pinSponsored(jobs, ids = sponsoredIds()) {
  if (!ids.size) return jobs;
  return [...jobs.filter((j) => ids.has(j.id)), ...jobs.filter((j) => !ids.has(j.id))];
}
