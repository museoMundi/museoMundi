import type { ElementType, ComponentPropsWithoutRef } from "react";

type Props<T extends ElementType> = { as?: T; html: string } & Omit<ComponentPropsWithoutRef<T>, "children" | "dangerouslySetInnerHTML">;

/**
 * Texto de los diccionarios con énfasis en línea (<em>). Solo para cadenas nuestras, nunca para contenido de usuarios.
 */
export function Rich<T extends ElementType = "span">({ as, html, ...rest }: Props<T>) {
  const Tag = (as ?? "span") as ElementType;
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: html }} />;
}
