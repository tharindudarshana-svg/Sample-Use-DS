/**
 * Tiny classnames joiner — avoids pulling in a `clsx` dependency for
 * one-liners. Accepts `unknown` (not just `string | false | null |
 * undefined`) so call sites can write `someReactNodeProp && styles.x`
 * directly — `ReactNode`-typed props widen falsy `&&` guards to include
 * `0`/`NaN`, which a narrower parameter type would reject at compile time
 * even though it's a valid falsy runtime value here.
 */
export function cx(...parts: unknown[]): string {
  return parts.filter((p): p is string => typeof p === 'string' && p.length > 0).join(' ');
}
