import { Text as InkText } from "ink";
import type { ComponentProps, JSX } from "react";

import { useClassyInk } from "../lib/useClassyInk.ts";

export type TextProps = ComponentProps<typeof InkText> & {
  class?: string | undefined;
};

export function Text({ class: className, ...props }: TextProps): JSX.Element {
  return <InkText {...useClassyInk(className)} {...props} />;
}
