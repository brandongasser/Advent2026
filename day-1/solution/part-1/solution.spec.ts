import { describe } from "node:test";
import { solve } from "./solution";
import { equal } from "node:assert";

describe('Day 1 Part 1 Solution', () => {

  describe('solve', () => {

    describe('should return the correct answer for sample input', () => {
      const sampleInput = [57, 57, 55, 57, 76, 78, 57, 45, 43, 78, 43, 76, 43, 78, 57, 45, 57, 76, 43, 43, 76];
      const expectedAnswer = 186276;
      const actualAnswer = solve(sampleInput);

      equal(expectedAnswer, actualAnswer);
    });
    
  });

});