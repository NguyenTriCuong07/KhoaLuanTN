export const userRoles = ["admin", "manager", "requester"] as const;
export type UserRole = (typeof userRoles)[number];
