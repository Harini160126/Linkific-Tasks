n = int(input("Enter number of terms: "))

first = 0
second = 1

for i in range(n):
    print(first)

    next_num = first + second
    first = second
    second = next_num
