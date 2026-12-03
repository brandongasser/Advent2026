import { Color, ParsedInput } from "./parser";

export function distance(startColor: Color, endColor: Color): number {
  const dist = (('roygbv'.indexOf(endColor) + 6) - ('roygbv'.indexOf(startColor))) % 6;
  return dist === 0 ? 6 : dist;
}

export function solve(input: ParsedInput): number | string | undefined {
  let current: Color = 'r';
  let totalDistance = 0;

  for (let instruction of input) {
    totalDistance += distance(current, instruction);
    current = instruction;
  }

  return totalDistance;
}