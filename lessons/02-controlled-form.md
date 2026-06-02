# Lesson 02 — Typed controlled form

## Why it matters in interviews

Forms are universal. Interviewers check **controlled inputs**, typed submit handlers, and basic validation UX.

## Controlled component pattern

```tsx
const [email, setEmail] = useState("");

<input
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
```

React owns the state — the input is a **controlled** view of that state.

## Typed submit payload

```tsx
type LoginValues = { email: string; password: string };

type Props = {
  onSubmit: (values: LoginValues) => void;
};
```

Call `onSubmit` in `handleSubmit` after `preventDefault()`.

## Disable submit when invalid

Derive from state — don't duplicate validation logic:

```tsx
const disabled = email.trim() === "" || password.trim() === "";
```

## Common interview questions

- "Controlled vs uncontrolled inputs?"
- "How do you type form handlers in TypeScript?"
- "When use React Hook Form / Formik instead?"

## Pitfalls

- Forgetting `preventDefault()` — page reloads.
- Mismatch between label `htmlFor` and input `id` (breaks a11y tests).
- Storing password in state is OK for demos; mention security in interviews.

## Before the exercise

Build `LoginForm` with email/password, disabled button when empty, typed `onSubmit`.
