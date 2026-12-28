import { Box as InkBox } from "ink";
import type { ComponentProps, ReactNode } from "react";

import { useClassyInk } from "../lib/useClassyInk.ts";

export type BoxProps = ComponentProps<typeof InkBox> & {
  class?: string | undefined;
};

export function Box({ class: className, ...props }: BoxProps): ReactNode {
  return <InkBox {...useClassyInk(className)} {...props} />;
}
