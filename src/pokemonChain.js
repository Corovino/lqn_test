
// --- Helpers ---
export const normalize = (name) => name.toLowerCase().trim();
export const firstChar = (name) => normalize(name).at(0);
export const lastChar = (name) => normalize(name).at(-1);
export const canFollow = (a, b) => lastChar(a) === firstChar(b);

// --- Graph builder ---
export const buildGraph = (names) =>
  names.map((name, i) => ({
    name,
    index: i,
    next: names
      .map((candidate, j) => ({ candidate, j }))
      .filter(({ candidate, j }) => i !== j && canFollow(name, candidate))
      .map(({ j }) => j),
  }));

// --- DFS with memoization and bitmask visited ---
const dfs = (graph, currentIdx, visitedMask, memo) => {
  const key = `${currentIdx},${visitedMask}`;
  if (memo.has(key)) return memo.get(key);

  const { name, next } = graph[currentIdx];
  let bestPath = [name];

  for (const nxt of next) {
    if (!(visitedMask & (1 << nxt))) {
      const result = dfs(graph, nxt, visitedMask | (1 << nxt), memo);
      if (result.length + 1 > bestPath.length) {
        bestPath = [name, ...result];
      }
    }
  }

  memo.set(key, bestPath);
  return bestPath;
};

// --- Public API ---
export const findLongestChain = (names) => {
  const graph = buildGraph(names);
  let longest = [];

  for (let i = 0; i < graph.length; i++) {
    const chain = dfs(graph, i, 1 << i, new Map());
    if (chain.length > longest.length) {
      longest = chain;
    }
  }
  return longest;
};

// --- Pokémon list ---
export const pokemonList = [
  "audino","bagon","baltoy","banette","bidoof","braviary","bronzor","carracosta",
  "charmeleon","cresselia","croagunk","darmanitan","deino","emboar","emolga","exeggcute",
  "gabite","girafarig","gulpin","haxorus","heatmor","heatran","ivysaur","jellicent","jumpluff",
  "kangaskhan","kricketune","landorus","ledyba","loudred","lumineon","lunatone","machamp",
  "magnezone","mamoswine","nosepass","petilil","pidgeotto","pikachu","pinsir","poliwrath",
  "poochyena","porygon2","porygonz","registeel","relicanth","remoraid","rufflet","sableye",
  "scolipede","scrafty","seaking","sealeo","silcoon","simisear","snivy","snorlax","spoink",
  "starly","tirtouga","trapinch","treecko","tyrogue","vigoroth","vulpix","wailord","wartortle",
  "whismur","wingull","yamask"
];

// If run directly
if (import.meta.main) {
  const result = findLongestChain(pokemonList);
  console.log("Longest chain length:", result.length);
  console.log("Sequence:", result.join(" → "));
}
