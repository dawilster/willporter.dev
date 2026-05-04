import type { MDXComponents } from "mdx/types";
import { Figure } from "@/app/_components/figure";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    Figure,
  };
}
