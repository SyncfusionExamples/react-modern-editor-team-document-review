export interface TeamMember {
  id: string;
  name: string;
  color: string;
  // Lets the same object serve as the collaboration, comment, track changes and version history user.
  [key: string]: string;
}

/** The reviewers in this sample. Colors are dark enough for white initials. */
export const TEAM: TeamMember[] = [
  { id: 'anika', name: 'Anika', color: '#4F46E5' },
  { id: 'priya', name: 'Priya', color: '#00796B' },
  { id: 'marco', name: 'Marco', color: '#C2410C' },
  { id: 'lena', name: 'Lena', color: '#BE185D' }
];

export const initials = (name: string): string =>
  name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase();
