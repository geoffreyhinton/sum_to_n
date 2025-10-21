export function sum_to_n_a(n: number): number {
  // Handle edge cases
  if (n < 0) {
    throw new Error("Input must be a non-negative number");
  }
  
  if (n === 0) return 0;
  
  // Gauss's formula for sum of first n natural numbers
  return (n * (n + 1)) / 2;
}