import { describe, it } from "node:test";
import { parse } from "./parser";
import { deepEqual } from "node:assert";

describe('Day 2 Part 1 Parser', () => {

  describe('parse', () => {
    
    it('should parse the input', () => {
      const testInput = 'obbvb';

      const expectedOutput = ['o', 'b', 'b', 'v', 'b'];
      const actualOutput = parse(testInput);

      deepEqual(expectedOutput, actualOutput);
    });

  });

});