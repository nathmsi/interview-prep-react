/**
 * EXERCISE easy/01 — Strict props & polymorphism
 * Lesson: lessons/easy/01-props-typing.md
 *
 * Goal: polymorphic `Text` component (as prop) with strict typing.
 *
 * - `as?: C` where C extends React.ElementType (default "span")
 * - target element props + `children`
 *
 * Example: <Text as="a" href="/x">link</Text>
 */

import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

export type TextProps<C extends ElementType = "span"> = {
  as?: C;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<C>, "as" | "children">;

export function Text<C extends ElementType = "span">(_props: TextProps<C>) {
  throw new Error("TODO");
}
