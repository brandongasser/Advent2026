export type ParsedInput = number[];

export function parse(input: string): ParsedInput {
  return input.split('\n').map(x => +x);
}