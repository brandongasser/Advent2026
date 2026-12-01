import { ParsedInput } from "./parser";
import { group } from "../../../utils/general/general-utils";

export function solve(input: ParsedInput): number | string | undefined {
  const sortedIds = group(input.sort((a, b) => a - b)).sort((a, b) => b.length - a.length).map(g => g[0]);

  return sortedIds[0] * sortedIds[1] * sortedIds[2];
}