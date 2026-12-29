import type { ReactNode } from "react";

import { Box, Text } from "../../index.ts"; // "classy-ink"

export function DemoPageTitle({ children }: { children: string }): ReactNode {
  return (
    <Box class="border-b">
      <Text class="font-bold">{children}</Text>
    </Box>
  );
}
