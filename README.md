# sum_to_n
# Install 
npm i
# Compile and run
npm run test

Result

```
> sum_to_n@1.0.0 test
> npm run build && node dist/test.js


> sum_to_n@1.0.0 build
> tsc

Testing sum_to_n functions...

=== Valid Test Cases ===

Testing with n = 0:
sum_to_n_a(0) = 0
sum_to_n_b(0) = 0
sum_to_n_v3(0) = 0

Testing with n = 1:
sum_to_n_a(1) = 1
sum_to_n_b(1) = 1
sum_to_n_v3(1) = 1

Testing with n = 5:
sum_to_n_a(5) = 15
sum_to_n_b(5) = 15
sum_to_n_v3(5) = 15

Testing with n = 10:
sum_to_n_a(10) = 55
sum_to_n_b(10) = 55
sum_to_n_v3(10) = 55

Testing with n = 100:
sum_to_n_a(100) = 5050
sum_to_n_b(100) = 5050
sum_to_n_v3(100) = 5050

=== Error Handling Tests ===

Testing with n = -1 (should throw error):
sum_to_n_a(-1) = Error: Input must be a non-negative number ✓
sum_to_n_b(-1) = Error: Input must be a non-negative number ✓
sum_to_n_v3(-1) = Error: Input must be a non-negative number ✓

Testing with n = -5 (should throw error):
sum_to_n_a(-5) = Error: Input must be a non-negative number ✓
sum_to_n_b(-5) = Error: Input must be a non-negative number ✓
sum_to_n_v3(-5) = Error: Input must be a non-negative number ✓

Testing with n = -10 (should throw error):
sum_to_n_a(-10) = Error: Input must be a non-negative number ✓
sum_to_n_b(-10) = Error: Input must be a non-negative number ✓
sum_to_n_v3(-10) = Error: Input must be a non-negative number ✓

=== Performance Comparison ===

Testing performance with n = 10000:
sum_to_n_a (Gauss formula): 0.046ms
sum_to_n_b (iterative): 0.229ms
sum_to_n_c (recursive): 0.004ms

Results: A=50005000, B=50005000, C=5050 (n=100)
All results should be equal for the same input values.
```