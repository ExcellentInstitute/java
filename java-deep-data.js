// java-deep-data.js
// Excellent Institute - Interactive Java Programming Deep Mode (8 Modules • 40 Labs)

const javaDeepData = [
    // =========================================================================
    // MODULE 1: JAVA SETUP, SYNTAX, OUTPUT & INPUT (LESSONS 1 - 5)
    // =========================================================================
    {
        moduleTitle: "1. Java Setup, Syntax & Input",
        track: "BASICS",
        lessons: [
            {
                id: "java_jvm_pipeline",
                title: "How Java Runs: JDK, JRE, JVM & Bytecode",
                track: "BASICS",
                intro: "Unlike C/C++ (which compiles directly to Windows-only <code>.exe</code> machine code), Java compiles your code into universal <strong>Bytecode (<code>.class</code>)</strong>. Any computer or phone with a <strong>JVM (Java Virtual Machine)</strong> can run that exact same bytecode!",
                analogy: "Think of Bytecode like a universal music sheet, and the JVM on Windows, macOS, or Linux as local musicians who can all read and play that exact same sheet.",
                sections: [
                    {
                        heading: "JDK vs JRE vs JVM",
                        table: {
                            headers: ["Component", "Contains", "Who Needs It?"],
                            rows: [
                                ["<strong>JVM</strong> (Java Virtual Machine)", "Executes <code>.class</code> bytecode line by line + Garbage Collector", "Inside every JRE & JDK"],
                                ["<strong>JRE</strong> (Java Runtime Environment)", "JVM + Core Java class libraries (<code>java.lang</code>, <code>java.util</code>)", "End users who only <em>run</em> Java apps"],
                                ["<strong>JDK</strong> (Java Development Kit)", "JRE + Developer tools (<code>javac</code> compiler, <code>javadoc</code>, debugger)", "<strong>Programmers</strong> writing & compiling code"]
                            ]
                        }
                    },
                    {
                        heading: "The Two-Command Compilation Pipeline",
                        codeTitle: "Compiling & Running in Terminal",
                        code: `// Step 1: Compile source file (Hello.java) into Bytecode (Hello.class)
javac Hello.java

// Step 2: Run the Bytecode on the JVM (note: NO .class extension!)
java Hello`,
                        output: `Hello, Excellent Institute!`,
                        dryRun: "If you have a missing semicolon or typo, <code>javac</code> catches it at <strong>Compile Time</strong> before the program ever starts running.",
                        tip: "Since Java 11, you can also run a single source file directly with <code>java Hello.java</code> for quick testing!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which Java tool compiles your .java source code into platform-independent .class bytecode?",
                    options: ["JVM", "javac (inside the JDK)", "Notepad", "Scanner"],
                    correctIndex: 1,
                    explanation: "javac is the Java Compiler included in the JDK that converts .java files into .class bytecode."
                }
            },
            {
                id: "java_first_program",
                title: "First Program, Syntax Rules & main()",
                track: "BASICS",
                intro: "Every executable Java program has two mandatory pieces: a <strong>class</strong> matching the filename, and the <code>public static void main(String[] args)</code> entry-point method where execution always begins.",
                sections: [
                    {
                        heading: "Dissecting Main.java",
                        codeTitle: "Main.java",
                        code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Welcome to Java!");
        System.out.println("Year: " + 2026);
    }
}`,
                        output: `Welcome to Java!
Year: 2026`,
                        dryRun: "• <code>public class Main</code> must be saved inside <code>Main.java</code> (Java is <strong>case-sensitive</strong>: <code>Main</code> ≠ <code>main</code>).<br>• <code>static</code> allows the JVM to call <code>main()</code> without creating an object first.<br>• <code>void</code> means <code>main()</code> does not return any value.<br>• Every statement ends with a semicolon <code>;</code> and code blocks sit inside <code>{ }</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the exact entry-point method signature and print statement:",
                    template: `public class Main {
    public static ___0___ main(String[] args) {
        System.out.___1___("Hello Java!");
    }
}`,
                    answers: ["void", "println"],
                    hint: "Return type is void; println prints text with a newline."
                }
            },
            {
                id: "java_output_comments",
                title: "print(), println(), printf() & Comments",
                track: "BASICS",
                intro: "Java offers three print methods for clean console formatting, plus comments to document your logic clearly.",
                sections: [
                    {
                        heading: "Comparing Output Methods",
                        codeTitle: "OutputDemo.java",
                        code: `public class OutputDemo {
    public static void main(String[] args) {
        // Single-line comment: print() stays on the SAME line
        System.out.print("Java ");
        System.out.println("is fun!"); // Moves to next line after printing

        /* Multi-line comment:
           printf() formats numbers neatly (%.2f = 2 decimal places) */
        double price = 499.5;
        System.out.printf("Course Fee: Rs. %.2f%n", price);
    }
}`,
                        output: `Java is fun!
Course Fee: Rs. 499.50`,
                        dryRun: "<code>print(\"Java \")</code> leaves the cursor right after the space, so <code>println(\"is fun!\")</code> continues on the exact same line. Then <code>printf(\"%.2f\", 499.5)</code> pads the decimal cleanly to <code>499.50</code>."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the difference between System.out.print() and System.out.println()?",
                    options: [
                        "print() only prints numbers while println() only prints words",
                        "println() adds a new line at the end, while print() keeps the cursor on the same line",
                        "print() requires an import statement",
                        "There is no difference"
                    ],
                    correctIndex: 1,
                    explanation: "println ('print line') appends a line break after printing, whereas print() stays on the same line."
                }
            },
            {
                id: "java_variables_final",
                title: "Variables, Constants (final) & Naming Rules",
                track: "BASICS",
                intro: "A <strong>variable</strong> stores data in memory under a chosen name and fixed data type. Adding <code>final</code> turns it into a read-only <strong>constant</strong>.",
                sections: [
                    {
                        heading: "Declaring, Updating & Locking Variables",
                        codeTitle: "VariablesDemo.java",
                        code: `public class VariablesDemo {
    public static void main(String[] args) {
        String studentName = "Aarav";
        int age = 19;
        age = 20; // Allowed: normal variables can change

        final double GST_RATE = 0.18; // Constant: ALL_CAPS by convention
        // GST_RATE = 0.20;  <-- COMPILE ERROR! Cannot reassign final variable

        int a = 5, b = 10, c = 15; // Multiple variables of same type
        System.out.println(studentName + " (" + age + "), Sum = " + (a + b + c));
        System.out.println("GST Rate: " + (GST_RATE * 100) + "%");
    }
}`,
                        output: `Aarav (20), Sum = 30
GST Rate: 18.0%`,
                        dryRun: "Notice <code>(a + b + c)</code> is wrapped in parentheses so Java adds the integers (<code>30</code>) before concatenating them into the text string.",
                        tip: "<strong>Java Naming Conventions:</strong> Classes use <code>PascalCase</code> (<code>StudentRecord</code>), variables/methods use <code>camelCase</code> (<code>totalMarks</code>), and constants use <code>UPPER_SNAKE_CASE</code> (<code>MAX_SCORE</code>)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Lock the variable MAX_MARKS so it cannot be modified anywhere later in the program:",
                    template: `___0___ int MAX_MARKS = 100;`,
                    answers: ["final"],
                    hint: "A 5-letter Java keyword meaning unchangeable."
                }
            },
            {
                id: "java_scanner_input",
                title: "Reading Keyboard Input with Scanner",
                track: "BASICS",
                intro: "Interactive console programs read keyboard input using the built-in <code>Scanner</code> class from <code>java.util</code>.",
                sections: [
                    {
                        heading: "Common Scanner Methods & The nextLine() Trap",
                        table: {
                            headers: ["Method", "Reads", "Example Input"],
                            rows: [
                                ["<code>sc.nextInt()</code>", "Whole integer", "<code>25</code>"],
                                ["<code>sc.nextDouble()</code>", "Decimal number", "<code>89.5</code>"],
                                ["<code>sc.next()</code>", "Single word (stops at space)", "<code>Bhubaneswar</code>"],
                                ["<code>sc.nextLine()</code>", "Full line including spaces", "<code>Pradeep Kumar</code>"]
                            ]
                        },
                        codeTitle: "ScannerDemo.java",
                        code: `import java.util.Scanner;

public class ScannerDemo {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter Roll No: ");
        int roll = sc.nextInt();
        sc.nextLine(); // ✅ Crucial! Consumes leftover Enter key from nextInt()

        System.out.print("Enter Full Name: ");
        String fullName = sc.nextLine();

        System.out.println("Saved: #" + roll + " - " + fullName);
        sc.close();
    }
}`,
                        output: `Enter Roll No: 14
Enter Full Name: Sneha Panda
Saved: #14 - Sneha Panda`,
                        dryRun: "When the user types <code>14</code> and hits Enter, <code>nextInt()</code> reads only <code>14</code> and leaves the newline <code>\\n</code> behind. Calling <code>sc.nextLine()</code> clears that leftover newline so the next <code>nextLine()</code> waits properly for the full name!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Import the Scanner class and create a Scanner object reading from System.in:",
                    template: `import java.util.___0___;
Scanner sc = new Scanner(System.___1___);`,
                    answers: ["Scanner", "in"],
                    hint: "Class name is Scanner; standard keyboard input stream is System.in."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 2: DATA TYPES, CASTING, OPERATORS, STRINGS & MATH (LESSONS 6 - 10)
    // =========================================================================
    {
        moduleTitle: "2. Data Types, Strings & Math",
        track: "BASICS",
        lessons: [
            {
                id: "java_primitives",
                title: "The 8 Primitive Data Types & var",
                track: "BASICS",
                intro: "Java is strongly typed—every variable has a fixed memory footprint and range. Knowing the 8 primitives prevents overflow bugs and wasted memory.",
                sections: [
                    {
                        heading: "All 8 Java Primitives at a Glance",
                        table: {
                            headers: ["Type", "Size", "Stores", "Example"],
                            rows: [
                                ["<code>byte</code>", "1 byte", "Whole numbers (-128 to 127)", "<code>byte level = 5;</code>"],
                                ["<code>short</code>", "2 bytes", "Whole numbers (-32,768 to 32,767)", "<code>short year = 2026;</code>"],
                                ["<code>int</code>", "4 bytes", "Whole numbers (~±2.1 billion) — <strong>Default</strong>", "<code>int fee = 4500;</code>"],
                                ["<code>long</code>", "8 bytes", "Huge integers (add <code>L</code> suffix)", "<code>long phone = 9876543210L;</code>"],
                                ["<code>float</code>", "4 bytes", "Decimals (~7 digits, add <code>f</code> suffix)", "<code>float temp = 36.6f;</code>"],
                                ["<code>double</code>", "8 bytes", "Decimals (~15 digits) — <strong>Default</strong>", "<code>double avg = 92.75;</code>"],
                                ["<code>char</code>", "2 bytes", "Single Unicode character in single quotes", "<code>char grade = 'A';</code>"],
                                ["<code>boolean</code>", "1 bit", "<code>true</code> or <code>false</code> only", "<code>boolean isPassed = true;</code>"]
                            ]
                        },
                        tip: "Use underscores in large numbers for readability: <code>long population = 1_400_000_000L;</code> — Java ignores the underscores!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which declaration is INVALID in Java?",
                    options: [
                        "char grade = 'A';",
                        "long bigNum = 9876543210L;",
                        "float price = 19.99;",
                        "double score = 95.5;"
                    ],
                    correctIndex: 2,
                    explanation: "Decimal literals default to double in Java, so assigning 19.99 to a float requires the 'f' suffix: 19.99f."
                }
            },
            {
                id: "java_type_casting",
                title: "Type Casting: Widening vs Narrowing",
                track: "BASICS",
                intro: "<strong>Type Casting</strong> converts a value from one primitive data type into another. Safe conversions happen automatically; risky conversions require explicit parentheses.",
                sections: [
                    {
                        heading: "Automatic Widening vs Manual Narrowing",
                        codeTitle: "CastingDemo.java",
                        code: `public class CastingDemo {
    public static void main(String[] args) {
        // 1. Widening (Automatic: int -> double)
        int marks = 85;
        double marksDouble = marks; // Becomes 85.0

        // 2. Narrowing (Manual: double -> int, truncates decimal!)
        double percentage = 87.94;
        int roundedDown = (int) percentage; // Becomes 87 (NOT 88!)

        // 3. Real-World Percentage Fix (Avoid integer division!)
        int scored = 42, maxScore = 50;
        double pct = (double) scored / maxScore * 100;

        System.out.println("Widened: " + marksDouble);
        System.out.println("Narrowed: " + roundedDown);
        System.out.println("Percentage: " + pct + "%");
    }
}`,
                        output: `Widened: 85.0
Narrowed: 87
Percentage: 84.0%`,
                        dryRun: "Without <code>(double)</code> in Step 3, <code>42 / 50</code> performs integer division and equals <code>0</code>, making the percentage <code>0.0%</code>! Casting <code>scored</code> to <code>double</code> first forces exact floating-point division (<code>0.84 * 100 = 84.0</code>)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Manually cast the double price (49.99) down to an int:",
                    template: `double price = 49.99;
int rupees = (___0___) price; // Result: 49`,
                    answers: ["int"],
                    hint: "Put the target type name inside the parentheses."
                }
            },
            {
                id: "java_operators",
                title: "Arithmetic, Assignment, Comparison & Logical Operators",
                track: "BASICS",
                intro: "Operators perform math, update variables, compare values, and combine boolean rules in your programs.",
                sections: [
                    {
                        heading: "Integer Division, Modulus (%) & Short-Circuit Logic",
                        codeTitle: "OperatorsDemo.java",
                        code: `public class OperatorsDemo {
    public static void main(String[] args) {
        int totalSeconds = 135;
        int minutes = totalSeconds / 60; // Integer division -> 2
        int seconds = totalSeconds % 60; // Modulus (remainder) -> 15

        int count = 5;
        count += 3; // Same as count = count + 3 -> 8
        count++;    // Post-increment -> 9

        int age = 21;
        boolean hasID = true;
        boolean canVote = (age >= 18) && hasID; // Both must be true

        System.out.println(minutes + " min " + seconds + " sec");
        System.out.println("Count: " + count + " | Can Vote: " + canVote);
    }
}`,
                        output: `2 min 15 sec
Count: 9 | Can Vote: true`,
                        dryRun: "<code>%</code> (Modulus) is super useful for checking even/odd numbers (<code>n % 2 == 0</code>), extracting the last digit (<code>n % 10</code>), or splitting minutes and seconds.",
                        tip: "<code>&amp;&amp;</code> and <code>||</code> use <strong>short-circuiting</strong>: in <code>(b != 0 &amp;&amp; a / b &gt; 2)</code>, if <code>b == 0</code>, Java stops immediately and never divides by zero!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "What is the remainder (modulus) of 17 % 5?",
                    template: `int rem = 17 % 5; // rem equals ___0___`,
                    answers: ["2"],
                    hint: "5 goes into 17 three times (15), leaving what remainder?"
                }
            },
            {
                id: "java_strings_sb",
                title: "Strings, Essential Methods & StringBuilder",
                track: "BASICS",
                intro: "<code>String</code> is Java's most used class. Strings are <strong>immutable</strong> (unchangeable once created) and must ALWAYS be compared using <code>.equals()</code>—never <code>==</code>!",
                sections: [
                    {
                        heading: "String Methods & Comparing Safely",
                        codeTitle: "StringsDemo.java",
                        code: `public class StringsDemo {
    public static void main(String[] args) {
        String raw = "  Excellent Institute  ";
        String clean = raw.trim(); // Removes outer spaces

        System.out.println("Length: " + clean.length());
        System.out.println("Upper : " + clean.toUpperCase());
        System.out.println("Slice : " + clean.substring(0, 9)); // Index 0..8
        System.out.println("Has 'Inst': " + clean.contains("Inst"));

        String s1 = new String("Java");
        String s2 = new String("Java");
        System.out.println("s1 == s2     : " + (s1 == s2));      // Compares memory addresses!
        System.out.println("s1.equals(s2): " + s1.equals(s2));   // ✅ Compares actual text!

        // Fast String building in a loop:
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 3; i++) sb.append("Item").append(i).append(" ");
        System.out.println("Built: " + sb.toString().trim());
    }
}`,
                        output: `Length: 19
Upper : EXCELLENT INSTITUTE
Slice : Excellent
Has 'Inst': true
s1 == s2     : false
s1.equals(s2): true
Built: Item1 Item2 Item3`,
                        dryRun: "<code>==</code> checks whether two references point to the exact same object in RAM (so two <code>new String(\"Java\")</code> objects give <code>false</code>!). <code>.equals()</code> checks every character inside the text (<code>true</code>). Use <code>.equalsIgnoreCase()</code> for case-insensitive login checks."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Safely compare whether input text matches \"admin\" ignoring uppercase/lowercase:",
                    template: `if (input.___0___("admin")) { System.out.println("Access Granted"); }`,
                    answers: ["equalsIgnoreCase"],
                    hint: "Method starting with equals... that ignores letter case."
                }
            },
            {
                id: "java_math_random",
                title: "Java Math Class & Random Numbers",
                track: "BASICS",
                intro: "The <code>Math</code> class lives in <code>java.lang</code> (auto-imported in every file) and provides high-precision scientific and random-number helpers.",
                sections: [
                    {
                        heading: "Common Math Methods & Dice Roll Formula",
                        codeTitle: "MathDemo.java",
                        code: `public class MathDemo {
    public static void main(String[] args) {
        System.out.println("Max  : " + Math.max(42, 99));
        System.out.println("Sqrt : " + Math.sqrt(81));       // Returns double 9.0
        System.out.println("Power: " + Math.pow(2, 5));      // 2^5 = 32.0
        System.out.println("Abs  : " + Math.abs(-15));       // 15
        System.out.println("Round: " + Math.round(4.6));     // 5

        // Random integer from 1 to 6 (Dice Roll):
        int dice = (int)(Math.random() * 6) + 1;
        System.out.println("Dice Roll (1-6): " + dice);
    }
}`,
                        output: `Max  : 99
Sqrt : 9.0
Power: 32.0
Abs  : 15
Round: 5
Dice Roll (1-6): 4`,
                        dryRun: "<code>Math.random()</code> returns a double from <code>0.0</code> (inclusive) up to <code>1.0</code> (exclusive). Multiplying by <code>6</code> gives <code>0.0–5.999</code>, casting to <code>(int)</code> gives <code>0–5</code>, and adding <code>1</code> shifts it cleanly to <code>1–6</code>!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What does Math.pow(3, 2) return in Java?",
                    options: ["6", "9.0 (double)", "8", "Compile Error"],
                    correctIndex: 1,
                    explanation: "Math.pow(base, exponent) computes 3² = 9 and always returns a double (9.0)."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 3: CONTROL FLOW, LOOPS & ARRAYS (LESSONS 11 - 15)
    // =========================================================================
    {
        moduleTitle: "3. Decisions, Loops & Arrays",
        track: "BASICS",
        lessons: [
            {
                id: "java_ifelse_ternary",
                title: "if, else if, else & Ternary Operator (? :)",
                track: "BASICS",
                intro: "Decision statements let your code take different paths based on runtime data—like grading exam scores or calculating e-commerce discounts.",
                sections: [
                    {
                        heading: "Grading Ladder + Compact Ternary",
                        codeTitle: "GradeCalculator.java",
                        code: `public class GradeCalculator {
    public static void main(String[] args) {
        int marks = 82;
        String grade;

        if (marks >= 90) {
            grade = "A+";
        } else if (marks >= 75) {
            grade = "A";
        } else if (marks >= 50) {
            grade = "B";
        } else {
            grade = "F";
        }

        // Compact Ternary Operator: (condition) ? trueVal : falseVal
        String result = (marks >= 35) ? "PASS" : "FAIL";
        System.out.println("Marks: " + marks + " -> Grade: " + grade + " (" + result + ")");
    }
}`,
                        output: `Marks: 82 -> Grade: A (PASS)`,
                        dryRun: "Java evaluates conditions from top to bottom and enters ONLY the first matching branch (<code>82 >= 75</code>), skipping <code>else if (marks >= 50)</code> and <code>else</code> completely!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Use the Ternary Operator to assign \"Even\" if n % 2 == 0, otherwise \"Odd\":",
                    template: `String type = (n % 2 == 0) ___0___ "Even" ___1___ "Odd";`,
                    answers: ["?", ":"],
                    hint: "Question mark after condition, colon between the two choices."
                }
            },
            {
                id: "java_switch_modern",
                title: "Classic switch vs Modern Arrow Switch",
                track: "BASICS",
                intro: "Use <code>switch</code> when matching a single variable (<code>int</code>, <code>char</code>, <code>String</code>, or <code>enum</code>) against exact cases. Modern Java (14+) introduced arrow syntax (<code>-&gt;</code>) that eliminates accidental fall-through bugs!",
                sections: [
                    {
                        heading: "Modern Arrow Switch Expression",
                        codeTitle: "SwitchDemo.java",
                        code: `public class SwitchDemo {
    public static void main(String[] args) {
        int day = 6;

        // Modern Switch Expression (No 'break;' needed!)
        String dayType = switch (day) {
            case 1, 2, 3, 4, 5 -> "Weekday (Classes Running)";
            case 6, 7          -> "Weekend (Practice Lab)";
            default            -> "Invalid Day";
        };

        System.out.println("Day " + day + ": " + dayType);
    }
}`,
                        output: `Day 6: Weekend (Practice Lab)`,
                        dryRun: "Multiple values can be grouped cleanly with commas (<code>case 6, 7 -&gt;</code>), and the entire <code>switch</code> returns a value directly into <code>dayType</code>!",
                        tip: "If writing classic <code>case 1: ... break;</code> syntax for school/college exams, NEVER forget <code>break;</code>—otherwise execution falls through into the next case!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What happens in a classic switch statement if you forget 'break;' at the end of case 1?",
                    options: [
                        "Java automatically adds break for you",
                        "Execution falls through and runs case 2's code too!",
                        "The program deletes the file",
                        "It skips to case 10"
                    ],
                    correctIndex: 1,
                    explanation: "In classic switch blocks, omitting break causes fall-through into subsequent cases until a break or closing brace is reached."
                }
            },
            {
                id: "java_loops",
                title: "while, do-while & for Loops",
                track: "BASICS",
                intro: "Loops repeat tasks cleanly without duplicating code. Choose <code>for</code> when the iteration count is known, <code>while</code> when looping until a condition flips, and <code>do-while</code> when the body must execute at least once.",
                sections: [
                    {
                        heading: "All 3 Loops in One Program",
                        codeTitle: "LoopsDemo.java",
                        code: `public class LoopsDemo {
    public static void main(String[] args) {
        // 1. for loop: Sum 1 to 5
        int sum = 0;
        for (int i = 1; i <= 5; i++) {
            sum += i;
        }
        System.out.println("Sum 1..5 = " + sum);

        // 2. while loop: Countdown
        int n = 3;
        while (n > 0) {
            System.out.print(n + " ");
            n--;
        }
        System.out.println("Go!");

        // 3. do-while: Runs ONCE even though condition (x < 5) is false!
        int x = 10;
        do {
            System.out.println("do-while ran once with x = " + x);
        } while (x < 5);
    }
}`,
                        output: `Sum 1..5 = 15
3 2 1 Go!
do-while ran once with x = 10`,
                        dryRun: "In the <code>for</code> loop, <code>i</code> takes values <code>1, 2, 3, 4, 5</code> (sum = 1+2+3+4+5 = 15), and stops when <code>i</code> becomes <code>6</code>. Always make sure your loop variable moves toward the stopping condition to avoid an <strong>Infinite Loop</strong>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Write a for loop that prints even numbers 2, 4, 6, 8, 10:",
                    template: `for (int i = 2; i <= ___0___; i += ___1___) {
    System.out.print(i + " ");
}`,
                    answers: ["10", "2"],
                    hint: "Stop at 10 and step up by 2 each round."
                }
            },
            {
                id: "java_nested_break_continue",
                title: "Nested Loops, break & continue",
                track: "BASICS",
                intro: "Nested loops build grids and star patterns, while <code>break</code> and <code>continue</code> let you exit early or skip specific rounds.",
                sections: [
                    {
                        heading: "Triangle Pattern + break/continue Filter",
                        codeTitle: "FlowControlDemo.java",
                        code: `public class FlowControlDemo {
    public static void main(String[] args) {
        // 1. Right-angled star triangle (Nested for loops)
        for (int row = 1; row <= 3; row++) {
            for (int col = 1; col <= row; col++) {
                System.out.print("* ");
            }
            System.out.println();
        }

        // 2. continue skips 3; break stops completely at 5
        for (int i = 1; i <= 7; i++) {
            if (i == 3) continue; // Skip 3
            if (i == 5) break;    // Exit loop at 5
            System.out.print(i + " ");
        }
    }
}`,
                        output: `* 
* * 
* * * 
1 2 4 `,
                        dryRun: "When <code>i == 3</code>, <code>continue</code> jumps straight to <code>i++</code> (so 3 is not printed). When <code>i == 5</code>, <code>break</code> immediately terminates the loop (so 5, 6, 7 are never printed)."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Inside a loop, which keyword skips ONLY the current iteration and continues with the next one?",
                    options: ["break", "continue", "stop", "exit"],
                    correctIndex: 1,
                    explanation: "continue jumps straight to the next loop iteration, whereas break exits the entire loop."
                }
            },
            {
                id: "java_arrays_2d",
                title: "1D Arrays, 2D Matrices & for-each Loop",
                track: "BASICS",
                intro: "Arrays hold fixed-size sequences of the exact same data type in contiguous memory, making indexed lookup instant (<code>O(1)</code>).",
                sections: [
                    {
                        heading: "Finding Max in a 1D Array + Looping a 2D Matrix",
                        codeTitle: "ArraysDemo.java",
                        code: `public class ArraysDemo {
    public static void main(String[] args) {
        int[] marks = {74, 91, 83, 68};
        int max = marks[0];

        // Enhanced for-each loop (clean & crash-free!)
        for (int m : marks) {
            if (m > max) max = m;
        }
        System.out.println("Highest Mark: " + max + " (Count: " + marks.length + ")");

        // 2D Matrix (2 rows x 3 columns)
        int[][] grid = { {1, 2, 3}, {4, 5, 6} };
        System.out.println("Row 1, Col 2: " + grid[1][2]);
    }
}`,
                        output: `Highest Mark: 91 (Count: 4)
Row 1, Col 2: 6`,
                        dryRun: "<code>grid[1][2]</code> means 2nd row (index 1: <code>{4, 5, 6}</code>) and 3rd column (index 2: <code>6</code>). Remember: <code>marks.length</code> has NO parentheses!",
                        tip: "Use <code>Arrays.toString(marks)</code> (from <code>java.util.Arrays</code>) to print an array cleanly—printing <code>marks</code> directly only prints a cryptic memory code like <code>[I@1b6d3586</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Access the LAST element of any non-empty array named scores:",
                    template: `int last = scores[scores.___0___ - 1];`,
                    answers: ["length"],
                    hint: "Array size property (no parentheses!)."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 4: METHODS, OVERLOADING, SCOPE & RECURSION (LESSONS 16 - 20)
    // =========================================================================
    {
        moduleTitle: "4. Methods, Scope & Recursion",
        track: "BASICS",
        lessons: [
            {
                id: "java_methods_basics",
                title: "Writing & Calling Methods (void vs return)",
                track: "BASICS",
                intro: "Breaking a big program into focused <strong>Methods</strong> eliminates copy-pasted code (DRY — <em>Don't Repeat Yourself</em>) and makes testing effortless.",
                sections: [
                    {
                        heading: "Defining void vs Value-Returning Methods",
                        codeTitle: "MethodsDemo.java",
                        code: `public class MethodsDemo {
    // 1. void method: performs an action, returns nothing
    static void greet(String name) {
        System.out.println("Namaste, " + name + "!");
    }

    // 2. Value-returning method: computes and returns a double
    static double applyDiscount(double amount, double pct) {
        return amount - (amount * pct / 100.0);
    }

    public static void main(String[] args) {
        greet("Rohan");
        double finalBill = applyDiscount(2000, 15);
        System.out.println("Payable Bill: Rs. " + finalBill);
    }
}`,
                        output: `Namaste, Rohan!
Payable Bill: Rs. 1700.0`,
                        dryRun: "<code>applyDiscount(2000, 15)</code> computes <code>2000 - 300.0 = 1700.0</code> and returns that value directly into <code>finalBill</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the method that takes an integer n and returns its square:",
                    template: `static ___0___ square(int n) {
    ___1___ n * n;
}`,
                    answers: ["int", "return"],
                    hint: "Return type is int; keyword to send back a value is return."
                }
            },
            {
                id: "java_pass_by_value",
                title: "Parameters, Arguments & Pass-by-Value",
                track: "BASICS",
                intro: "A classic Java interview question: <em>Is Java Pass-by-Value or Pass-by-Reference?</em> The answer is <strong>ALWAYS Pass-by-Value!</strong> Understanding how primitives vs arrays/objects behave saves hours of debugging.",
                sections: [
                    {
                        heading: "Primitive Copy vs Array Reference Copy",
                        codeTitle: "PassByValueDemo.java",
                        code: `public class PassByValueDemo {
    static void changeNum(int x) {
        x = 99; // Modifies only the local COPY of x!
    }

    static void updateFirst(int[] arr) {
        arr[0] = 99; // Follows copied reference to the SAME array in heap!
    }

    public static void main(String[] args) {
        int num = 10;
        changeNum(num);
        System.out.println("num after method: " + num); // Still 10!

        int[] nums = {10, 20};
        updateFirst(nums);
        System.out.println("nums[0] after method: " + nums[0]); // Changed to 99!
    }
}`,
                        output: `num after method: 10
nums[0] after method: 99`,
                        dryRun: "For primitives, Java passes a copy of the number (so <code>num</code> stays <code>10</code>). For arrays/objects, Java passes a copy of the <em>memory address</em>—so editing elements inside that shared array IS visible to the caller!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "If you pass a primitive int variable 'a = 5' into a method that sets 'x = 100', what is 'a' in main() afterwards?",
                    options: ["100", "5 (unchanged, because Java passes a copy of primitives)", "0", "Compile Error"],
                    correctIndex: 1,
                    explanation: "Java always passes primitives by value (copy), so reassigning the parameter never changes the caller's variable."
                }
            },
            {
                id: "java_overloading",
                title: "Method Overloading (Compile-Time Polymorphism)",
                track: "BASICS",
                intro: "<strong>Method Overloading</strong> lets multiple methods share the exact same name as long as their <strong>parameter list</strong> differs (different number of parameters or different data types).",
                sections: [
                    {
                        heading: "One Name (area), Multiple Shapes",
                        codeTitle: "OverloadDemo.java",
                        code: `public class OverloadDemo {
    // 1. Area of a square (1 int parameter)
    static int area(int side) {
        return side * side;
    }

    // 2. Area of a rectangle (2 int parameters)
    static int area(int length, int width) {
        return length * width;
    }

    // 3. Area of a circle (1 double parameter)
    static double area(double radius) {
        return Math.PI * radius * radius;
    }

    public static void main(String[] args) {
        System.out.println("Square   : " + area(5));
        System.out.println("Rectangle: " + area(4, 6));
        System.out.printf("Circle   : %.2f%n", area(3.0));
    }
}`,
                        output: `Square   : 25
Rectangle: 24
Circle   : 28.27`,
                        dryRun: "At compile time, Java inspects the argument types you passed—<code>area(5)</code> calls #1, <code>area(4, 6)</code> calls #2, and <code>area(3.0)</code> calls #3!",
                        tip: "Changing ONLY the return type (e.g., <code>int calc(int x)</code> vs <code>double calc(int x)</code>) is NOT valid overloading and causes a compile error!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which change makes a valid overloaded version of: static int add(int a, int b)?",
                    options: [
                        "static double add(int a, int b) — only return type changed",
                        "static int add(int a, int b, int c) — different number of parameters",
                        "Renaming parameters to (int x, int y)",
                        "Adding a comment above it"
                    ],
                    correctIndex: 1,
                    explanation: "Valid method overloading requires a different parameter count or parameter types."
                }
            },
            {
                id: "java_scope",
                title: "Variable Scope & Block Lifetime",
                track: "BASICS",
                intro: "<strong>Scope</strong> determines where a variable is visible in your code. In Java, variables live strictly inside the pair of curly braces <code>{ }</code> where they were declared.",
                sections: [
                    {
                        heading: "Method Scope vs Block Scope vs Loop Scope",
                        codeTitle: "ScopeDemo.java",
                        code: `public class ScopeDemo {
    public static void main(String[] args) {
        int outer = 10; // Visible everywhere inside main()

        if (outer > 5) {
            int inner = 25; // Visible ONLY inside this if-block!
            System.out.println("Inside if: " + (outer + inner));
        }
        // System.out.println(inner); <-- ❌ COMPILE ERROR: cannot find symbol 'inner'

        for (int i = 0; i < 3; i++) {
            // 'i' exists ONLY inside this for loop!
        }
        System.out.println("Outer still alive: " + outer);
    }
}`,
                        output: `Inside if: 35
Outer still alive: 10`,
                        dryRun: "Once execution exits a <code>{ }</code> block, every local variable declared inside it disappears automatically from the stack—preventing accidental name collisions!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Where can a variable declared inside a 'for (int i = 0; i < 5; i++)' header be accessed?",
                    options: [
                        "Anywhere in the entire Java file",
                        "Only inside that specific for loop body",
                        "Inside other classes",
                        "Before the loop begins"
                    ],
                    correctIndex: 1,
                    explanation: "Loop variables have block scope limited strictly to their loop."
                }
            },
            {
                id: "java_recursion",
                title: "Recursion & Base Cases (Factorial & Sum)",
                track: "BASICS",
                intro: "<strong>Recursion</strong> is a technique where a method calls itself on a smaller version of the same problem until it hits a stopping condition called the <strong>Base Case</strong>.",
                analogy: "Think of Russian nesting dolls: you keep opening the next smaller doll (Recursive Call) until you reach the tiniest solid doll that cannot be opened further (Base Case)!",
                sections: [
                    {
                        heading: "Recursive Factorial (5! = 5 × 4 × 3 × 2 × 1)",
                        codeTitle: "RecursionDemo.java",
                        code: `public class RecursionDemo {
    static int factorial(int n) {
        if (n <= 1) return 1;          // ✅ Base Case (stops recursion!)
        return n * factorial(n - 1);   // Recursive Call
    }

    public static void main(String[] args) {
        System.out.println("5! = " + factorial(5));
    }
}`,
                        output: `5! = 120`,
                        dryRun: "Call stack unwinds cleanly:<br><code>factorial(5)</code> → <code>5 * factorial(4)</code> → <code>4 * factorial(3)</code> → <code>3 * factorial(2)</code> → <code>2 * factorial(1)</code> → returns <code>1</code> → <code>2 * 1 = 2</code> → <code>3 * 2 = 6</code> → <code>4 * 6 = 24</code> → <code>5 * 24 = 120</code>!",
                        tip: "Forgetting the Base Case causes infinite self-calls until JVM memory runs out and crashes with <code>StackOverflowError</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the Base Case so sumDown(n) stops cleanly at 0:",
                    template: `static int sumDown(int n) {
    if (n <= ___0___) return 0;
    return n + sumDown(n - ___1___);
}`,
                    answers: ["0", "1"],
                    hint: "Stop when n reaches 0, and decrease n by 1 on each call."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 5: OOP FOUNDATIONS & ENCAPSULATION (LESSONS 21 - 25)
    // =========================================================================
    {
        moduleTitle: "5. OOP Foundations & Encapsulation",
        track: "OOP",
        lessons: [
            {
                id: "java_oop_classes",
                title: "Classes, Objects & Attributes (new Keyword)",
                track: "OOP",
                intro: "<strong>Object-Oriented Programming (OOP)</strong> models real-world things cleanly. A <strong>Class</strong> is the blueprint; an <strong>Object</strong> is an independent copy built from that blueprint in Heap memory using <code>new</code>.",
                analogy: "A Class is like an architect's house blueprint on paper. Objects are the actual houses built from that blueprint—one can be painted blue and another white without affecting each other!",
                sections: [
                    {
                        heading: "Creating Multiple Objects from One Class",
                        codeTitle: "StudentDemo.java",
                        code: `class Student {
    String name;   // Attribute (field)
    int marks;

    void showResult() {
        System.out.println(name + " scored " + marks + "/100");
    }
}

public class StudentDemo {
    public static void main(String[] args) {
        Student s1 = new Student(); // Object 1
        s1.name = "Priya";
        s1.marks = 92;

        Student s2 = new Student(); // Object 2 (independent memory!)
        s2.name = "Bikash";
        s2.marks = 84;

        s1.showResult();
        s2.showResult();
    }
}`,
                        output: `Priya scored 92/100
Bikash scored 84/100`,
                        dryRun: "Each <code>new Student()</code> call allocates a separate object in Heap memory with its own <code>name</code> and <code>marks</code> fields. Modifying <code>s2.marks</code> never touches <code>s1.marks</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Create a new object named 'myCar' from the Car class:",
                    template: `Car myCar = ___0___ Car();`,
                    answers: ["new"],
                    hint: "3-letter keyword used to instantiate objects in Java."
                }
            },
            {
                id: "java_constructors_this",
                title: "Constructors, Overloading & the 'this' Keyword",
                track: "OOP",
                intro: "Manually assigning fields line-by-line after <code>new</code> is tedious and error-prone. A <strong>Constructor</strong> runs automatically during <code>new</code> to guarantee every object starts in a valid state!",
                sections: [
                    {
                        heading: "Parameterized Constructor & 'this'",
                        codeTitle: "BookDemo.java",
                        code: `class Book {
    String title;
    int price;

    // Constructor 1 (2 parameters)
    Book(String title, int price) {
        this.title = title; // 'this.title' = object field; 'title' = parameter
        this.price = price;
    }

    // Constructor 2 (Overloaded: default price = 250)
    Book(String title) {
        this(title, 250); // Calls Constructor 1 cleanly!
    }

    void printInfo() {
        System.out.println(title + " - Rs. " + price);
    }
}

public class BookDemo {
    public static void main(String[] args) {
        Book b1 = new Book("Java Core", 499);
        Book b2 = new Book("DSA Notes");
        b1.printInfo();
        b2.printInfo();
    }
}`,
                        output: `Java Core - Rs. 499
DSA Notes - Rs. 250`,
                        dryRun: "A constructor has the <strong>exact same name as the class</strong> and <strong>NO return type</strong> (not even <code>void</code>!). <code>this(title, 250)</code> chains into the main constructor to avoid duplicate code.",
                        tip: "If you write NO constructors, Java creates a hidden default no-arg constructor for you. The moment you write ANY custom constructor, that hidden default disappears unless you define it yourself!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which statement is TRUE about a Java Constructor?",
                    options: [
                        "It must have return type void",
                        "It must have the exact same name as its class and NO return type",
                        "It can only be called manually after creating the object",
                        "A class can never have more than one constructor"
                    ],
                    correctIndex: 1,
                    explanation: "Constructors match the class name exactly, declare no return type, and run automatically when 'new' creates an object."
                }
            },
            {
                id: "java_static_final",
                title: "static vs Instance Members",
                track: "OOP",
                intro: "Every normal field belongs to a single object. Adding <code>static</code> makes a field or method belong to the <strong>entire Class</strong>—shared by every object with only one copy in memory!",
                sections: [
                    {
                        heading: "Counting Total Objects Created with static",
                        codeTitle: "StaticCounterDemo.java",
                        code: `class Trainee {
    String name;                 // Instance field (unique per object)
    static int totalCount = 0;   // Static field (ONE shared counter!)

    Trainee(String name) {
        this.name = name;
        totalCount++;            // Increments shared class counter
    }

    static void showTotal() {    // Static method: call via ClassName.method()
        System.out.println("Total Trainees Enrolled: " + totalCount);
    }
}

public class StaticCounterDemo {
    public static void main(String[] args) {
        new Trainee("Aarav");
        new Trainee("Diya");
        new Trainee("Kiran");
        Trainee.showTotal();     // Called directly on the class!
    }
}`,
                        output: `Total Trainees Enrolled: 3`,
                        dryRun: "Each <code>new Trainee(...)</code> runs the constructor and increments the single shared <code>Trainee.totalCount</code> from <code>0 → 1 → 2 → 3</code>. Remember: a <code>static</code> method cannot directly access non-static instance variables like <code>this.name</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Declare a shared class-level variable 'collegeName' that belongs to the class instead of individual objects:",
                    template: `___0___ String collegeName = "Excellent Institute";`,
                    answers: ["static"],
                    hint: "6-letter keyword for class-level shared members."
                }
            },
            {
                id: "java_encapsulation",
                title: "Access Modifiers & Encapsulation (Getters/Setters)",
                track: "OOP",
                intro: "<strong>Encapsulation</strong> is OOP's security shield: hide sensitive fields using <code>private</code> and allow controlled access only through validated public methods (<strong>Getters &amp; Setters</strong>).",
                sections: [
                    {
                        heading: "Access Modifiers Quick Table",
                        table: {
                            headers: ["Modifier", "Same Class", "Same Package", "Subclass", "Everywhere"],
                            rows: [
                                ["<code>public</code>", "✅", "✅", "✅", "✅"],
                                ["<code>protected</code>", "✅", "✅", "✅", "❌"],
                                ["<em>default (none)</em>", "✅", "✅", "❌", "❌"],
                                ["<code>private</code>", "✅", "❌", "❌", "❌"]
                            ]
                        }
                    },
                    {
                        heading: "BankAccount Protecting Balance via Encapsulation",
                        codeTitle: "BankAccountDemo.java",
                        code: `class BankAccount {
    private double balance = 1000.0; // Hidden from outside classes!

    public double getBalance() {     // Getter (Read-only view)
        return balance;
    }

    public void deposit(double amount) { // Validated Setter / Mutator
        if (amount > 0) {
            balance += amount;
            System.out.println("Deposited Rs. " + amount);
        } else {
            System.out.println("Blocked: Deposit must be positive!");
        }
    }
}

public class BankAccountDemo {
    public static void main(String[] args) {
        BankAccount acc = new BankAccount();
        acc.deposit(-500);  // Safely rejected!
        acc.deposit(2500);
        System.out.println("Final Balance: Rs. " + acc.getBalance());
    }
}`,
                        output: `Blocked: Deposit must be positive!
Deposited Rs. 2500.0
Final Balance: Rs. 3500.0`,
                        dryRun: "Because <code>balance</code> is <code>private</code>, external code cannot accidentally write <code>acc.balance = -99999;</code>. Every change must pass through <code>deposit()</code>'s validation check!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Hide the 'pin' field so only methods inside the AtmCard class can access it:",
                    template: `class AtmCard {
    ___0___ int pin = 4821;
}`,
                    answers: ["private"],
                    hint: "Most restrictive access modifier (7 letters)."
                }
            },
            {
                id: "java_packages_enums",
                title: "Packages, Imports & Enums",
                track: "OOP",
                intro: "<strong>Packages</strong> organize large projects into clean namespaces (like folders), while <strong>Enums</strong> represent a fixed set of type-safe constants like order statuses or difficulty levels.",
                sections: [
                    {
                        heading: "Using enum Inside a Switch",
                        codeTitle: "EnumDemo.java",
                        code: `enum OrderStatus {
    PLACED, SHIPPED, DELIVERED, CANCELLED
}

public class EnumDemo {
    public static void main(String[] args) {
        OrderStatus current = OrderStatus.SHIPPED;

        String msg = switch (current) {
            case PLACED    -> "Order received!";
            case SHIPPED   -> "Out for delivery in Odisha!";
            case DELIVERED -> "Delivered safely!";
            case CANCELLED -> "Order cancelled.";
        };

        System.out.println(current + " -> " + msg);
    }
}`,
                        output: `SHIPPED -> Out for delivery in Odisha!`,
                        dryRun: "Unlike plain strings (where a typo like <code>\"SHIPED\"</code> fails silently), an <code>enum</code> catches typos instantly at compile time—and <code>OrderStatus.values()</code> returns all constants as an array!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Why is an 'enum' better than plain String values for fixed choices like LOW, MEDIUM, HIGH?",
                    options: [
                        "Enums prevent spelling typos at compile time and only allow valid predefined constants",
                        "Enums don't need semicolons anywhere in Java",
                        "Strings cannot be used in switch statements",
                        "Enums automatically connect to the internet"
                    ],
                    correctIndex: 0,
                    explanation: "Enums enforce strict compile-time type safety over a fixed list of allowed values."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 6: INHERITANCE, POLYMORPHISM & INTERFACES (LESSONS 26 - 30)
    // =========================================================================
    {
        moduleTitle: "6. Inheritance, Polymorphism & Interfaces",
        track: "OOP",
        lessons: [
            {
                id: "java_inheritance",
                title: "Inheritance: extends, super & IS-A Relationship",
                track: "OOP",
                intro: "<strong>Inheritance</strong> lets a child class (<strong>Subclass</strong>) inherit fields and methods from a parent class (<strong>Superclass</strong>) using <code>extends</code>—reusing shared code cleanly.",
                sections: [
                    {
                        heading: "Parent Vehicle -> Child ElectricCar using super()",
                        codeTitle: "InheritanceDemo.java",
                        code: `class Vehicle {
    String brand;
    Vehicle(String brand) {
        this.brand = brand;
    }
    void honk() {
        System.out.println(brand + ": Beep beep!");
    }
}

class ElectricCar extends Vehicle {
    int batteryKwh;

    ElectricCar(String brand, int batteryKwh) {
        super(brand); // Calls Parent Vehicle(String) constructor FIRST!
        this.batteryKwh = batteryKwh;
    }

    void specs() {
        System.out.println(brand + " EV (" + batteryKwh + " kWh)");
    }
}

public class InheritanceDemo {
    public static void main(String[] args) {
        ElectricCar ev = new ElectricCar("Tata Nexon", 40);
        ev.honk();  // Inherited from Vehicle!
        ev.specs(); // Defined in ElectricCar!
    }
}`,
                        output: `Tata Nexon: Beep beep!
Tata Nexon EV (40 kWh)`,
                        dryRun: "<code>super(brand)</code> MUST be the very first statement inside the child constructor so the parent portion of the object is initialized before the child adds <code>batteryKwh</code>."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Make class Dog inherit from class Animal and call Animal's constructor:",
                    template: `class Dog ___0___ Animal {
    Dog(String name) { ___1___(name); }
}`,
                    answers: ["extends", "super"],
                    hint: "extends inherits a class; super() invokes the parent constructor."
                }
            },
            {
                id: "java_polymorphism",
                title: "Runtime Polymorphism & Method Overriding (@Override)",
                track: "OOP",
                intro: "<strong>Polymorphism</strong> lets a parent reference hold different child objects and automatically call each child's specialized version of an overridden method at runtime!",
                sections: [
                    {
                        heading: "One Parent Array, Multiple Payment Behaviors",
                        codeTitle: "PolymorphismDemo.java",
                        code: `class Payment {
    void pay(int amount) {
        System.out.println("Paying Rs. " + amount);
    }
}

class UpiPayment extends Payment {
    @Override
    void pay(int amount) {
        System.out.println("UPI Paid Rs. " + amount + " via QR scan");
    }
}

class CardPayment extends Payment {
    @Override
    void pay(int amount) {
        System.out.println("Card Paid Rs. " + amount + " via OTP");
    }
}

public class PolymorphismDemo {
    public static void main(String[] args) {
        Payment[] orders = { new UpiPayment(), new CardPayment() };
        for (Payment p : orders) {
            p.pay(500); // Dynamic Dispatch runs the actual child's method!
        }
    }
}`,
                        output: `UPI Paid Rs. 500 via QR scan
Card Paid Rs. 500 via OTP`,
                        dryRun: "Even though the loop variable type is <code>Payment</code>, the JVM looks at the real object in Heap memory at runtime (<code>UpiPayment</code> first, then <code>CardPayment</code>) and runs its overridden <code>pay()</code> method!",
                        tip: "Always write <code>@Override</code> above overridden methods—if you misspell the method name, the compiler warns you immediately instead of silently creating a separate method!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Method Overloading happens at Compile Time. When is Method Overriding resolved?",
                    options: [
                        "At Runtime (Dynamic Dispatch / Runtime Polymorphism)",
                        "Before installing the JDK",
                        "Never in Java",
                        "Only inside comments"
                    ],
                    correctIndex: 0,
                    explanation: "Java resolves overridden methods dynamically at runtime based on the actual object instance."
                }
            },
            {
                id: "java_abstract_classes",
                title: "Abstraction & Abstract Classes",
                track: "OOP",
                intro: "Sometimes a parent class is too general to exist on its own (you can draw a <em>Circle</em> or <em>Rectangle</em>, never a generic <em>Shape</em>!). Marking it <code>abstract</code> enforces that every subclass implements required methods.",
                sections: [
                    {
                        heading: "Abstract Shape Template",
                        codeTitle: "AbstractDemo.java",
                        code: `abstract class Shape {
    abstract double area(); // No body! Every child MUST implement this.

    void printArea() {      // Regular shared concrete method
        System.out.printf("Area = %.2f%n", area());
    }
}

class Circle extends Shape {
    double r;
    Circle(double r) { this.r = r; }

    @Override
    double area() { return Math.PI * r * r; }
}

public class AbstractDemo {
    public static void main(String[] args) {
        // Shape s = new Shape();  <-- ❌ COMPILE ERROR! Cannot instantiate abstract class
        Shape c = new Circle(5);
        c.printArea();
    }
}`,
                        output: `Area = 78.54`,
                        dryRun: "<code>Shape</code> shares the concrete <code>printArea()</code> method with every child while forcing each subclass to supply its own exact <code>area()</code> formula."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Declare an abstract class Employee with an abstract method calculateSalary():",
                    template: `___0___ class Employee {
    ___1___ double calculateSalary();
}`,
                    answers: ["abstract", "abstract"],
                    hint: "Both the class and the body-less method use the exact same 8-letter keyword."
                }
            },
            {
                id: "java_interfaces",
                title: "Interfaces & Multiple Implementation",
                track: "OOP",
                intro: "A Java class can <code>extend</code> only ONE parent class, but it can <code>implement</code> as many <strong>Interfaces</strong> as needed—defining clean capability contracts like <code>Printable</code>, <code>Comparable</code>, or <code>Runnable</code>.",
                sections: [
                    {
                        heading: "Implementing Multiple Interfaces",
                        codeTitle: "InterfaceDemo.java",
                        code: `interface Camera {
    void takePhoto(); // Implicitly public & abstract
}

interface GpsTracker {
    void getLocation();
}

class SmartPhone implements Camera, GpsTracker {
    @Override
    public void takePhoto() {
        System.out.println("Photo captured (48MP)!");
    }

    @Override
    public void getLocation() {
        System.out.println("GPS: Bhubaneswar, Odisha");
    }
}

public class InterfaceDemo {
    public static void main(String[] args) {
        SmartPhone phone = new SmartPhone();
        phone.takePhoto();
        phone.getLocation();
    }
}`,
                        output: `Photo captured (48MP)!
GPS: Bhubaneswar, Odisha`,
                        dryRun: "Notice every implemented interface method MUST be marked <code>public</code> in the implementing class! Since Java 8, interfaces can also include optional <code>default</code> methods with a body."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Connect class Printer to the Printable interface:",
                    template: `class Printer ___0___ Printable {
    public void print() { System.out.println("Printing..."); }
}`,
                    answers: ["implements"],
                    hint: "Classes extend a class, and 'implements' an interface."
                }
            },
            {
                id: "java_inner_object",
                title: "Inner Classes & Overriding toString()",
                track: "OOP",
                intro: "Every Java class automatically inherits from <code>java.lang.Object</code>. Overriding <code>toString()</code> turns ugly default printouts like <code>Product@3f99bd52</code> into clean human-readable output, and <strong>Inner Classes</strong> keep helper classes neatly bundled inside their outer class.",
                sections: [
                    {
                        heading: "Clean Object Printing with @Override toString()",
                        codeTitle: "ToStringDemo.java",
                        code: `class Product {
    String name;
    int price;

    Product(String name, int price) {
        this.name = name;
        this.price = price;
    }

    @Override
    public String toString() {
        return name + " (Rs. " + price + ")";
    }
}

public class ToStringDemo {
    public static void main(String[] args) {
        Product p = new Product("Mechanical Keyboard", 2499);
        System.out.println(p); // Automatically calls p.toString()!
    }
}`,
                        output: `Mechanical Keyboard (Rs. 2499)`,
                        dryRun: "Whenever you pass an object to <code>System.out.println(obj)</code> or concatenate it with a String, Java automatically calls its <code>toString()</code> method!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which root class does EVERY class in Java implicitly inherit from?",
                    options: ["java.lang.Object", "java.util.Scanner", "java.lang.Math", "java.io.File"],
                    correctIndex: 0,
                    explanation: "java.lang.Object is the universal superclass of all Java classes, providing toString(), equals(), and hashCode()."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 7: EXCEPTIONS, FILE I/O & COLLECTIONS (LESSONS 31 - 35)
    // =========================================================================
    {
        moduleTitle: "7. Exceptions, Files & Collections",
        track: "DATA_FILES",
        lessons: [
            {
                id: "java_exceptions",
                title: "Exception Handling: try, catch, finally & throw",
                track: "DATA_FILES",
                intro: "Good programs don't crash on bad user input or missing files—they catch <strong>Exceptions</strong> gracefully, show clear messages, and clean up safely in <code>finally</code>.",
                sections: [
                    {
                        heading: "Catching Specific Exceptions + Custom throw",
                        codeTitle: "ExceptionDemo.java",
                        code: `public class ExceptionDemo {
    static void checkAge(int age) {
        if (age < 18) {
            throw new IllegalArgumentException("Must be 18+ to register!");
        }
        System.out.println("Registration allowed for age " + age);
    }

    public static void main(String[] args) {
        try {
            int result = 100 / 0; // Triggers ArithmeticException
            System.out.println(result);
        } catch (ArithmeticException e) {
            System.out.println("Math Error caught: " + e.getMessage());
        } finally {
            System.out.println("finally block ALWAYS runs!");
        }

        try {
            checkAge(15);
        } catch (IllegalArgumentException e) {
            System.out.println("Validation failed: " + e.getMessage());
        }
    }
}`,
                        output: `Math Error caught: / by zero
finally block ALWAYS runs!
Validation failed: Must be 18+ to register!`,
                        dryRun: "Always place <strong>more specific</strong> catch blocks (like <code>ArithmeticException</code>) BEFORE a general <code>catch (Exception e)</code> block—otherwise the specific block becomes unreachable!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Complete the block that catches an error and the cleanup block that always runs:",
                    template: `try {
    int x = 10 / 0;
} ___0___ (ArithmeticException e) {
    System.out.println("Cannot divide by zero!");
} ___1___ {
    System.out.println("Done!");
}`,
                    answers: ["catch", "finally"],
                    hint: "catch handles the exception; finally always executes."
                }
            },
            {
                id: "java_file_io",
                title: "File Handling: Writing & Reading Files Safely",
                track: "DATA_FILES",
                intro: "Variables vanish when a program closes. <strong>File I/O</strong> saves notes, logs, and CSV records permanently on disk—and <strong>try-with-resources</strong> ensures files are automatically closed!",
                sections: [
                    {
                        heading: "Write & Read Text with try-with-resources",
                        codeTitle: "FileDemo.java",
                        code: `import java.io.*;
import java.util.Scanner;

public class FileDemo {
    public static void main(String[] args) {
        // 1. Write to file (try-with-resources auto-closes FileWriter!)
        try (FileWriter fw = new FileWriter("notes.txt")) {
            fw.write("Line 1: Java File I/O is clean!\\n");
            fw.write("Line 2: Always close resources.\\n");
        } catch (IOException e) {
            System.out.println("Write failed: " + e.getMessage());
        }

        // 2. Read back line-by-line
        try (Scanner reader = new Scanner(new File("notes.txt"))) {
            while (reader.hasNextLine()) {
                System.out.println(reader.nextLine());
            }
        } catch (FileNotFoundException e) {
            System.out.println("File not found!");
        }
    }
}`,
                        output: `Line 1: Java File I/O is clean!
Line 2: Always close resources.`,
                        dryRun: "Pass <code>true</code> as the second argument—<code>new FileWriter(\"notes.txt\", true)</code>—whenever you want to <strong>append</strong> new lines instead of overwriting existing file contents!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What happens when you open a FileWriter inside a try-with-resources header: try (FileWriter fw = new FileWriter(\"a.txt\")) { ... }?",
                    options: [
                        "The file is deleted immediately",
                        "Java automatically closes the FileWriter when the try block finishes, even if an exception occurs",
                        "You must never catch IOException",
                        "It only works on PDF files"
                    ],
                    correctIndex: 1,
                    explanation: "try-with-resources automatically calls close() on any AutoCloseable resource, preventing file-handle leaks."
                }
            },
            {
                id: "java_arraylist_linkedlist",
                title: "ArrayList & LinkedList (Dynamic Resizable Lists)",
                track: "DATA_FILES",
                intro: "Arrays cannot grow once created. <strong><code>ArrayList</code></strong> automatically resizes as you add or remove elements—making it the #1 collection used in real Java and Android apps!",
                sections: [
                    {
                        heading: "Essential ArrayList Operations",
                        codeTitle: "ArrayListDemo.java",
                        code: `import java.util.ArrayList;
import java.util.Collections;

public class ArrayListDemo {
    public static void main(String[] args) {
        ArrayList<String> courses = new ArrayList<>();
        courses.add("Python");
        courses.add("Java");
        courses.add("SQL");
        courses.set(0, "AI & Python"); // Update index 0

        Collections.sort(courses);     // Alphabetical sort!
        System.out.println("Sorted (" + courses.size() + "): " + courses);
        System.out.println("First item: " + courses.get(0));

        courses.remove("SQL");
        System.out.println("After remove: " + courses);
    }
}`,
                        output: `Sorted (3): [AI & Python, Java, SQL]
First item: AI & Python
After remove: [AI & Python, Java]`,
                        dryRun: "Notice the method differences vs plain arrays: Arrays use <code>arr.length</code> and <code>arr[0]</code>, while <code>ArrayList</code> uses <code>list.size()</code> and <code>list.get(0)</code>! Use <code>LinkedList</code> when frequently adding/removing at the front (<code>addFirst()</code> / <code>removeFirst()</code>)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Add \"Odisha\" to an ArrayList named states and check how many items it holds:",
                    template: `states.___0___("Odisha");
int count = states.___1___();`,
                    answers: ["add", "size"],
                    hint: "add() inserts an element; size() returns the number of items."
                }
            },
            {
                id: "java_sets_unique",
                title: "HashSet, LinkedHashSet & TreeSet (No Duplicates)",
                track: "DATA_FILES",
                intro: "Whenever you need a collection that guarantees <strong>every element is unique</strong>—such as distinct visitor IDs, tags, or roll numbers—use a <code>Set</code>.",
                sections: [
                    {
                        heading: "Removing Duplicates Automatically with HashSet & TreeSet",
                        codeTitle: "SetDemo.java",
                        code: `import java.util.HashSet;
import java.util.TreeSet;

public class SetDemo {
    public static void main(String[] args) {
        HashSet<String> tags = new HashSet<>();
        tags.add("Java");
        tags.add("OOP");
        tags.add("Java"); // Duplicate ignored automatically!

        System.out.println("Unique count: " + tags.size());
        System.out.println("Has OOP? " + tags.contains("OOP"));

        // TreeSet automatically keeps unique items SORTED!
        TreeSet<Integer> sortedScores = new TreeSet<>();
        sortedScores.add(88);
        sortedScores.add(72);
        sortedScores.add(95);
        sortedScores.add(72); // Ignored!
        System.out.println("TreeSet (Sorted & Unique): " + sortedScores);
    }
}`,
                        output: `Unique count: 2
Has OOP? true
TreeSet (Sorted & Unique): [72, 88, 95]`,
                        dryRun: "<code>HashSet.contains()</code> runs in instant <code>O(1)</code> average time (way faster than scanning a huge <code>ArrayList</code>!), while <code>TreeSet</code> keeps items sorted in <code>O(log n)</code> time."
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which Set implementation automatically keeps unique elements sorted in ascending order?",
                    options: ["HashSet", "TreeSet", "ArrayList", "Scanner"],
                    correctIndex: 1,
                    explanation: "TreeSet stores unique elements in a sorted tree structure (ascending natural order by default)."
                }
            },
            {
                id: "java_hashmap_sorting",
                title: "HashMap (Key-Value Lookup) & Custom Sorting",
                track: "DATA_FILES",
                intro: "<strong><code>HashMap&lt;K, V&gt;</code></strong> maps unique keys to values with blazing-fast lookup—perfect for word frequency counters, caching, phonebooks, and student roll-number lookup!",
                sections: [
                    {
                        heading: "Word Frequency Counter + Custom Sorting",
                        codeTitle: "HashMapDemo.java",
                        code: `import java.util.*;

public class HashMapDemo {
    public static void main(String[] args) {
        HashMap<String, Integer> stock = new HashMap<>();
        stock.put("Mouse", 25);
        stock.put("Keyboard", 14);
        stock.put("Mouse", 30); // Same key updates value to 30!

        System.out.println("Mouse qty  : " + stock.get("Mouse"));
        System.out.println("Webcam qty : " + stock.getOrDefault("Webcam", 0));

        // Iterate cleanly through Key-Value entries:
        for (Map.Entry<String, Integer> entry : stock.entrySet()) {
            System.out.println(entry.getKey() + " -> " + entry.getValue());
        }

        // Custom Comparator sort (descending order):
        List<Integer> nums = new ArrayList<>(List.of(12, 45, 7, 30));
        nums.sort((a, b) -> b - a);
        System.out.println("Descending: " + nums);
    }
}`,
                        output: `Mouse qty  : 30
Webcam qty : 0
Keyboard -> 14
Mouse -> 30
Descending: [45, 30, 12, 7]`,
                        dryRun: "<code>getOrDefault(\"Webcam\", 0)</code> prevents a <code>NullPointerException</code> by returning <code>0</code> when a key doesn't exist yet—super handy for frequency counters: <code>map.put(w, map.getOrDefault(w, 0) + 1);</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Insert key \"India\" with value \"New Delhi\" into a HashMap named capitals, then look it up:",
                    template: `capitals.___0___("India", "New Delhi");
String cap = capitals.___1___("India");`,
                    answers: ["put", "get"],
                    hint: "Maps use put(k, v) to store and get(k) to fetch."
                }
            }
        ]
    },

    // =========================================================================
    // MODULE 8: GENERICS, DATE/TIME, LAMBDAS, STREAMS & THREADS (LESSONS 36 - 40)
    // =========================================================================
    {
        moduleTitle: "8. Generics, Lambdas & Threads",
        track: "ADVANCED",
        lessons: [
            {
                id: "java_wrappers",
                title: "Wrapper Classes, Autoboxing & Parsing Strings",
                track: "ADVANCED",
                intro: "Because Java Collections require objects instead of primitives, every primitive has a <strong>Wrapper Class</strong> (<code>int → Integer</code>, <code>double → Double</code>, <code>boolean → Boolean</code>) that also provides essential String-to-number parsing utilities.",
                sections: [
                    {
                        heading: "Autoboxing & String-to-Number Conversion",
                        codeTitle: "WrapperDemo.java",
                        code: `import java.util.ArrayList;

public class WrapperDemo {
    public static void main(String[] args) {
        ArrayList<Integer> scores = new ArrayList<>();
        scores.add(95);               // Autoboxing: primitive int -> Integer object
        int first = scores.get(0);    // Unboxing: Integer object -> primitive int

        String feeText = "4500";
        int fee = Integer.parseInt(feeText);         // String -> int
        double tax = Double.parseDouble("810.50");   // String -> double

        System.out.println("First score: " + first);
        System.out.println("Total Payable: Rs. " + (fee + tax));
    }
}`,
                        output: `First score: 95
Total Payable: Rs. 5310.5`,
                        dryRun: "If someone passes non-numeric text like <code>\"abc\"</code> to <code>Integer.parseInt()</code>, Java throws a <code>NumberFormatException</code>—always wrap user-input parsing in a <code>try-catch</code>!"
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Convert the String \"2026\" into an int using the Integer wrapper class:",
                    template: `int year = Integer.___0___("2026");`,
                    answers: ["parseInt"],
                    hint: "Static method starting with 'parse' + 'Int'."
                }
            },
            {
                id: "java_generics",
                title: "Generics (<T>) for Type-Safe Reusable Code",
                track: "ADVANCED",
                intro: "<strong>Generics</strong> let you write one class or method with a type placeholder <code>&lt;T&gt;</code> that works safely for <code>String</code>, <code>Integer</code>, <code>Student</code>, or any class—catching type bugs at compile time!",
                sections: [
                    {
                        heading: "Building a Generic Box<T> & Generic Method",
                        codeTitle: "GenericsDemo.java",
                        code: `class Box<T> {
    private T item;
    public void set(T item) { this.item = item; }
    public T get() { return item; }
}

public class GenericsDemo {
    // Generic method works with ANY array type!
    static <T> void printFirst(T[] arr) {
        if (arr.length > 0) System.out.println("First: " + arr[0]);
    }

    public static void main(String[] args) {
        Box<String> nameBox = new Box<>();
        nameBox.set("Excellent Institute");
        System.out.println(nameBox.get());

        Box<Integer> codeBox = new Box<>();
        codeBox.set(761126);
        System.out.println("PIN: " + codeBox.get());

        String[] langs = {"Java", "Kotlin", "Python"};
        printFirst(langs);
    }
}`,
                        output: `Excellent Institute
PIN: 761126
First: Java`,
                        dryRun: "<code>Box&lt;String&gt;</code> locks <code>T</code> to <code>String</code>, so accidentally calling <code>nameBox.set(123)</code> produces an instant compile error instead of a crash in production!"
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "What is the main benefit of Java Generics like ArrayList<String> or Box<T>?",
                    options: [
                        "Compile-time type safety and code reusability without manual casting",
                        "They allow storing primitive int directly without wrapper classes",
                        "They delete unused files automatically",
                        "They replace the main() method"
                    ],
                    correctIndex: 0,
                    explanation: "Generics catch wrong-type bugs at compile time and eliminate unsafe manual object casts."
                }
            },
            {
                id: "java_datetime_regex",
                title: "Modern Date & Time (java.time) & Regular Expressions",
                track: "ADVANCED",
                intro: "Modern Java replaces legacy date bugs with the immutable <code>java.time</code> API (<code>LocalDate</code>, <code>LocalDateTime</code>, <code>DateTimeFormatter</code>), while <strong>Regex</strong> validates phone numbers, PIN codes, and emails in one clean line.",
                sections: [
                    {
                        heading: "Formatting Indian Dates & Validating a 10-Digit Mobile Number",
                        codeTitle: "DateAndRegexDemo.java",
                        code: `import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.regex.Pattern;

public class DateAndRegexDemo {
    public static void main(String[] args) {
        LocalDate today = LocalDate.of(2026, 12, 26);
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd-MM-yyyy");
        System.out.println("Formatted Date: " + today.format(fmt));
        System.out.println("After 10 Days : " + today.plusDays(10).format(fmt));

        // Regex check: Indian 10-digit mobile starting with 6, 7, 8, or 9
        String regex = "^[6-9][0-9]{9}$";
        System.out.println("9876543210 valid? " + Pattern.matches(regex, "9876543210"));
        System.out.println("12345 valid?      " + Pattern.matches(regex, "12345"));
    }
}`,
                        output: `Formatted Date: 26-12-2026
After 10 Days : 05-01-2027
9876543210 valid? true
12345 valid?      false`,
                        dryRun: "<code>^[6-9][0-9]{9}$</code> checks: start of string (<code>^</code>), first digit 6–9, followed by exactly 9 digits 0–9, then end of string (<code>$</code>)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Format a LocalDate into Indian day-month-year style (like 26-12-2026):",
                    template: `DateTimeFormatter fmt = DateTimeFormatter.ofPattern("___0___");`,
                    answers: ["dd-MM-yyyy"],
                    hint: "Lowercase dd for day, UPPERCASE MM for month (lowercase mm means minutes!), lowercase yyyy for year."
                }
            },
            {
                id: "java_lambdas_streams",
                title: "Lambda Expressions & Streams API (Java 8+)",
                track: "ADVANCED",
                intro: "<strong>Lambda Expressions</strong> (<code>param -&gt; expression</code>) write concise functions inline, and the <strong>Streams API</strong> lets you filter, transform, and sort collections in readable pipelines without bulky nested loops!",
                sections: [
                    {
                        heading: "Filter, Transform & Sort with Streams",
                        codeTitle: "StreamsDemo.java",
                        code: `import java.util.List;

public class StreamsDemo {
    public static void main(String[] args) {
        List<Integer> marks = List.of(45, 88, 72, 95, 31, 80);

        // Find passing distinctions (>= 75), add 2 grace marks, and sort!
        List<Integer> toppers = marks.stream()
            .filter(m -> m >= 75)      // Keep 88, 95, 80
            .map(m -> Math.min(100, m + 2))
            .sorted()
            .toList();

        System.out.println("Original : " + marks);
        System.out.println("Toppers  : " + toppers);
        toppers.forEach(m -> System.out.print(m + " "));
    }
}`,
                        output: `Original : [45, 88, 72, 95, 31, 80]
Toppers  : [82, 90, 97]
82 90 97 `,
                        dryRun: "Streams NEVER mutate the original list—they produce a brand-new result cleanly by chaining <code>filter()</code> (select), <code>map()</code> (transform), and <code>sorted()</code> (order)."
                    }
                ],
                exercise: {
                    type: "blank",
                    prompt: "Use a lambda expression inside filter() to keep only numbers greater than 50:",
                    template: `nums.stream().___0___(n ___1___ n > 50).toList();`,
                    answers: ["filter", "->"],
                    hint: "Stream method is filter; lambda arrow operator is ->."
                }
            },
            {
                id: "java_threads_capstone",
                title: "Multithreading (Runnable & Thread) + Java Mastery Roadmap",
                track: "ADVANCED",
                intro: "<strong>Multithreading</strong> lets your Java or Android app run multiple tasks concurrently—for example, downloading a file on a background thread while keeping UI buttons smooth and responsive!",
                sections: [
                    {
                        heading: "Starting Background Threads with Runnable",
                        codeTitle: "ThreadDemo.java",
                        code: `public class ThreadDemo {
    public static void main(String[] args) throws InterruptedException {
        // Preferred way: pass a Runnable lambda to Thread!
        Thread worker = new Thread(() -> {
            for (int i = 1; i <= 3; i++) {
                System.out.println("Background Task Step " + i);
            }
        });

        worker.start(); // ✅ Launches a REAL parallel thread!
        worker.join();  // Wait until background thread finishes cleanly
        System.out.println("All tasks completed!");
    }
}`,
                        output: `Background Task Step 1
Background Task Step 2
Background Task Step 3
All tasks completed!`,
                        dryRun: "<strong>Classic Interview Trap:</strong> Always call <code>worker.start()</code>—NEVER <code>worker.run()</code>! Calling <code>run()</code> directly executes normally on the main thread without creating a new thread at all.",
                        tip: "Prefer implementing <code>Runnable</code> over <code>extends Thread</code> because Java only allows extending ONE class—so implementing <code>Runnable</code> keeps your class free to extend another superclass!"
                    },
                    {
                        heading: "🎓 Your Java Developer Mastery Roadmap",
                        bullets: [
                            "<strong>Core Java Solid:</strong> Master Variables, Strings (<code>.equals()</code>), Loops, Arrays, Methods, Recursion &amp; Scanner input.",
                            "<strong>OOP Architect:</strong> Design clean classes with <code>private</code> encapsulation, Constructors, Inheritance, Polymorphism &amp; Interfaces.",
                            "<strong>Real-World Builder:</strong> Combine <code>ArrayList</code>/<code>HashMap</code>, <code>try-with-resources</code> File I/O, Lambdas, and Multithreading—then advance to <strong>Android App Development</strong>, <strong>DSA</strong>, or <strong>Spring Boot Backend APIs</strong>!"
                        ]
                    }
                ],
                exercise: {
                    type: "mcq",
                    prompt: "Which method must you call on a Thread object 't' to actually launch a new concurrent thread?",
                    options: ["t.run()", "t.start()", "t.begin()", "t.execute()"],
                    correctIndex: 1,
                    explanation: "t.start() allocates a new call stack and launches a concurrent thread that then invokes run()."
                }
            }
        ]
    }
];
