import { parseFragment, type Props } from "../shared.ts";
import { TRANSFORMERS } from "../transformers/index.ts";

function utilityToInkProps(utility: string, currentProps: Props) {
  const [name, value] = parseFragment(utility);
  const transformer = TRANSFORMERS.get(name);
  if (typeof transformer === "function")
    return transformer(value, currentProps);
  return value === undefined && transformer;
}

/**
 * Ink knows that `ml-1` is more specific than `mx-2`, but it has no props for
 * the horizontal or vertical borders. `border-x-red` sets the left and right
 * colors, so it has to go before `border-l-blue`.
 */
function isAxisBorder(utility: string) {
  return /^border-[xy]-/.test(utility);
}

export function compileClass(className: string): Props {
  const props: Props = {};
  const utilities = className
    .split(/\s+/)
    .filter(Boolean)
    .toSorted((a, b) => Number(isAxisBorder(b)) - Number(isAxisBorder(a)));
  for (const utility of utilities) {
    const utilityProps = utilityToInkProps(utility, props);
    if (!utilityProps || typeof utilityProps === "string") {
      const reason = utilityProps ? `: ${utilityProps}` : "";
      throw new Error(
        `Invalid class "${utility}" in ${JSON.stringify(className)}${reason}`,
      );
    }
    Object.assign(props, utilityProps);
  }
  return props;
}
