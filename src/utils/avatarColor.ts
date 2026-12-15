interface AvatarColorPair {
  background: string;
  text: string;
}

const AVATAR_COLOR_PAIRS: readonly AvatarColorPair[] = [
  { background: "#013A20", text: "#EDFAE6" },
  { background: "#163E01", text: "#C3D4B5" },
  { background: "#014E2B", text: "#C2DAC8" },
];

const hashStringToNumber = (value: string): number => {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) % 1_000_000_007;
  }
  return hash;
};

export const getAvatarColorPair = (researcherId: string): AvatarColorPair => {
  const index = hashStringToNumber(researcherId) % AVATAR_COLOR_PAIRS.length;
  return AVATAR_COLOR_PAIRS[index];
};
