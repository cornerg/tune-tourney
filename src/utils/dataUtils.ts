import type { User } from "../models/types/tables.ts";

export function findUser(
  id: string | null | undefined,
  allUsers: User[] | null | undefined,
) {
  return allUsers?.find((user) => user.id === id) ?? null;
}
