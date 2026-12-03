export type ParsedInput = Color[];

export type Color = 'r' | 'o' | 'y' | 'g' | 'b' | 'v';

export function parse(input: string): ParsedInput {
  return input.split('') as Color[];
}