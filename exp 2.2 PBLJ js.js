public class AutoboxingSum {
    public static void main(String[] args) {
        Integer num1 = 15; // Autoboxing
        Integer num2 = 25; // Autoboxing

        // Unboxing occurs automatically during arithmetic
        int sum = num1 + num2;

        System.out.println("Sum = " + sum);
    }
}
import java.io.Serializable;

public class Student implements Serializable {
    private int rollNo;
    private String name;
    private double marks;

    public Student(int rollNo, String name, double marks) {
        this.rollNo = rollNo;
        this.name = name;
        this.marks = marks;
    }

    public void display() {
        System.out.println("Roll No: " + rollNo);
        System.out.println("Name: " + name);
        System.out.println("Marks: " + marks);
    }
}
import java.io.FileOutputStream;
import java.io.ObjectOutputStream;

public class SerializeStudent {
    public static void main(String[] args) {
        Student s1 = new Student(101, "Rahul", 89.5);

        try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("student.ser"))) {
            oos.writeObject(s1);
            System.out.println("Student object serialized successfully.");
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
import java.io.FileInputStream;
import java.io.ObjectInputStream;

public class DeserializeStudent {
    public static void main(String[] args) {
        try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream("student.ser"))) {
            Student s = (Student) ois.readObject();
            System.out.println("Deserialized Student Object:");
            s.display();
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
}
import java.io.Serializable;

public class Employee implements Serializable {
    private int empId;
    private String name;
    private double salary;

    public Employee(int empId, String name, double salary) {
        this.empId = empId;
        this.name = name;
        this.salary = salary;
    }

    public int getEmpId() {
        return empId;
    }

    public void display() {
        System.out.println("ID: " + empId + ", Name: " + name + ", Salary: " + salary);
    }
}
import java.io.*;
import java.util.*;

public class EmployeeManager {
    static final String FILE_NAME = "employees.dat";

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int choice;

        do {
            System.out.println("\n==== Employee Management System ====");
            System.out.println("1. Add Employee");
            System.out.println("2. View All Employees");
            System.out.println("3. Search by ID");
            System.out.println("4. Delete by ID");
            System.out.println("5. Exit");
            System.out.print("Enter choice: ");
            choice = sc.nextInt();

            switch (choice) {
                case 1: addEmployee(); break;
                case 2: viewEmployees(); break;
                case 3: searchEmployee(); break;
                case 4: deleteEmployee(); break;
                case 5: System.out.println("Exiting..."); break;
                default: System.out.println("Invalid choice.");
            }

        } while (choice != 5);
    }

    static void addEmployee() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter ID: ");
        int id = sc.nextInt();
        sc.nextLine();
        System.out.print("Enter Name: ");
        String name = sc.nextLine();
        System.out.print("Enter Salary: ");
        double salary = sc.nextDouble();

        Employee emp = new Employee(id, name, salary);

        try (FileOutputStream fos = new FileOutputStream(FILE_NAME, true);
             AppendableObjectOutputStream oos = new AppendableObjectOutputStream(fos)) {
            oos.writeObject(emp);
            System.out.println("Employee added.");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }

    static void viewEmployees() {
        try (FileInputStream fis = new FileInputStream(FILE_NAME);
             ObjectInputStream ois = new ObjectInputStream(fis)) {
            System.out.println("\nAll Employees:");
            while (true) {
                Employee emp = (Employee) ois.readObject();
                emp.display();
            }
        } catch (EOFException e) {
            // End of file
        } catch (Exception e) {
            System.out.println("No data found or error.");
        }
    }

    static void searchEmployee() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter ID to search: ");
        int searchId = sc.nextInt();
        boolean found = false;

        try (FileInputStream fis = new FileInputStream(FILE_NAME);
             ObjectInputStream ois = new ObjectInputStream(fis)) {
            while (true) {
                Employee emp = (Employee) ois.readObject();
                if (emp.getEmpId() == searchId) {
                    emp.display();
                    found = true;
                    break;
                }
            }
        } catch (EOFException e) {
            if (!found) System.out.println("Employee not found.");
        } catch (Exception e) {
            System.out.println("Error reading file.");
        }
    }

    static void deleteEmployee() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter ID to delete: ");
        int deleteId = sc.nextInt();

        List<Employee> list = new ArrayList<>();
        boolean found = false;

        try (FileInputStream fis = new FileInputStream(FILE_NAME);
             ObjectInputStream ois = new ObjectInputStream(fis)) {
            while (true) {
                Employee emp = (Employee) ois.readObject();
                if (emp.getEmpId() != deleteId) {
                    list.add(emp);
                } else {
                    found = true;
                }
            }
        } catch (EOFException ignored) {
        } catch (Exception e) {
            System.out.println("Error during delete.");
        }

        if (found) {
            try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream(FILE_NAME))) {
                for (Employee e : list) {
                    oos.writeObject(e);
                }
                System.out.println("Employee deleted.");
            } catch (IOException e) {
                e.printStackTrace();
            }
        } else {
            System.out.println("Employee ID not found.");
        }
    }
}
import java.io.*;

public class AppendableObjectOutputStream extends ObjectOutputStream {
    public AppendableObjectOutputStream(OutputStream out) throws IOException {
        super(out);
    }

    @Override
    protected void writeStreamHeader() throws IOException {
        // Don’t write a header when appending
        reset();
    }
}
