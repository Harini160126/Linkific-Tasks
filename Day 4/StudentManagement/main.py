import json

try:
    with open("students.json", "r") as file:
        students = json.load(file)
except FileNotFoundError:
    students = []


def save_students():
    with open("students.json", "w") as file:
        json.dump(students, file, indent=4)


while True:
    print("""===== STUDENT MANAGEMENT SYSTEM =====
1. Add Student
2. View Students
3. Search Student
4. Delete Student
5. Exit""")

    try:
        choice = int(input("Enter your choice: "))
    except ValueError:
        print("Please enter a valid menu number.")
        continue

    match choice:
        case 1:
            print("Add Student")
            name = input("Enter student name: ")
            roll_number = int(input("Enter roll number: "))
            age = int(input("Enter age: "))
            course = input("Enter course: ")
            marks = int(input("Enter marks: "))

            student = {
                "name": name,
                "roll_number": roll_number,
                "age": age,
                "course": course,
                "marks": marks
            }

            students.append(student)
            save_students()
            print("Student added successfully!")

        case 2:
            print("View Students")
            if not students:
                print("No students found!")
            else:
                for student in students:
                    print("Name:", student["name"])
                    print("Roll Number:", student["roll_number"])
                    print("Age:", student["age"])
                    print("Course:", student["course"])
                    print("Marks:", student["marks"])

        case 3:
            print("Search Student")
            rn = int(input("Enter roll number: "))
            found = False

            for student in students:
                if student["roll_number"] == rn:
                    print("Name:", student["name"])
                    print("Roll Number:", student["roll_number"])
                    print("Age:", student["age"])
                    print("Course:", student["course"])
                    print("Marks:", student["marks"])
                    found = True
                    break

            if not found:
                print("No such student exists.")

        case 4:
            print("Delete Student")
            rn = int(input("Enter the roll number to delete: "))
            found = False

            for student in students:
                if student["roll_number"] == rn:
                    students.remove(student)
                    save_students()
                    found = True
                    print("Removed student successfully.")
                    break

            if not found:
                print("No student found.")

        case 5:
            print("Exiting application...")
            break

        case _:
            print("Invalid choice.")
