import { describe, it } from "node:test";
import { Color } from "./parser";
import { solve } from "./solution";
import { equal } from "node:assert";

describe('Day 2 Part 2 Solution', () => {

  describe('solve', () => {

    it('should return the correct answer for the test input', () => {
      const testInput: Color[] = ['r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v', 'r', 'o', 'y', 'g', 'b', 'v'];

      const expectedAnswer = 103;
      const actualAnswer = solve(testInput);

      equal(expectedAnswer, actualAnswer);
    });

  });

});