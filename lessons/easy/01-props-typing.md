# Lesson 01 — Strict props & polymorphic components

> **Level:** Easy  
> **Exercise:** `src/exercises/easy/01-props-typing/`

## What you will learn

- Type React **props**
- Use `ElementType`, `ComponentPropsWithoutRef`, `Omit`
- The **`as`** pattern (render `<Text>` as `span`, `a`, `p`, etc.)

---

## The basics

### Props = component contract

```tsx
type ButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

function Button({ label, onClick, disabled = false }: ButtonProps) {
  return (
    <button disabled={disabled} onClick={onClick}>
      {label}
    </button>
  );
}
```

### `children`

```tsx
import type { ReactNode } from "react";

type CardProps = { title: string; children: ReactNode };
```

`ReactNode` = anything React can render.

### Polymorphic `as` (Radix-style)

```tsx
<Text>Default span</Text>
<Text as="a" href="/contact">Link</Text>
```

When `as="a"`, you need `href`, `target`, etc. — anchor props, not span props.

### Key types

| Type | Role |
|------|------|
| `ElementType` | `"div"` or a React component |
| `ComponentPropsWithoutRef<C>` | Props of element `C` (no `ref`) |
| `Omit<…, "as">` | Avoid name clashes |

### Pattern

```tsx
type TextProps<C extends ElementType = "span"> = {
  as?: C;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<C>, "as" | "children">;

function Text<C extends ElementType = "span">({
  as,
  children,
  ...rest
}: TextProps<C>) {
  const Component = as ?? "span";
  return <Component {...rest}>{children}</Component>;
}
```

- `C` = chosen element type
- `= "span"` = default when `as` is omitted
- `...rest` on the right element → `href` only typed when `as="a"`

---

## In interviews

- “Button as `<button>` or `<a>`?” → same `as` pattern
- `ComponentProps` vs `ComponentPropsWithoutRef`? → Avoid ref conflicts with `forwardRef`

---

## Pitfalls

- `any` on props — loses polymorphism
- Missing `as ?? "span"`
- Spreading `rest` onto the wrong element

---

## Do the exercise

Implement `Text` in `src/exercises/easy/01-props-typing/`.
