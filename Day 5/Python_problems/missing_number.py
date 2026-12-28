numbers = [3, 0, 1]

n = len(numbers)
expected_sum = (n * (n + 1)) // 2

actual_sum = 0
for number in numbers:
    actual_sum += number

missing_number = expected_sum - actual_sum
print(missing_number)
