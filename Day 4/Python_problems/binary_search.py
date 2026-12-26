numbers = [10, 20, 30, 40, 50, 60, 70, 80]
target = int(input("Enter a target: "))

low = 0
high = len(numbers) - 1
found = False

while low <= high:
    mid = (low + high) // 2

    if numbers[mid] == target:
        found = True
        break
    elif numbers[mid] < target:
        low = mid + 1
    else:
        high = mid - 1

if found:
    print("Found target")
else:
    print("Target not found")
