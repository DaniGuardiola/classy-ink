import type { BoxProps, TextProps } from "ink";

import {
  isColor,
  SPATIAL_VALUES,
  SPATIAL_VALUES_MAP,
  type SpatialValueOutput,
} from "./data/index.ts";

// types
// -----

type Mutable<T> = {
  -readonly [Value in keyof T]: T[Value];
};

export type Props = Mutable<BoxProps & TextProps>;

export type UtilityData = readonly [head: string, rest: string | undefined];

/** The Ink props, or `false` or a string with the reason if the value is invalid. */
export type UtilityResult = Props | string | false;
export type UtilityTransformer = (
  value: string | undefined,
  currentProps: Props,
) => UtilityResult;
export type UtilityTransformers = Record<string, UtilityTransformer | Props>;

// parsing
// -------

/** Splits `gap-x-2` into `gap` and `x-2`. */
export function parseFragment(fragment: string): UtilityData {
  const [, head, rest] = fragment.match(/^(-?[a-z]+)-(.+)$/) ?? [];
  return head ? [head, rest] : [fragment, undefined];
}

const ARBITRARY_VALUE_REGEXP = /^\[(?<value>.*)\]$/;
export function parseArbitraryValue(rawValue: string): string | false {
  const match = rawValue.match(ARBITRARY_VALUE_REGEXP);
  if (!match || !match.groups) return false;
  const { value } = match.groups;
  if (!value) return false;
  return value;
}

// https://stackoverflow.com/a/32229831
function withMaxDecimalPlaces(value: number, decimalPlaces: number) {
  return String(Number(value.toFixed(decimalPlaces)));
}

const FRACTIONAL_VALUE_REGEXP =
  /^(?<numerator>\d{1,2})\/(?<denominator>\d{1,2})$/;
export function parseFractionalValue(value: string): string | false {
  const match = value.match(FRACTIONAL_VALUE_REGEXP);
  if (!match || !match.groups) return false;
  const { numerator, denominator } = match.groups;
  if (!numerator || !denominator) return false;

  const num = Number(numerator);
  const den = Number(denominator);

  if (num === 0) return false; // equivalent to 0
  if (num === den) return false; // equivalent to 1
  if (den === 0) return false; // impossible
  if (den === 1) return false; // equivalent to a whole number
  if (num > den) return false; // improper

  return withMaxDecimalPlaces((num / den) * 100, 6);
}

const PERCENTAGE_VALUE_REGEXP = /^(?<value>\d{1,6}(?:\.\d+)?)%$/;
export function parsePercentageValue(value: string): string | false {
  const match = value.match(PERCENTAGE_VALUE_REGEXP);
  if (!match || !match.groups) return false;
  const { value: percentage } = match.groups;
  if (!percentage) return false;

  const per = Number(percentage);
  if (per < 0) return false;

  return withMaxDecimalPlaces(per, 6);
}

// transformer utils
// -----------------

type KebabCaseToCamelCase<S extends string> = S extends `${infer T}-${infer U}`
  ? `${T}${Capitalize<KebabCaseToCamelCase<U>>}`
  : S;

export function kebabCaseToCamelCase<S extends string>(
  s: S,
): KebabCaseToCamelCase<S> {
  return s.replace(/-([a-z])/g, (_, letter: string) =>
    letter.toUpperCase(),
  ) as KebabCaseToCamelCase<S>;
}

const HEX_COLOR_REGEXP = /^#(?:[\da-f]{3}){1,2}$/i;
export function parseColor(value: string | undefined): string | false {
  if (!value) return false;
  if (isColor(value)) return kebabCaseToCamelCase(value);
  const arbitraryValue = parseArbitraryValue(value);
  return (
    arbitraryValue && HEX_COLOR_REGEXP.test(arbitraryValue) && arbitraryValue
  );
}

const DEFAULT_MAX_NUMERIC_VALUE = 99999;

type NumericValueOptions = {
  maxValue?: number;
  allowNegative?: boolean;
};

function isValidNumericValue(
  value: number,
  {
    maxValue = DEFAULT_MAX_NUMERIC_VALUE,
    allowNegative = false,
  }: NumericValueOptions = {},
) {
  return (
    Number.isSafeInteger(value) &&
    (allowNegative || value >= 0) &&
    value <= maxValue
  );
}

export type NumericTransformerOptions = NumericValueOptions & {
  negate?: boolean;
  defaultValue?: number;
  fallbackFn?: (
    property: string,
    value: string,
    currentProps: Props,
  ) => UtilityResult;
};

export function numericTransformer(
  property: keyof Props,
  {
    maxValue = DEFAULT_MAX_NUMERIC_VALUE,
    allowNegative = false,
    negate = false,
    defaultValue,
    fallbackFn,
  }: NumericTransformerOptions = {},
): UtilityTransformer {
  return (value, currentProps) => {
    if (!value) {
      if (defaultValue === undefined) return false;
      return { [property]: defaultValue };
    }

    function isValid(number: number) {
      return isValidNumericValue(number, { maxValue, allowNegative });
    }

    let numericValue = Number(value);
    if (!isValid(numericValue)) {
      const arbitraryValue = parseArbitraryValue(value);
      // try parsing arbitrary value syntax
      numericValue = Number(arbitraryValue);
      if (arbitraryValue === false || !isValid(numericValue)) {
        if (fallbackFn)
          return fallbackFn(
            property,
            arbitraryValue === false ? value : arbitraryValue,
            currentProps,
          );
        return false;
      }
    }

    return { [property]: negate ? 0 - numericValue : numericValue };
  };
}

export function percentageFallback(
  property: string,
  value: string,
): Props | false {
  let percentage = parseFractionalValue(value);
  if (!percentage) percentage = parsePercentageValue(value);
  if (!percentage) {
    if (value === "full") percentage = "100";
    else return false;
  }
  return { [property]: `${percentage}%` };
}

export function spatialTransformers(
  utility: string,
  createTransformer: (spatialValue?: SpatialValueOutput) => UtilityTransformer,
): UtilityTransformers {
  const transformers: UtilityTransformers = {
    [utility]: createTransformer(),
  };
  SPATIAL_VALUES.forEach((spatialValue) => {
    transformers[`${utility}${spatialValue}`] = createTransformer(
      SPATIAL_VALUES_MAP[spatialValue],
    );
  });
  return transformers;
}
