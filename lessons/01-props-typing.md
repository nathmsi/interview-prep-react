# Lesson 01 — Strict props & polymorphism

## Why it matters in interviews

You'll be asked to type components that wrap native elements or accept polymorphic `as` props (like Radix, Chakra, MUI). Shows mastery of **generics + JSX**.

## Polymorphic `as` pattern

```tsx
type TextProps<C extends ElementType = "span"> = {
  as?: C;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<C>, "as" | "children">;

function Text<C extends ElementType = "span">({ as, children, ...rest }: TextProps<C>) {
  const Component = as ?? "span";
  return <Component {...rest}>{children}</Component>;
}
```

Usage:

```tsx
<Text>Default span</Text>
<Text as="a" href="/about">Link</Text>  // href is required & typed
```

## Key types

- `ElementType` — any valid JSX element (string or component)
- `ComponentPropsWithoutRef<C>` — props of element C (no ref)
- `Omit<..., "as">` — avoid prop conflicts

## Common interview questions

- "Type a Button that can render as `button` or `a`."
- "Difference between `ComponentProps` and `ComponentPropsWithoutRef`?"
- "How does `forwardRef` change polymorphic typing?"

## Pitfalls

- Spreading `...rest` onto wrong element — props must match `as`.
- Forgetting default generic (`= "span"`).
- Using `any` for props — defeats the pattern.

## Before the exercise

Implement `Text` with default `"span"` and support for anchor props when `as="a"`.
