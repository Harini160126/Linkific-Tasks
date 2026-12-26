n = int(input("Enter a number: "))
original = n
power = len(str(n))
total = 0

while n > 0:
    digit = n % 10
    total = total + digit ** power
    n = n // 10

if original == total:
    print(original, "is an Armstrong Number")
else:
    print(original, "is not an Armstrong Number")
