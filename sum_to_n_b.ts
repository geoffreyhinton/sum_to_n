export function sum_to_n_b(n: number): number {
  // Handle edge cases
  if (n < 0) {
    throw new Error("Input must be a non-negative number");
  }
  if (n === 0) return 0;
  
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}