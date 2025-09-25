// tests/pokemonChain.test.js
import { findLongestChain, pokemonList } from "../src/pokemonChain.js";

describe("Pokemon chain finder", () => {
  it("should return a non-empty sequence", () => {
    const chain = findLongestChain(pokemonList);
    expect(chain.length).toBeGreaterThan(0);
  });

  it("should not repeat Pokemon names in the chain", () => {
    const chain = findLongestChain(pokemonList);
    const unique = new Set(chain);
    expect(unique.size).toBe(chain.length);
  });

  it("each name should follow the last letter rule", () => {
    const chain = findLongestChain(pokemonList);
    for (let i = 0; i < chain.length - 1; i++) {
      const lastChar = chain[i].at(-1).toLowerCase();
      const firstChar = chain[i + 1].at(0).toLowerCase();
      expect(lastChar).toBe(firstChar);
    }
  });

  it("should return the longest possible chain deterministically", () => {
  const chain = findLongestChain(pokemonList);
  expect(chain.length).toBe(18); // known longest chain for this dataset
});

});
