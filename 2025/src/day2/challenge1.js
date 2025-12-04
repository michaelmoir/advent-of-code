import { getGiftShopInput } from '../day1/utils.js';

function isInvalidID(num) {
    const str = num.toString();
    const len = str.length;
    
    // Must be even length to be repeatable
    if (len % 2 !== 0) return false;
    
    // Check if it has leading zero (would mean original had leading zero)
    if (str[0] === '0') return false;
    
    const half = len / 2;
    const firstHalf = str.substring(0, half);
    const secondHalf = str.substring(half);
    
    return firstHalf === secondHalf;
  }
  
  function findInvalidIDsInRange(start, end) {
    const invalidIDs = [];
    
    for (let id = start; id <= end; id++) {
      if (isInvalidID(id)) {
        invalidIDs.push(id);
      }
    }
    
    return invalidIDs;
  }
  
  function solveGiftShop(input) {
    console.log(input);
    // Parse the input - ranges separated by commas
    const ranges = input?.trim().split(',').map(range => {
      const [start, end] = range.trim().split('-').map(Number);
      return { start, end };
    });
    
    let totalSum = 0;
    const allInvalidIDs = [];
    
    for (const range of ranges) {
      const invalidIDs = findInvalidIDsInRange(range.start, range.end);
      allInvalidIDs.push(...invalidIDs);
      
      for (const id of invalidIDs) {
        totalSum += id;
      }
    }
    
    console.log('Invalid IDs found:', allInvalidIDs);
    console.log('Total sum:', totalSum);
    
    return totalSum;
  }
  
  // Test with the example
//   const exampleInput = `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,
//   1698522-1698528,446443-446449,38593856-38593862,565653-565659,
//   824824821-824824827,2121212118-2121212124`;
  
//   console.log('Example result:', solveGiftShop(exampleInput));

  export default function runChallenge() {
    const result = solveGiftShop(getGiftShopInput());
    const message = `[Day 2 - Challenge 1] The total sum of invalid IDs is ${result}.`;
    console.log(message);
    return result;
  }
