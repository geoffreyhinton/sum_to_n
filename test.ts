import { sum_to_n_a } from './sum_to_n_a';
import { sum_to_n_b } from './sum_to_n_b';
import { sum_to_n_c } from './sum_to_n_c';

function runTests() {
  console.log('Testing sum_to_n functions...\n');
  
  // Test cases
  const testCases = [0, 1, 5, 10, 100];
  
  console.log('=== Valid Test Cases ===');
  testCases.forEach(n => {
    console.log(`\nTesting with n = ${n}:`);
    console.log(`sum_to_n_a(${n}) = ${sum_to_n_a(n)}`);
    console.log(`sum_to_n_b(${n}) = ${sum_to_n_b(n)}`);
    console.log(`sum_to_n_v3(${n}) = ${sum_to_n_c(n)}`);
  });
  
  console.log('\n=== Error Handling Tests ===');
  
  // Test negative numbers (should throw errors)
  const negativeTestCases = [-1, -5, -10];
  
  negativeTestCases.forEach(n => {
    console.log(`\nTesting with n = ${n} (should throw error):`);
    
    try {
      sum_to_n_a(n);
      console.log(`sum_to_n_a(${n}) = ERROR: Should have thrown!`);
    } catch (e) {
      console.log(`sum_to_n_a(${n}) = Error: ${(e as Error).message} ✓`);
    }
    
    try {
      sum_to_n_b(n);
      console.log(`sum_to_n_b(${n}) = ERROR: Should have thrown!`);
    } catch (e) {
      console.log(`sum_to_n_b(${n}) = Error: ${(e as Error).message} ✓`);
    }
    
    try {
      sum_to_n_c(n);
      console.log(`sum_to_n_v3(${n}) = ERROR: Should have thrown!`);
    } catch (e) {
      console.log(`sum_to_n_v3(${n}) = Error: ${(e as Error).message} ✓`);
    }
  });
  
  console.log('\n=== Performance Comparison ===');
  const largeN = 10000;
  console.log(`\nTesting performance with n = ${largeN}:`);
  
  console.time('sum_to_n_a (Gauss formula)');
  const resultA = sum_to_n_a(largeN);
  console.timeEnd('sum_to_n_a (Gauss formula)');
  
  console.time('sum_to_n_b (iterative)');
  const resultB = sum_to_n_b(largeN);
  console.timeEnd('sum_to_n_b (iterative)');
  
  // Note: Recursive version might be slow for large numbers
  console.time('sum_to_n_c (recursive)');
  const resultC = sum_to_n_c(100); // Using smaller number for recursion
  console.timeEnd('sum_to_n_c (recursive)');

  console.log(`\nResults: A=${resultA}, B=${resultB}, C=${resultC} (n=100)`);
  console.log('All results should be equal for the same input values.');
}

runTests();