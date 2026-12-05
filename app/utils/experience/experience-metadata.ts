export const EXPERIENCE_TYPE_LABELS: Record<string, string> = {
  'professional': 'Professional Role',
  'leadership': 'Leadership & Community',
  'open-source': 'Open Source',
  'freelance': 'Freelance',
  'internship': 'Internship',
  'academic': 'Academic',
  'technical-engagement': 'Technical Engagement',
};

export const EMPLOYMENT_TYPE_LABELS: Record<string, string> = {
  'full-time': 'Full-Time',
  'part-time': 'Part-Time',
  'contract': 'Contract',
  'internship': 'Internship',
  'freelance': 'Freelance',
  'volunteer': 'Volunteer',
  'community': 'Community Initiative',
  'academic': 'Academic',
  'other': 'Other',
};

export const WORK_MODE_LABELS: Record<string, string> = {
  'onsite': 'On-site',
  'remote': 'Remote',
  'hybrid': 'Hybrid',
  'not-applicable': '',
};

export function formatExperienceType(type?: string): string {
  return (type && EXPERIENCE_TYPE_LABELS[type]) || 'Experience';
}

export function formatEmploymentType(type?: string): string {
  return (type && EMPLOYMENT_TYPE_LABELS[type]) || '';
}

export function formatWorkMode(mode?: string): string {
  return (mode && WORK_MODE_LABELS[mode]) || '';
}
