import { group } from "../../../utils/general/general-utils";
import { ParsedInput } from "./parser";

export function solve(input: ParsedInput): number | string | undefined {
  const sortedIds = group(input.sort((a, b) => a - b)).sort((a, b) => b.length - a.length).map(g => g[0]);

  return sortedIds.slice(sortedIds.length - 3).reduce((a, b) => a * b);
}