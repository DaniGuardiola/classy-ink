import { parseFragment, type Props } from "../shared.ts";
import { TRANSFORMERS } from "../transformers/index.ts";

function utilityToInkProps(utility: string, currentProps: Props) {
  const [name, value] = parseFragment(utility);
  const transformer = TRANSFORMERS.get(name);
  if (typeof transformer === "function")
    return transformer(value, currentProps);
  return value === undefined && transformer;
}

export function compileClass(className: string): Props {
  const props: Props = {};
  const utilities = className.split(/\s+/).filter(Boolean).sort();
  for (const utility of utilities) {
    const utilityProps = utilityToInkProps(utility, props);
    if (!utilityProps)
      throw new Error(
        `Invalid class "${utility}" in ${JSON.stringify(className)}`,
      );
    Object.assign(props, utilityProps);
  }
  return props;
}
