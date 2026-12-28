import { Text as InkText } from "ink";
import type { ComponentProps, ReactNode } from "react";

import { useClassyInk } from "../lib/useClassyInk.ts";

export type TextProps = ComponentProps<typeof InkText> & {
  class?: string | undefined;
};

export function Text({ class: className, ...props }: TextProps): ReactNode {
  return <InkText {...useClassyInk(className)} {...props} />;
}
