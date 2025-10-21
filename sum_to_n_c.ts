export function sum_to_n_c(n: number): number {
  // Base cases
  if (n < 0) {
    throw new Error("Input must be a non-negative number");
  }
  if (n === 0) return 0;
  if (n === 1) return 1;
  
  return n + sum_to_n_c(n - 1);
}