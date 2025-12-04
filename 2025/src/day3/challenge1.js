import { getLobbyInput } from '../day1/utils.js';
function findMaxJoltage(bank) {
    const digits = bank.split('');
    let maxJoltage = 0;
    
    // Try all pairs of batteries (i, j) where i < j
    for (let i = 0; i < digits.length - 1; i++) {
      for (let j = i + 1; j < digits.length; j++) {
        // Form the 2-digit number from batteries at positions i and j
        const joltage = parseInt(digits[i] + digits[j]);
        maxJoltage = Math.max(maxJoltage, joltage);
      }
    }
    
    return maxJoltage;
  }
  
  function solveLobby(input) {
    const banks = input.trim().split('\n');
    let totalJoltage = 0;
    const bankResults = [];
    
    for (const bank of banks) {
      const maxJoltage = findMaxJoltage(bank);
      bankResults.push({ bank, maxJoltage });
      totalJoltage += maxJoltage;
    }
    
    console.log('Bank results:');
    bankResults.forEach(({ bank, maxJoltage }) => {
      console.log(`  ${bank}: ${maxJoltage}`);
    });
    console.log('Total output joltage:', totalJoltage);
    
    return totalJoltage;
  }
  
  // Test with the example
//   const exampleInput = `987654321111111
//   811111111111119
//   234234234234278
//   818181911112111`;
  
//   console.log('Example result:', solveLobby(exampleInput));

export default function runChallenge() {
  const result = solveLobby(getLobbyInput());
  const message = `[Day 3 - Challenge 1] The total output joltage is ${result}.`;
  console.log(message);
  return result;
}