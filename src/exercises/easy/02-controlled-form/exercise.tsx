/**
 * EXERCISE easy/02 — Typed controlled form
 * Lesson: lessons/easy/02-controlled-form.md
 *
 * Goal: `LoginForm` with typed state and `onSubmit` callback.
 *
 * Fields: email (string), password (string)
 * - HTML5 validation (type email, required)
 * - `onSubmit` receives { email, password }
 * - button disabled when fields are empty
 */

export type LoginValues = {
  email: string;
  password: string;
};

export type LoginFormProps = {
  onSubmit: (values: LoginValues) => void;
};

export function LoginForm(_props: LoginFormProps) {
  throw new Error("TODO");
}
