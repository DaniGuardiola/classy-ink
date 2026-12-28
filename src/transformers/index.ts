import type { Props, UtilityTransformer } from "../shared.ts";
import { BASE_TRANSFORMER_MAP } from "./base.ts";
import { BORDER_TRANSFORMER_MAP } from "./border.ts";
import { FLEX_TRANSFORMER_MAP } from "./flex.ts";
import { TEXT_TRANSFORMER_MAP } from "./text.ts";

export const TRANSFORMERS: ReadonlyMap<string, UtilityTransformer | Props> =
  new Map(
    Object.entries({
      ...BASE_TRANSFORMER_MAP,
      ...BORDER_TRANSFORMER_MAP,
      ...FLEX_TRANSFORMER_MAP,
      ...TEXT_TRANSFORMER_MAP,
    }),
  );
