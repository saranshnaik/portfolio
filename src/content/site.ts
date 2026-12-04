// Static content that isn't in the database (the DB schema has no columns for it, and
// migrate.ts only creates missing tables, so new columns would break existing databases).
// Edit here and rebuild. Source: resumes/Saransh_Resume_Nov26.pdf.

// Shown as a badge in the hero and in the contact section. Set `open: false` to hide it.
export const availability = {
  open: true,
  badge: 'Open to SDE & AI/ML roles',
  badgeDetail: 'Graduating 2027', // hidden on narrow phones so the badge stays on one line
  pitch:
    "I'm actively looking for software engineering and AI/ML roles, starting after I graduate in May 2027. If you're hiring, or know a team that needs someone who builds systems end to end, I'd love to talk.",
};
