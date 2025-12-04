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
  
  function solvePrintingDepartment(input) {
    const grid = input.trim().split('\n').map(line => line.split(''));
    const rows = grid.length;
    const cols = grid[0].length;
    
    let accessibleCount = 0;
    const accessiblePositions = [];
    
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        if (grid[row][col] === '@') {
          const adjacentRolls = countAdjacentRolls(grid, row, col);
          
          // Can be accessed if fewer than 4 adjacent rolls
          if (adjacentRolls < 4) {
            accessibleCount++;
            accessiblePositions.push({ row, col, adjacentRolls });
          }
        }
      }
    }
    
    console.log('Accessible rolls:', accessibleCount);
    
    // Optional: visualize the result
    const visualGrid = grid.map(row => [...row]);
    for (const pos of accessiblePositions) {
      visualGrid[pos.row][pos.col] = 'x';
    }
    console.log('\nVisualization:');
    visualGrid.forEach(row => console.log(row.join('')));
    
    return accessibleCount;
  }
  
//   // Test with the example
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
  
//   console.log('Example result:', solvePrintingDepartment(exampleInput));

export default function runChallenge() {
  const result = solvePrintingDepartment(getPrintingDepartmentInput());
  const message = `[Day 4 - Challenge 1] The number of accessible rolls is ${result}.`;
  console.log(message);
  return result;
}