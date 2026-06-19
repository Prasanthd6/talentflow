// Generate URL-safe slug from organization name
export const generateSlug = (name: string): string => {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);

  const suffix = Math.random().toString(36).slice(2, 8);
  return `${base || 'org'}-${suffix}`;
};

// Strip sensitive fields from user document for API responses
export const formatUserResponse = (user: {
  _id: unknown;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  avatar?: string;
  organizationId: unknown;
}) => ({
  id: String(user._id),
  email: user.email,
  firstName: user.firstName,
  lastName: user.lastName,
  role: user.role,
  avatar: user.avatar,
  organizationId: String(user.organizationId),
});
