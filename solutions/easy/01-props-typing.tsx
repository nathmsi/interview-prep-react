import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

export type TextProps<C extends ElementType = "span"> = {
  as?: C;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<C>, "as" | "children">;

export function Text<C extends ElementType = "span">({
  as,
  children,
  ...rest
}: TextProps<C>) {
  const Component = (as ?? "span") as ElementType;
  return <Component {...rest}>{children}</Component>;
}
