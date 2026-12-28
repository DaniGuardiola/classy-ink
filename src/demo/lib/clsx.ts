export function clsx(...classes: (string | false | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
