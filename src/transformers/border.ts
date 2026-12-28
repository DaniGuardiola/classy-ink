import {
  BORDER_SIDES,
  isBorderSide,
  isBoxStyle,
  isColor,
} from "../data/index.ts";
import {
  kebabCaseToCamelCase,
  parseFragment,
  type Props,
  type UtilityTransformers,
} from "../shared.ts";

const ALL_SIDES = ["Top", "Right", "Bottom", "Left"] as const;
type Side = (typeof ALL_SIDES)[number];

function showSides(sides: readonly Side[], currentProps: Props): Props {
  const props: Props = { borderStyle: currentProps.borderStyle ?? "single" };
  for (const side of ALL_SIDES)
    props[`border${side}`] =
      sides.includes(side) || currentProps[`border${side}`] === true;
  return props;
}

function colorSides(
  sides: readonly (Side | "")[],
  color: string | undefined,
): Props | false {
  const props: Props = {};
  for (const side of sides) {
    if (color === "dim") props[`border${side}DimColor`] = true;
    else if (isColor(color))
      props[`border${side}Color`] = kebabCaseToCamelCase(color);
    else return false;
  }
  return props;
}

export const BORDER_TRANSFORMER_MAP: UtilityTransformers = {
  border: (value, currentProps) => {
    if (!value) return showSides(ALL_SIDES, currentProps);
    if (isBoxStyle(value)) return { borderStyle: kebabCaseToCamelCase(value) };

    const [side, sideValue] = parseFragment(value);
    if (!isBorderSide(side)) return colorSides([""], value);
    if (!sideValue) return showSides(BORDER_SIDES[side], currentProps);
    return colorSides(BORDER_SIDES[side], sideValue);
  },
};
