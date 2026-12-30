expenses = ["Lunch", "Bus", "Notebook"]

# CREATE
expenses.append("Movie")

# READ
print("Expenses:", expenses)

# UPDATE
expenses[0] = "Dinner"

# DELETE
expenses.remove("Bus")

print("Final Expenses:", expenses)
