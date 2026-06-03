import { memo, useCallback, type ReactNode } from "react";

export let userRowRenderCount = 0;

export type User = { id: string; name: string };

export type UserListProps = {
  users: User[];
  onSelect: (id: string) => void;
};

export const UserRow = memo(function UserRow({
  user,
  onSelect,
}: {
  user: User;
  onSelect: (id: string) => void;
}): ReactNode {
  userRowRenderCount += 1;
  return (
    <button type="button" onClick={() => onSelect(user.id)}>
      {user.name}
    </button>
  );
});

export function UserList({ users, onSelect }: UserListProps) {
  const handleSelect = useCallback((id: string) => onSelect(id), [onSelect]);

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          <UserRow user={user} onSelect={handleSelect} />
        </li>
      ))}
    </ul>
  );
}

export function resetUserRowRenderCount() {
  userRowRenderCount = 0;
}
