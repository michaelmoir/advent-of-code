import { getGiftShopInput } from '../day1/utils.js';

function isInvalidID(num) {
    const str = num.toString();
    const len = str.length;
    
    // Check if it has leading zero
    if (str[0] === '0') return false;
    
    // Try all possible pattern lengths from 1 to len/2
    // Pattern must repeat at least twice, so max pattern length is len/2
    for (let patternLen = 1; patternLen <= len / 2; patternLen++) {
      // Check if the total length is divisible by the pattern length
      if (len % patternLen === 0) {
        const pattern = str.substring(0, patternLen);
        let isRepeating = true;
        
        // Check if the entire string is made of this pattern repeated
        for (let i = patternLen; i < len; i += patternLen) {
          if (str.substring(i, i + patternLen) !== pattern) {
            isRepeating = false;
            break;
          }
        }
        
        if (isRepeating) {
          return true; // Found a repeating pattern!
        }
      }
    }
    
    return false;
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
    // Parse the input - ranges separated by commas
    const ranges = input.trim().split(',').map(range => {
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
  
//   // Test with the example
//   const exampleInput = `11-22,95-115,998-1012,1188511880-1188511890,222220-222224,
//   1698522-1698528,446443-446449,38593856-38593862,565653-565659,
//   824824821-824824827,2121212118-2121212124`;
  
//   console.log('Example result:', solveGiftShop(exampleInput));

export default function runChallenge() {
    const result = solveGiftShop(getGiftShopInput());
    const message = `[Day 2 - Challenge 2] The total sum of invalid IDs is ${result}.`;
    console.log(message);
    return result;
  }