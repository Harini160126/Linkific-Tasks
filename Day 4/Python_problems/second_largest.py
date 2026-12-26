numbers = [-10, -5, -20, -2]

first = float("-inf")
second = float("-inf")

for i in range(len(numbers)):
    if numbers[i] > first:
        second = first
        first = numbers[i]
    elif numbers[i] < first and numbers[i] > second:
        second = numbers[i]

print("Second largest number in the list is:", second)
