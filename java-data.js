// java-data.js
// Excellent Institute - Ultimate Java Programming Masterclass Syllabus (12 Chapters + Chapter 13 Deep Mode)

const javaBookData = [
    // =========================================================================
    // PART A: CORE JAVA FUNDAMENTALS (CHAPTERS 1 - 6)
    // =========================================================================
    {
        id: "chapter1",
        title: "Chapter 1: Java Introduction, JVM & First Program",
        topics: [
            {
                heading: "What is Java & Why Learn It?",
                text: "<strong>Java</strong> is one of the world's most popular, secure, and versatile object-oriented programming languages (created in 1995 and maintained by Oracle). It powers billions of devices—including <strong>Android apps</strong>, banking backends, enterprise web servers (Spring Boot), e-commerce platforms, and desktop software. Java's famous motto is <strong>WORA — Write Once, Run Anywhere</strong>: compile your code once, and it runs smoothly on Windows, macOS, and Linux without rewriting it.",
                shortcut: "WORA = Write Once, Run Anywhere (powered by Java Bytecode + JVM)",
                imgSrc: "images/java-01-intro.jpg"
            },
            {
                heading: "JDK vs JRE vs JVM Explained Simply",
                text: "Every Java beginner sees three acronyms right away:<br>• <strong>JVM (Java Virtual Machine):</strong> The engine that reads compiled Java <em>bytecode</em> (<code>.class</code> files) and runs it on your specific operating system.<br>• <strong>JRE (Java Runtime Environment):</strong> JVM + standard built-in class libraries needed to <em>run</em> existing Java apps.<br>• <strong>JDK (Java Development Kit):</strong> Everything inside JRE + developer tools like the compiler (<code>javac</code>) and debugger needed to <em>write and compile</em> Java programs.",
                shortcut: "Source (.java) --[javac]--> Bytecode (.class) --[JVM]--> Output on any OS",
                imgSrc: "images/java-02-jdk-jvm.jpg"
            },
            {
                heading: "Anatomy of Your First Java Program",
                text: "Every line of executable Java code must live inside a <strong>class</strong>, and every standalone program starts running inside the <code>main()</code> method. Notice two strict rules: (1) the file name must match the <code>public class</code> name with exact uppercase/lowercase spelling (<code>Main.java</code> for <code>class Main</code>), and (2) every Java statement ends with a semicolon (<code>;</code>).",
                shortcut: "public static void main(String[] args) { System.out.println(\"Hello, Java!\"); }",
                imgSrc: "images/java-03-hello.jpg"
            },
            {
                heading: "Printing Output & Writing Comments",
                text: "Java gives you two everyday print methods:<br>• <code>System.out.println()</code> prints text and automatically moves to a <strong>new line</strong>.<br>• <code>System.out.print()</code> prints text on the <strong>same line</strong> without a line break.<br>To leave human-readable notes that Java ignores while running, use <code>//</code> for a <strong>single-line comment</strong> or <code>/* ... */</code> for a <strong>multi-line comment</strong>.",
                shortcut: "println() = print + new line | // Single-line comment | /* Multi-line */",
                imgSrc: "images/java-04-output-comments.jpg"
            }
        ]
    },
    {
        id: "chapter2",
        title: "Chapter 2: Variables, Data Types & Type Casting",
        topics: [
            {
                heading: "Variables, Naming Rules & Constants (final)",
                text: "A <strong>variable</strong> is a named container in RAM that stores data. Because Java is <strong>statically typed</strong>, you must declare the data type before the variable name: <code>int age = 20;</code>. Variable names (identifiers) are case-sensitive, start with a letter, <code>_</code>, or <code>$</code>, and by convention use <strong>camelCase</strong> (like <code>studentMarks</code>). Put the keyword <code>final</code> in front to lock a variable as a <strong>constant</strong> whose value cannot be changed later (e.g., <code>final double PI = 3.14159;</code>).",
                shortcut: "type variableName = value; | final double GST_RATE = 0.18;",
                imgSrc: "images/java-05-variables.jpg"
            },
            {
                heading: "The 8 Primitive Data Types",
                text: "Java has exactly <strong>8 primitive (built-in) data types</strong> for raw values:<br>• <strong>Whole Numbers:</strong> <code>byte</code> (1 byte), <code>short</code> (2 bytes), <code>int</code> (4 bytes — default choice), <code>long</code> (8 bytes — end with <code>L</code>, e.g., <code>9876543210L</code>).<br>• <strong>Decimal Numbers:</strong> <code>float</code> (4 bytes — end with <code>f</code>) and <code>double</code> (8 bytes — default for decimals like <code>99.5</code>).<br>• <strong>Character & Logic:</strong> <code>char</code> stores a single character in <em>single quotes</em> (<code>'A'</code>), and <code>boolean</code> stores only <code>true</code> or <code>false</code>.",
                shortcut: "Everyday Top 4: int (whole), double (decimal), char ('A'), boolean (true/false)",
                imgSrc: "images/java-06-primitives.jpg"
            },
            {
                heading: "Non-Primitive (Reference) Types & var",
                text: "Unlike primitives (which start with lowercase letters), <strong>Non-Primitive types</strong> start with an uppercase letter and hold references to objects—such as <code>String</code>, Arrays, Classes, and Interfaces. Unlike primitives, non-primitive variables can hold <code>null</code> and have built-in methods (like <code>name.length()</code>). Since Java 10, you can also use <code>var</code> inside methods so Java infers the type automatically from the right-hand value (<code>var city = \"Bhubaneswar\";</code>).",
                shortcut: "Primitive = lowercase (int, double) | Reference = Uppercase (String, Scanner)",
                imgSrc: "images/java-07-reference.jpg"
            },
            {
                heading: "Type Casting (Widening vs Narrowing)",
                text: "Converting one primitive type to another is called <strong>Type Casting</strong>:<br>• <strong>Widening Casting (Automatic):</strong> Moving from a smaller type to a larger type (<code>int</code> → <code>double</code>). Safe with zero data loss: <code>double d = myInt;</code>.<br>• <strong>Narrowing Casting (Manual):</strong> Moving from a larger type to a smaller type (<code>double</code> → <code>int</code>). You must put the target type in parentheses because decimal parts get dropped: <code>int whole = (int) 9.78;</code> gives <code>9</code>.",
                shortcut: "Widening: double d = 9; (Auto) | Narrowing: int n = (int) 9.78; (Manual -> 9)",
                imgSrc: "images/java-08-casting.jpg"
            }
        ]
    },
    {
        id: "chapter3",
        title: "Chapter 3: Operators, Strings & Math Class",
        topics: [
            {
                heading: "Arithmetic, Assignment, Comparison & Logical Operators",
                text: "Java operators let you compute values and compare conditions:<br>• <strong>Arithmetic:</strong> <code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>%</code> (modulus/remainder), <code>++</code> (increment), <code>--</code> (decrement). Remember: dividing two <code>int</code> values drops the decimal (<code>5 / 2</code> gives <code>2</code>, whereas <code>5.0 / 2</code> gives <code>2.5</code>!).<br>• <strong>Assignment:</strong> <code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>.<br>• <strong>Comparison:</strong> <code>==</code>, <code>!=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code> (always return <code>boolean</code>).<br>• <strong>Logical:</strong> <code>&amp;&amp;</code> (AND), <code>||</code> (OR), <code>!</code> (NOT).",
                shortcut: "int / int drops decimals! Use double for accurate division | == compares, = assigns",
                imgSrc: "images/java-09-operators.jpg"
            },
            {
                heading: "Working with Strings & Key String Methods",
                text: "A <code>String</code> holds text inside <strong>double quotes</strong> (<code>\"Excellent Institute\"</code>) and is <strong>immutable</strong> (methods return a new String without modifying the original). Essential methods include <code>.length()</code>, <code>.toUpperCase()</code>, <code>.toLowerCase()</code>, <code>.indexOf(\"Java\")</code>, <code>.charAt(0)</code>, <code>.substring(0, 4)</code>, <code>.trim()</code>, and <code>.replace()</code>. Use <strong>escape sequences</strong> like <code>\\n</code> (new line), <code>\\t</code> (tab), and <code>\\\"</code> (double quote inside text).",
                shortcut: "ALWAYS compare Strings using s1.equals(s2) — NEVER use == for String text!",
                imgSrc: "images/java-10-strings.jpg"
            },
            {
                heading: "String Concatenation & StringBuilder",
                text: "You can join strings using <code>+</code> (e.g., <code>\"Score: \" + 95</code>) or <code>.concat()</code>. Watch out: when adding numbers and strings, Java evaluates left to right, so <code>\"Total: \" + 10 + 20</code> gives <code>\"Total: 1020\"</code> unless you use parentheses: <code>\"Total: \" + (10 + 20)</code>! Inside loops that build large text, use <code>StringBuilder</code> (<code>sb.append(...)</code>) instead of <code>+</code> so Java doesn't create hundreds of wasted temporary String objects.",
                shortcut: "Use (a + b) in println() for math | Use StringBuilder when joining text in loops",
                imgSrc: "images/java-11-stringbuilder.jpg"
            },
            {
                heading: "The Built-In Java Math Class",
                text: "Java's <code>Math</code> class is ready out of the box with no import needed. Handy methods include <code>Math.max(a, b)</code>, <code>Math.min(a, b)</code>, <code>Math.sqrt(64)</code> (returns <code>8.0</code>), <code>Math.abs(-4.7)</code> (returns <code>4.7</code>), <code>Math.pow(2, 3)</code> (returns <code>8.0</code>), and <code>Math.round(4.6)</code>. To generate a random integer between <code>1</code> and <code>100</code>, use <code>(int)(Math.random() * 100) + 1</code>.",
                shortcut: "Math.sqrt(x), Math.pow(a, b), Math.max(a, b), (int)(Math.random() * 101)",
                imgSrc: "images/java-12-math.jpg"
            }
        ]
    },
    {
        id: "chapter4",
        title: "Chapter 4: User Input & Decision Making",
        topics: [
            {
                heading: "Reading Keyboard Input with Scanner",
                text: "To accept input from the user, import <code>java.util.Scanner</code> and create <code>Scanner sc = new Scanner(System.in);</code>. Use <code>sc.nextInt()</code> for integers, <code>sc.nextDouble()</code> for decimals, <code>sc.next()</code> for a single word, and <code>sc.nextLine()</code> for a full sentence with spaces. Classic beginner tip: if you call <code>nextLine()</code> right after <code>nextInt()</code>, add an extra <code>sc.nextLine();</code> first to clear the leftover Enter key!",
                shortcut: "import java.util.Scanner; Scanner sc = new Scanner(System.in);",
                imgSrc: "images/java-13-scanner.jpg"
            },
            {
                heading: "if, else if & else Statements",
                text: "Conditional statements let your program make decisions based on boolean tests:<br>• <code>if (condition)</code> runs only when true.<br>• <code>else if (condition)</code> checks the next condition if earlier ones were false.<br>• <code>else</code> runs as the fallback when every condition above failed.<br>Always wrap multi-line blocks in curly braces <code>{ }</code> to avoid subtle indentation bugs.",
                shortcut: "if (marks >= 90) { ... } else if (marks >= 60) { ... } else { ... }",
                imgSrc: "images/java-14-ifelse.jpg"
            },
            {
                heading: "Short-Hand if...else (Ternary Operator)",
                text: "When you simply need to pick between two values based on a single condition, replace a 5-line <code>if-else</code> with the compact <strong>Ternary Operator</strong> (<code>? :</code>):<br><code>String status = (marks >= 35) ? \"Pass\" : \"Fail\";</code><br>It reads naturally in English: <em>condition ? valueIfTrue : valueIfFalse</em>.",
                shortcut: "variable = (condition) ? valueIfTrue : valueIfFalse;",
                imgSrc: "images/java-15-ternary.jpg"
            },
            {
                heading: "switch Statements & Modern Arrow Switch",
                text: "When comparing one variable against many exact values (like days 1–7 or menu choices), a <code>switch</code> is cleaner than a long chain of <code>else if</code> statements. In classic <code>switch</code>, always end each <code>case</code> with <code>break;</code> to prevent falling through into the next case. In modern Java (Java 14+), the <strong>arrow switch</strong> (<code>case 1 -&gt; \"Monday\";</code>) requires no <code>break</code> and can return a value directly!",
                shortcut: "Classic switch needs break; | Modern arrow switch (case 1 -> ...) needs NO break!",
                imgSrc: "images/java-16-switch.jpg"
            }
        ]
    },
    {
        id: "chapter5",
        title: "Chapter 5: Loops & Flow Control",
        topics: [
            {
                heading: "while & do-while Loops",
                text: "Loops repeat a block of code without copy-pasting. A <strong><code>while</code> loop</strong> checks its condition <em>before</em> running (so it runs 0 or more times)—ideal when you don't know the exact number of repetitions in advance (like asking for a password until correct). A <strong><code>do-while</code> loop</strong> runs the body <em>at least once</em> and checks the condition at the bottom—great for menu-driven console apps.",
                shortcut: "while (cond) { ... } (checks first) | do { ... } while (cond); (runs at least once)",
                imgSrc: "images/java-17-while.jpg"
            },
            {
                heading: "The for Loop & Nested Loops",
                text: "When you know exactly how many times to repeat (like printing a multiplication table from 1 to 10), use a <strong><code>for</code> loop</strong> with three parts inside parentheses: <code>for (int i = 1; i &lt;= 10; i++)</code> (initialization; condition; update). Putting one loop inside another creates a <strong>Nested Loop</strong>—used for star patterns, grids, and 2D tables where the inner loop finishes all its rounds for each single step of the outer loop.",
                shortcut: "for (start; keepGoingCondition; stepUpdate) { ... }",
                imgSrc: "images/java-18-for.jpg"
            },
            {
                heading: "Enhanced for-each Loop",
                text: "When you want to visit every item in an array or <code>ArrayList</code> from start to finish without worrying about index numbers or off-by-one crashes, use the <strong>for-each loop</strong>: <code>for (String city : cities) { System.out.println(city); }</code>. It is shorter, cleaner, and prevents <code>ArrayIndexOutOfBoundsException</code>.",
                shortcut: "for (DataType item : collectionOrArray) { ... }",
                imgSrc: "images/java-19-foreach.jpg"
            },
            {
                heading: "break & continue Control Keywords",
                text: "Two keywords give you fine-grained control inside any loop:<br>• <strong><code>break;</code></strong> immediately exits the entire loop early (e.g., stop searching an array the moment you find the student's roll number).<br>• <strong><code>continue;</code></strong> skips ONLY the rest of the current iteration and jumps straight to the next round (e.g., skip negative entries while summing positive sales).",
                shortcut: "break = Exit loop completely | continue = Skip current round & move to next",
                imgSrc: "images/java-20-break-continue.jpg"
            }
        ]
    },
    {
        id: "chapter6",
        title: "Chapter 6: Arrays & Methods",
        topics: [
            {
                heading: "Single-Dimensional Arrays",
                text: "An <strong>Array</strong> stores multiple values of the <em>same data type</em> in one fixed-size variable: <code>int[] marks = {78, 85, 92, 66};</code>. Java arrays are <strong>0-indexed</strong>—the first element is <code>marks[0]</code> and the last element is <code>marks[marks.length - 1]</code>. Accessing index <code>marks.length</code> throws an <code>ArrayIndexOutOfBoundsException</code>. Remember: arrays use <code>.length</code> (a property, no parentheses), while Strings use <code>.length()</code>!",
                shortcut: "int[] arr = {10, 20, 30}; | First: arr[0] | Last: arr[arr.length - 1]",
                imgSrc: "images/java-21-arrays.jpg"
            },
            {
                heading: "Multi-Dimensional (2D) Arrays",
                text: "A <strong>2D Array</strong> is an array of arrays—just like a spreadsheet grid of rows and columns: <code>int[][] matrix = { {1, 2, 3}, {4, 5, 6} };</code>. Access any cell with <code>matrix[row][col]</code> (so <code>matrix[1][2]</code> is <code>6</code>). Use two nested <code>for</code> loops (outer loop for rows, inner loop for columns) to print or sum every cell.",
                shortcut: "matrix[row][col] -> matrix.length = rows | matrix[row].length = columns",
                imgSrc: "images/java-22-2darray.jpg"
            },
            {
                heading: "Methods, Parameters & Return Values",
                text: "A <strong>Method</strong> (function inside a class) groups reusable logic so you write it once and call it anywhere. Specify the <strong>return type</strong> (use <code>void</code> if nothing is returned), method name, and input <strong>parameters</strong>: <code>static int add(int a, int b) { return a + b; }</code>. The <code>return</code> statement sends the result back to the caller and immediately exits the method.",
                shortcut: "static ReturnType methodName(Type param1, Type param2) { return result; }",
                imgSrc: "images/java-23-methods.jpg"
            },
            {
                heading: "Method Overloading, Variable Scope & Recursion",
                text: "• <strong>Method Overloading:</strong> Multiple methods can share the <em>exact same name</em> as long as their parameter count or types differ (e.g., <code>add(int a, int b)</code> and <code>add(double a, double b)</code>).<br>• <strong>Scope:</strong> Variables created inside a method or <code>{ }</code> block exist only inside that block.<br>• <strong>Recursion:</strong> A method that calls itself to break a problem down (like factorial <code>n!</code>). Every recursive method MUST have a <strong>Base Case</strong> (halting condition) to stop infinite calls and avoid <code>StackOverflowError</code>!",
                shortcut: "Overloading = Same name, different parameters | Recursion MUST have a Base Case!",
                imgSrc: "images/java-24-recursion.jpg"
            }
        ]
    },

    // =========================================================================
    // PART B: OOP, COLLECTIONS, FILES & MODERN JAVA (CHAPTERS 7 - 12)
    // =========================================================================
    {
        id: "chapter7",
        title: "Chapter 7: Object-Oriented Programming (Classes & Objects)",
        topics: [
            {
                heading: "What is OOP? Classes vs Objects",
                text: "<strong>Object-Oriented Programming (OOP)</strong> organizes software around real-world entities instead of loose variables and functions. A <strong>Class</strong> is the blueprint/template (like a <em>Car Design</em> or <em>Student Form</em>), while an <strong>Object</strong> is an actual instance created from that blueprint using the <code>new</code> keyword (like <em>Tata Nexon</em> or <em>Student Aarav</em>). Each object has its own <strong>attributes (fields)</strong> and <strong>behaviors (methods)</strong>.",
                shortcut: "Class = Blueprint | Object = Real Instance created with: Student s1 = new Student();",
                imgSrc: "images/java-25-oop-class.jpg"
            },
            {
                heading: "Constructors & the 'this' Keyword",
                text: "A <strong>Constructor</strong> is a special method that runs automatically the instant you create an object with <code>new</code>—its job is to initialize fields cleanly. A constructor MUST have the <strong>exact same name as the class</strong> and <strong>no return type</strong> (not even <code>void</code>). Inside constructors and setters, <code>this.name = name;</code> uses the <code>this</code> keyword to distinguish the object's field from a parameter with the same name.",
                shortcut: "Constructor = Exact Class Name, NO return type | this.field = parameter;",
                imgSrc: "images/java-26-constructor.jpg"
            },
            {
                heading: "static vs Instance Members",
                text: "• <strong>Instance (non-static) fields & methods</strong> belong to each individual object (e.g., every student has a different <code>name</code> and <code>rollNo</code>—accessed via <code>s1.display()</code>).<br>• <strong><code>static</code> fields & methods</strong> belong to the <em>Class itself</em> and are shared across all objects (e.g., <code>static String instituteName = \"Excellent Institute\";</code> or <code>Math.sqrt()</code>—accessed directly via <code>Student.instituteName</code> without creating an object).",
                shortcut: "Instance = belongs to Object (obj.method()) | static = shared by Class (Class.method())",
                imgSrc: "images/java-27-static.jpg"
            }
        ]
    },
    {
        id: "chapter8",
        title: "Chapter 8: Encapsulation, Modifiers & Packages",
        topics: [
            {
                heading: "Access Modifiers (public, private, protected, default)",
                text: "Access modifiers control which classes are allowed to see or change your fields and methods:<br>• <strong><code>public</code>:</strong> Accessible from everywhere.<br>• <strong><code>private</code>:</strong> Accessible ONLY inside the same class (best for sensitive fields like <code>balance</code>).<br>• <strong><code>protected</code>:</strong> Accessible within the same package AND in subclasses.<br>• <strong>Default (no keyword):</strong> Accessible only within the same package.",
                shortcut: "Golden Rule: Make fields private and expose controlled public methods!",
                imgSrc: "images/java-28-modifiers.jpg"
            },
            {
                heading: "Encapsulation: Getters & Setters",
                text: "<strong>Encapsulation</strong> means hiding sensitive internal data (marking fields <code>private</code>) and providing public <strong>Getter</strong> (<code>getBalance()</code>) and <strong>Setter</strong> (<code>setBalance(amount)</code>) methods to read or update it safely. Why? Because a setter can validate input—for example, blocking a negative salary or bank deposit before it ever corrupts the object!",
                shortcut: "private double balance; + public double getBalance() + public void deposit(double amt)",
                imgSrc: "images/java-29-encapsulation.jpg"
            },
            {
                heading: "Packages, Imports, Inner Classes & Enums",
                text: "• <strong>Packages</strong> group related classes into folders to prevent name clashes (like <code>java.util.Scanner</code> from the Java API, or your own <code>package com.excellentinstitute;</code>).<br>• <strong>Inner Classes</strong> are classes nested inside another class when they logically belong together.<br>• <strong>Enums (<code>enum</code>)</strong> define a fixed set of named constants like <code>enum Level { LOW, MEDIUM, HIGH }</code>—much safer and clearer than magic numbers 1, 2, 3!",
                shortcut: "import java.util.*; | enum Status { PENDING, PAID, CANCELLED }",
                imgSrc: "images/java-30-packages-enum.jpg"
            }
        ]
    },
    {
        id: "chapter9",
        title: "Chapter 9: Inheritance, Polymorphism, Abstraction & Interfaces",
        topics: [
            {
                heading: "Inheritance (extends & super)",
                text: "<strong>Inheritance</strong> lets a child class (<strong>Subclass</strong>) reuse fields and methods from a parent class (<strong>Superclass</strong>) using the <code>extends</code> keyword—e.g., <code>class Dog extends Animal</code>. Use <code>super()</code> to call the parent class's constructor or <code>super.method()</code> to call a parent method. Note: A Java class can directly extend only <strong>one</strong> superclass (preventing the Diamond Problem); mark a class <code>final</code> if you want to block inheritance.",
                shortcut: "class Child extends Parent { Child() { super(); } }",
                imgSrc: "images/java-31-inheritance.jpg"
            },
            {
                heading: "Polymorphism & Method Overriding (@Override)",
                text: "<strong>Polymorphism</strong> means 'many forms'—the same method call behaves differently depending on the actual object at runtime! When a subclass provides its own custom implementation of a parent method (same name and parameters), it is called <strong>Method Overriding</strong> (marked with <code>@Override</code>). Thus, an <code>Animal a = new Dog(); a.sound();</code> automatically runs <code>Dog</code>'s bark!",
                shortcut: "Overloading = Compile-time (same class) | Overriding = Runtime Polymorphism (subclass)",
                imgSrc: "images/java-32-polymorphism.jpg"
            },
            {
                heading: "Abstract Classes vs Interfaces",
                text: "<strong>Abstraction</strong> hides messy internal details and exposes only essential features:<br>• <strong>Abstract Class (<code>abstract class</code>):</strong> Cannot be instantiated with <code>new</code> directly; can contain both regular methods (with body) and <code>abstract</code> methods (no body, must be implemented by subclasses).<br>• <strong>Interface (<code>interface</code>):</strong> A pure contract of methods implemented using <code>implements</code>. A class can implement <strong>multiple interfaces</strong> at once (e.g., <code>class SmartPhone implements Camera, GPS</code>)—Java's clean way to achieve multiple inheritance!",
                shortcut: "class A extends OneParent implements Interface1, Interface2",
                imgSrc: "images/java-33-interface.jpg"
            }
        ]
    },
    {
        id: "chapter10",
        title: "Chapter 10: Exception Handling & File I/O",
        topics: [
            {
                heading: "Errors & try-catch-finally Blocks",
                text: "Runtime bugs like dividing by zero (<code>ArithmeticException</code>), invalid array indices (<code>ArrayIndexOutOfBoundsException</code>), or calling a method on <code>null</code> (<code>NullPointerException</code>) crash your program unless handled. Wrap risky code inside <code>try { ... }</code> and handle failures gracefully inside <code>catch (Exception e) { ... }</code>. An optional <code>finally { ... }</code> block always runs at the end—ideal for cleanup tasks.",
                shortcut: "try { riskyCode(); } catch (Exception e) { handle(e); } finally { cleanup(); }",
                imgSrc: "images/java-34-exceptions.jpg"
            },
            {
                heading: "throw, throws & Custom Exceptions",
                text: "• <strong><code>throw</code></strong> manually triggers an exception when a business rule fails: <code>if (age &lt; 18) throw new IllegalArgumentException(\"Under 18!\");</code>.<br>• <strong><code>throws</code></strong> in a method header warns callers that the method might produce a checked exception (like <code>IOException</code>).<br>• <strong>Try-with-Resources:</strong> Opening files or scanners inside <code>try (Scanner sc = new Scanner(file)) { ... }</code> closes them automatically even if an error occurs!",
                shortcut: "throw = fire an error now | throws = declare potential error | try (resource) auto-closes!",
                imgSrc: "images/java-35-throw.jpg"
            },
            {
                heading: "Creating, Writing, Reading & Deleting Files",
                text: "Java's <code>java.io</code> and <code>java.nio.file</code> packages make saving permanent data simple:<br>• <strong>Create / Inspect:</strong> <code>File f = new File(\"notes.txt\"); f.createNewFile();</code><br>• <strong>Write Text:</strong> <code>FileWriter</code> or <code>BufferedWriter</code> (fast for large files; pass <code>true</code> to append instead of overwriting!).<br>• <strong>Read Text:</strong> <code>Scanner(file)</code>, <code>BufferedReader</code>, or one-liner <code>Files.readString(Path.of(\"notes.txt\"))</code>.<br>• <strong>Delete:</strong> <code>f.delete()</code>.",
                shortcut: "new FileWriter(\"log.txt\", true) appends safely | Always wrap File I/O in try-with-resources!",
                imgSrc: "images/java-36-files.jpg"
            }
        ]
    },
    {
        id: "chapter11",
        title: "Chapter 11: Java Collections Framework (Data Structures)",
        topics: [
            {
                heading: "ArrayList & LinkedList (Dynamic Lists)",
                text: "Standard Java arrays have a fixed size. The <strong>Java Collections Framework</strong> (<code>java.util</code>) gives you dynamic, resizable data structures! <strong><code>ArrayList&lt;String&gt;</code></strong> stores an ordered list that grows automatically (<code>.add()</code>, <code>.get(i)</code>, <code>.set(i, val)</code>, <code>.remove(i)</code>, <code>.size()</code>)—fast for random index lookup. <strong><code>LinkedList</code></strong> is faster when frequently inserting or removing items at the front/ends (queues &amp; stacks).",
                shortcut: "ArrayList<String> list = new ArrayList<>(); list.add(\"Java\"); list.get(0);",
                imgSrc: "images/java-37-arraylist.jpg"
            },
            {
                heading: "HashSet, LinkedHashSet & TreeSet (Unique Values)",
                text: "When you want a collection that <strong>automatically blocks duplicates</strong> (like unique student roll numbers or email IDs), use a <strong>Set</strong>:<br>• <strong><code>HashSet</code>:</strong> Fastest lookup (O(1)), no guaranteed order.<br>• <strong><code>LinkedHashSet</code>:</strong> Remembers exact insertion order.<br>• <strong><code>TreeSet</code>:</strong> Automatically keeps every element sorted in ascending order!",
                shortcut: "List = Allows Duplicates & Ordered | Set = Unique Elements Only!",
                imgSrc: "images/java-38-sets.jpg"
            },
            {
                heading: "HashMap, LinkedHashMap & TreeMap (Key → Value Pairs)",
                text: "A <strong>Map</strong> stores fast lookup pairs of <code>Key -&gt; Value</code> (like a dictionary: <code>\"Odisha\" -&gt; \"Bhubaneswar\"</code> or <code>RollNo -&gt; StudentName</code>). Use <strong><code>HashMap&lt;String, Integer&gt;</code></strong> with <code>.put(k, v)</code>, <code>.get(k)</code>, <code>.getOrDefault(k, 0)</code>, <code>.containsKey(k)</code>, and <code>.remove(k)</code>. Keys must be unique; setting an existing key updates its value. Use <code>TreeMap</code> when you need keys automatically sorted.",
                shortcut: "HashMap<String, String> map = new HashMap<>(); map.put(\"OD\", \"Bhubaneswar\");",
                imgSrc: "images/java-39-hashmap.jpg"
            },
            {
                heading: "Iterators, Collections.sort() & Comparable/Comparator",
                text: "You can loop through collections using for-each or an <strong><code>Iterator</code></strong> (required when safely removing items while looping via <code>it.remove()</code>). Use the utility class <code>Collections</code> to sort (<code>Collections.sort(list)</code>), reverse, shuffle, or find min/max. To sort custom objects (like sorting <code>Student</code> objects by marks descending), pass a custom <strong><code>Comparator</code></strong>: <code>list.sort((a, b) -&gt; b.marks - a.marks);</code>.",
                shortcut: "Collections.sort(list); | Custom sort: list.sort((a, b) -> b.marks - a.marks);",
                imgSrc: "images/java-40-sorting.jpg"
            }
        ]
    },
    {
        id: "chapter12",
        title: "Chapter 12: Generics, Wrapper Classes, Lambdas & Threads",
        topics: [
            {
                heading: "Wrapper Classes & Autoboxing",
                text: "Java Collections (like <code>ArrayList</code> and <code>HashMap</code>) only work with <em>objects</em>, not primitive types—you cannot write <code>ArrayList&lt;int&gt;</code>. Instead, Java provides <strong>Wrapper Classes</strong>: <code>Integer</code>, <code>Double</code>, <code>Character</code>, <code>Boolean</code>, etc. Java automatically converts between primitives and wrappers behind the scenes (<strong>Autoboxing &amp; Unboxing</strong>), and wrappers provide handy converters like <code>Integer.parseInt(\"42\")</code>.",
                shortcut: "Use ArrayList<Integer> (NOT int) | String to int: Integer.parseInt(\"100\")",
                imgSrc: "images/java-41-wrappers.jpg"
            },
            {
                heading: "Generics (<T>) for Type-Safe Reusable Code",
                text: "<strong>Generics</strong> let you write one class or method that safely works with ANY object type while catching type mismatches at compile time instead of crashing at runtime. Example: <code>class Box&lt;T&gt; { T item; }</code> lets you create both <code>Box&lt;String&gt;</code> and <code>Box&lt;Integer&gt;</code> cleanly without messy manual casting.",
                shortcut: "class Box<T> { private T value; } -> Compile-time type safety with zero casting!",
                imgSrc: "images/java-42-generics.jpg"
            },
            {
                heading: "Date & Time (java.time) & Regular Expressions (Regex)",
                text: "Modern Java uses the clean <code>java.time</code> package: <code>LocalDate.now()</code> (today's date), <code>LocalTime.now()</code>, <code>LocalDateTime.now()</code>, and <code>DateTimeFormatter.ofPattern(\"dd-MM-yyyy\")</code> for Indian date formatting. For validating formats like emails, PIN codes, or mobile numbers, use <strong>Regular Expressions</strong> via <code>Pattern</code> &amp; <code>Matcher</code> or <code>str.matches(\"[0-9]{10}\")</code>.",
                shortcut: "LocalDate.now().format(DateTimeFormatter.ofPattern(\"dd-MM-yyyy\"))",
                imgSrc: "images/java-43-datetime-regex.jpg"
            },
            {
                heading: "Lambda Expressions, Streams & Multithreading",
                text: "• <strong>Lambda Expressions (Java 8+):</strong> Compact anonymous functions using <code>-&gt;</code>, e.g., <code>names.forEach(n -&gt; System.out.println(n));</code>.<br>• <strong>Streams API:</strong> Chain clean data pipelines like <code>nums.stream().filter(x -&gt; x &gt; 50).sorted().toList()</code>.<br>• <strong>Multithreading:</strong> Run multiple tasks simultaneously by implementing <code>Runnable</code> (or extending <code>Thread</code>) and calling <code>.start()</code>—keeping apps responsive while downloading files or crunching heavy calculations!",
                shortcut: "Lambda: (a, b) -> a + b | Always start a thread with t.start() (NEVER t.run()!)",
                imgSrc: "images/java-44-lambdas-threads.jpg"
            }
        ]
    },
    {
        id: "chapter13",
        title: "Chapter 13: Deep Mode (Interactive Java Coding Labs)",
        isDeepMode: true,
        topics: [
            {
                heading: "Interactive Step-by-Step Java Programming Course (8 Modules • 40 Labs)",
                text: "Hands-on runnable Java walkthroughs with step-by-step console outputs, dry runs, and mastery exercises covering JVM & Syntax, Data Types, Casting, Strings, Math, Scanner, Conditions, Loops, Arrays, Methods, Recursion, Classes & Constructors, Encapsulation, Inheritance, Polymorphism, Interfaces, Exceptions, File I/O, ArrayList/HashSet/HashMap, Generics, Lambdas, Streams, Date/Time & Multithreading.",
                shortcut: "public static void main(String[] args) | s1.equals(s2) | try-with-resources | Collections & OOP",
                imgSrc: "images/java-03-hello.jpg"
            }
        ]
    }
];
