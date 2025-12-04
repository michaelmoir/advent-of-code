import { getRotations, normalizePosition } from './utils.js';

function countLandingsOnZero(rotations) {
  let position = 50;
  let zeroCount = 0;

  for (const { direction, distance } of rotations) {
    if (direction === 'R') {
      position = (position + distance) % 100;
    } else {
      position = normalizePosition(position - distance);
    }

    if (position === 0) {
      zeroCount += 1;
    }
  }

  return zeroCount;
}

export default function runChallenge() {
  const result = countLandingsOnZero(getRotations());
  const message = `[Day 1 - Challenge 1] The dial landed on 0 ${result} times.`;
  console.log(message);
  return result;
}

