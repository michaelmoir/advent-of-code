import { getRotations, normalizePosition } from './utils.js';

function countClicksToZero(rotations, options = {}) {
  let position = 50;
  let landOnCount = 0; // Count when rotation ends at 0
  let passByCount = 0; // Count when we click to 0 during rotation (but not ending there)

  for (const { direction, distance } of rotations) {
    const step = direction === 'R' ? 1 : -1;
    const startPosition = position;
    let clickedToZeroDuringRotation = false;

    // Simulate each click during the rotation
    for (let i = 0; i < distance; i += 1) {
      position = normalizePosition(position + step);
      // Count every time we click to 0 during the rotation
      if (position === 0) {
        clickedToZeroDuringRotation = true;
        // If this is not the last click, it's a "pass by"
        // If it is the last click, we'll count it as "land on" below
        if (i < distance - 1) {
          passByCount += 1;
        }
      }
    }

    // Count if we ended the rotation at 0
    if (position === 0) {
      landOnCount += 1;
    }
  }

  if (options['land-on']) {
    console.log(`[Day 1 - Challenge 2] Times dial landed on 0: ${landOnCount}`);
    return landOnCount;
  }

  if (options['pass-by']) {
    console.log(`[Day 1 - Challenge 2] Times dial passed by 0: ${passByCount}`);
    return passByCount;
  }

  // Default: return both counts and sum
  const total = landOnCount + passByCount;
  console.log(`[Day 1 - Challenge 2] Times dial landed on 0: ${landOnCount}`);
  console.log(`[Day 1 - Challenge 2] Times dial passed by 0: ${passByCount}`);
  console.log(`[Day 1 - Challenge 2] Total (landed + passed by): ${total}`);
  return total;
}

export default function runChallenge(options = {}) {
  const result = countClicksToZero(getRotations(), options);
  return result;
}

