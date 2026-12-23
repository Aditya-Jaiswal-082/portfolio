// Resistance past an edge: the further you pull, the less it gives.
export const rubber = (value, min, max, give = 0.35) => {
  if (value < min) return min - (1 - 1 / ((min - value) * 0.9 + 1)) * give;
  if (value > max) return max + (1 - 1 / ((value - max) * 0.9 + 1)) * give;
  return value;
};
