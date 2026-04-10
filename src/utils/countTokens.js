const TOKEN_RATIO = 4;

export function countTokens(text) {
  return Math.ceil(text.length / TOKEN_RATIO);
}