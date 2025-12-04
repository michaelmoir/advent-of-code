import { getLobbyInput } from '../day1/utils.js';

export function findMaxJoltage12(bank) {
    const digits = bank.split('');
    const n = digits.length;
    const toSelect = 12;
    const toRemove = n - toSelect;
    
    // Greedy approach: build the largest number by selecting digits left to right
    // At each position, pick the largest digit that still allows us to select enough digits afterward
    const selected = [];
    let start = 0;
    
    for (let i = 0; i < toSelect; i++) {
      // We need to select (toSelect - i) more digits
      // We must leave at least (toSelect - i - 1) digits after our choice
      const mustLeaveAfter = toSelect - i - 1;
      const latestPosition = n - mustLeaveAfter;
      
      // Find the maximum digit in the range [start, latestPosition)
      let maxDigit = '0';
      let maxPos = start;
      
      for (let j = start; j < latestPosition; j++) {
        if (digits[j] > maxDigit) {
          maxDigit = digits[j];
          maxPos = j;
        }
      }
      
      selected.push(maxDigit);
      start = maxPos + 1;
    }
    
    return selected.join('');
  }
  
  function solveLobby(input) {
    const banks = input.trim().split('\n');
    let totalJoltage = 0n; // Use BigInt for large numbers
    const bankResults = [];
    
    for (const bank of banks) {
      const maxJoltage = findMaxJoltage12(bank);
      bankResults.push({ bank, maxJoltage });
      totalJoltage += BigInt(maxJoltage);
    }
    
    console.log('Bank results:');
    bankResults.forEach(({ bank, maxJoltage }) => {
      console.log(`  ${bank}: ${maxJoltage}`);
    });
    console.log('Total output joltage:', totalJoltage.toString());
    
    return totalJoltage.toString();
  }
  
//   // Test with the example
//   const exampleInput = `987654321111111
//   811111111111119
//   234234234234278
//   818181911112111`;
  
//   console.log('Example result:', solveLobby(exampleInput));

export default function runChallenge() {
  const result = solveLobby(getLobbyInput());
  return result;
}