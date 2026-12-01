import { deepEqual } from "node:assert";
import { describe, it } from "node:test";
import { parse } from "./parser";

describe('Day 1 Part 1 Parser', () => {

  describe('parse', () => {

    it('should parse the input correctly', () => {
      const testInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;
      const expectedOuptput = [57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76];
      const actualOutput = parse(testInput);

      deepEqual(actualOutput, expectedOuptput);
    });
  
  });

});