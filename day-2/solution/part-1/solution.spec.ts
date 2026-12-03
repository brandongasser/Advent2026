import { describe, it } from "node:test";
import { distance, solve } from "./solution";
import { equal } from "node:assert";
import { Color } from "./parser";

describe('Day 2 Part 1 Solution', () => {

  describe('distance', () => {
    
    it('should return the distance for a later color', () => {
      const expectedAnswer = 4;
      const actualAnswer = distance('o', 'v');

      equal(expectedAnswer, actualAnswer);
    });

    it('should return the distance for an earlier color', () => {
      const expectedAnswer = 3;
      const actualAnswer = distance('b', 'o');

      equal(expectedAnswer, actualAnswer);
    });

    it('should return the distance for the same color', () => {
      const expectedAnswer = 6;
      const actualAnswer = distance('g', 'g');

      equal(expectedAnswer, actualAnswer);
    });

  });

  describe('solve', () => {

    it('should solve the test input', () => {
      const testInput: Color[] = ['o', 'b', 'b', 'v', 'b'];

      const expectedAnswer = 16;
      const actualAnswer = solve(testInput);

      equal(expectedAnswer, actualAnswer);
    });

  });

});