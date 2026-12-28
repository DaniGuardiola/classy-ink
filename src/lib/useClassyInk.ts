import type { Props } from "../shared.ts";
import { compileClass } from "./compile-class.ts";

const MAX_CACHE_SIZE = 500;
const cache = new Map<string, Readonly<Props>>();

export function useClassyInk(className?: string): Readonly<Props> {
  if (!className) return {};

  let props = cache.get(className);
  if (!props) {
    props = Object.freeze(compileClass(className));
    // Classes with changing values, like `w-${width}`, would grow it forever.
    if (cache.size === MAX_CACHE_SIZE) cache.clear();
    cache.set(className, props);
  }
  return props;
}
