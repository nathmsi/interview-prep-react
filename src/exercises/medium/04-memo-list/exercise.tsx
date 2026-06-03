/**
 * EXERCISE medium/04 — Optimized list
 * Lesson: lessons/medium/04-memo-list.md
 *
 * Goal: `UserList` with memoized `UserRow`.
 *
 * - props: users: { id: string; name: string }[], onSelect(id)
 * - UserRow should not re-render if same user (memo + stable callback pattern)
 *
 * Also export `userRowRenderCount` for tests (module-level counter on UserRow)
 */

import { memo, useCallback, type ReactNode } from "react";

export let userRowRenderCount = 0;

export type User = { id: string; name: string };

export type UserListProps = {
  users: User[];
  onSelect: (id: string) => void;
};

export const UserRow = memo(function UserRow(_props: {
  user: User;
  onSelect: (id: string) => void;
}): ReactNode {
  throw new Error("TODO");
});

export function UserList(_props: UserListProps) {
  throw new Error("TODO");
}

export function resetUserRowRenderCount() {
  userRowRenderCount = 0;
}
