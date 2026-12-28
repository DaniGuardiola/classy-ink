import {
  isOverflowDimention,
  isOverflowValue,
  isSizeDimention,
  OVERFLOW_DIMENTIONS_MAP,
  SIZE_DIMENTIONS_MAP,
} from "../data/index.ts";
import {
  numericTransformer,
  parseFragment,
  percentageFallback,
  spatialTransformers,
  type UtilityTransformer,
  type UtilityTransformers,
} from "../shared.ts";

function rejectPercentage(property: string, value: string) {
  return (
    percentageFallback(property, value) &&
    `Ink only supports numbers for ${property}, not percentages`
  );
}

function sizeLimitTransformer(limit: "min" | "max"): UtilityTransformer {
  return (value, currentProps) => {
    if (!value) return false;
    const [dimention, dimentionValue] = parseFragment(value);
    if (!isSizeDimention(dimention)) return false;
    return numericTransformer(`${limit}${SIZE_DIMENTIONS_MAP[dimention]}`, {
      fallbackFn: dimention === "w" ? rejectPercentage : percentageFallback,
    })(dimentionValue, currentProps);
  };
}

export const BASE_TRANSFORMER_MAP: UtilityTransformers = {
  // display
  hidden: { display: "none" },

  // position
  absolute: { position: "absolute" },
  relative: { position: "relative" },
  static: { position: "static" },

  // margin
  ...spatialTransformers("m", (spatialValue) =>
    numericTransformer(`margin${spatialValue ?? ""}`, { allowNegative: true }),
  ),
  ...spatialTransformers("-m", (spatialValue) =>
    numericTransformer(`margin${spatialValue ?? ""}`, { negate: true }),
  ),

  // padding
  ...spatialTransformers("p", (spatialValue) =>
    numericTransformer(`padding${spatialValue ?? ""}`, { allowNegative: true }),
  ),

  // size
  w: numericTransformer("width", { fallbackFn: percentageFallback }),
  h: numericTransformer("height", { fallbackFn: percentageFallback }),
  min: sizeLimitTransformer("min"),
  max: sizeLimitTransformer("max"),

  // overflow
  overflow: (value) => {
    if (isOverflowValue(value)) return { overflow: value };
    if (!value) return false;
    const [dimention, dimentionValue] = parseFragment(value);
    if (isOverflowDimention(dimention) && isOverflowValue(dimentionValue))
      return {
        [`overflow${OVERFLOW_DIMENTIONS_MAP[dimention]}`]: dimentionValue,
      };
    return false;
  },
};
