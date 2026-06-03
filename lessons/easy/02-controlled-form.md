# Lesson 02 — Controlled form

> **Level:** Easy  
> **Exercise:** `src/exercises/easy/02-controlled-form/`

## What you will learn

- **Controlled components**: value comes from React state
- `useState`, `onChange`, `onSubmit`
- Type fields and validation errors

---

## The basics

### Controlled vs uncontrolled

| | Controlled | Uncontrolled |
|---|------------|--------------|
| Source of truth | `useState` | DOM (`ref`) |
| Input value | `value={state}` | `defaultValue` or ref |
| Interviews | Preferred for complex forms | Files, legacy |

```tsx
const [email, setEmail] = useState("");

<input
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

React **owns** the input: typing updates state, state updates the display.

### Why it matters

- Live validation
- Disable submit when invalid
- Easy reset: `setEmail("")`

### Submit

```tsx
function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  // send email + password
}
```

### Typing events

```tsx
onChange={(e: React.ChangeEvent<HTMLInputElement>) => …}
```

Or let TypeScript infer from JSX.

### Errors

```tsx
type FormState = {
  email: string;
  error: string | null;
};
```

Show `error` under the field — classic interview pattern.

---

## In interviews

- “Controlled vs uncontrolled?”
- “Validate before submit?” → state + `disabled={!isValid}`

---

## Pitfalls

- Forgetting `e.preventDefault()`
- `value` without `onChange` → read-only input warning
- Mixing state and `defaultValue` on the same field

---

## Do the exercise

Typed login form → `src/exercises/easy/02-controlled-form/`.
