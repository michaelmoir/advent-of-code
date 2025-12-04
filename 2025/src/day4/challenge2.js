import { getPrintingDepartmentInput } from '../day1/utils.js';

function countAdjacentRolls(grid, row, col) {
    const directions = [
      [-1, -1], [-1, 0], [-1, 1],  // top-left, top, top-right
      [0, -1],           [0, 1],    // left, right
      [1, -1],  [1, 0],  [1, 1]     // bottom-left, bottom, bottom-right
    ];
    
    let count = 0;
    
    for (const [dr, dc] of directions) {
      const newRow = row + dr;
      const newCol = col + dc;
      
      // Check if position is within bounds
      if (newRow >= 0 && newRow < grid.length &&
          newCol >= 0 && newCol < grid[newRow].length) {
        if (grid[newRow][newCol] === '@') {
          count++;
        }
      }
    }
    
    return count;
  }
  
  function findAccessibleRolls(grid) {
    const accessible = [];
    const rows = grid.length;
    const cols = grid[0].length;
    
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (grid[row][col] === '@') {
          const adjacentRolls = countAdjacentRolls(grid, row, col);
          if (adjacentRolls < 4) {
            accessible.push({ row, col });
          }
        }
      }
    }
    
    return accessible;
  }
  
  function solvePrintingDepartmentPart2(input) {
    const grid = input.trim().split('\n').map(line => line.split(''));
    let totalRemoved = 0;
    let iteration = 0;
    
    while (true) {
      // Find all currently accessible rolls
      const accessible = findAccessibleRolls(grid);
      
      if (accessible.length === 0) {
        break; // No more rolls can be removed
      }
      
      iteration++;
      console.log(`Iteration ${iteration}: Removing ${accessible.length} rolls`);
      
      // Remove all accessible rolls
      for (const { row, col } of accessible) {
        grid[row][col] = '.';
      }
      
      totalRemoved += accessible.length;
    }
    
    console.log(`\nTotal rolls removed: ${totalRemoved}`);
    
    // Optional: show final state
    console.log('\nFinal state:');
    grid.forEach(row => console.log(row.join('')));
    
    return totalRemoved;
  }
  
  // Test with the example
//   const exampleInput = `..@@.@@@@.
//   @@@.@.@.@@
//   @@@@@.@.@@
//   @.@@@@..@.
//   @@.@@@@.@@
//   .@@@@@@@.@
//   .@.@.@.@@@
//   @.@@@.@@@@
//   .@@@@@@@@.
//   @.@.@@@.@.`;
  
//   console.log('Example result:', solvePrintingDepartmentPart2(exampleInput));

export default function runChallenge() {
  const result = solvePrintingDepartmentPart2(getPrintingDepartmentInput());
  return result;
}