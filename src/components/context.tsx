import { type Context, createContext, useContext } from "react";

import type { LruCache } from "../lib/create-lru-cache.ts";
import type { Props } from "../shared.ts";

type ClassyInkContextValue = {
  cache?: LruCache<string, Props> | undefined;
};

export const ClassyInkContext: Context<ClassyInkContextValue | undefined> =
  createContext<ClassyInkContextValue | undefined>(undefined);

export function useClassyInkContext(): Partial<ClassyInkContextValue> {
  return useContext(ClassyInkContext) ?? {};
}
