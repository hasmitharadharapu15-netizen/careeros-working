export type Lesson = {
  id: string;
  title: string;
  category: string;
  skill: string;
  minutes: number;
  level: string;
  description: string;
  prerequisites: string[];
  why: string;
  sections: { heading: string; body: string }[];
  code: string;
  exercise: string;
  solution: string;
  assignment: string;
  quiz: { question: string; options: string[]; answer: number; explanation: string }[];
};

export const lessons: Lesson[] = [
  {
    id: "c", title: "C: Values, decisions, and functions", category: "Programming", skill: "C", minutes: 35, level: "Beginner",
    description: "A foundational introduction to C, a compiled language that makes types, control flow, and memory-oriented program structure visible.",
    prerequisites: ["A way to compile C (such as GCC or Clang)", "Basic familiarity with files and folders"],
    why: "C helps explain how programs represent values and organize execution, useful context for systems work and later languages.",
    sections: [
      { heading: "Compile and run a small program", body: "A C program is written in a source file and translated by a compiler into an executable. The include line makes standard input/output declarations available, while main is the conventional starting point. Compilation catches many syntax and type errors before the program runs, but it does not prove that the program answers the right question." },
      { heading: "Use types and explicit control flow", body: "An int stores an integer value, and a named variable gives that value a readable purpose. An if statement chooses between paths based on a condition; a function can package a calculation behind a clear name. C gives the programmer direct control, so check inputs and initialize values rather than assuming they are safe." }
    ],
    code: `#include <stdio.h>

int is_passing(int mark) {
    return mark >= 50;
}

int main(void) {
    int mark = 72;
    if (is_passing(mark)) {
        printf("Pass\\n");
    } else {
        printf("Keep practicing\\n");
    }
    return 0;
}`,
    exercise: "1. Set mark to 45 and predict the output. 2. Change the function so a mark of exactly 40 counts as passing. 3. Compile and run the program, then test marks on both sides of the threshold.",
    solution: "With mark 45 the original program prints Keep practicing. Change the condition to mark >= 40; 39 returns false and 40 returns true. Compile, for example, with cc lesson.c -o lesson and run ./lesson.",
    assignment: "Write a C function that accepts two integer quiz marks and returns their integer average. In main, call it with at least three pairs, print the result, and test a pair whose average is exactly your chosen pass threshold. Add a brief note about integer division.",
    quiz: [
      { question: "What is the usual entry point of a C program?", options: ["start()", "main()", "first()", "run()"], answer: 1, explanation: "Execution of a conventional hosted C program begins in main." },
      { question: "What does the condition mark >= 50 evaluate to?", options: ["A string", "An integer variable declaration", "A true-or-false result", "A print operation"], answer: 2, explanation: "A comparison expression is used as a Boolean condition in an if statement." }
    ]
  },
  {
    id: "cpp", title: "C++: Types, functions, and standard containers", category: "Programming", skill: "C++", minutes: 35, level: "Beginner",
    description: "A foundational introduction to C++ using functions and the standard vector container to solve a small problem clearly.",
    prerequisites: ["Basic programming ideas such as variables and conditions", "A C++ compiler"],
    why: "C++ is used in performance-sensitive software and teaches how library abstractions can make common operations safer and clearer.",
    sections: [
      { heading: "Prefer a useful abstraction", body: "C++ supports low-level control as well as library types. A vector represents a resizable sequence and handles its storage management for ordinary use, so you can focus on the values instead of manually tracking an array length. Include the headers for the library features you use and write std:: to identify standard-library names." },
      { heading: "Separate a task into a function", body: "A function can receive a vector by constant reference when it only needs to inspect the values; this avoids copying the whole collection. A range-based for loop visits each element in order. A clear return value and a small test make it easier to reason about behavior, including an empty collection." }
    ],
    code: `#include <iostream>
#include <vector>

int total(const std::vector<int>& values) {
    int sum = 0;
    for (int value : values) {
        sum += value;
    }
    return sum;
}

int main() {
    std::vector<int> marks{72, 81, 67};
    std::cout << total(marks) << "\\n";
}`,
    exercise: "1. Predict the printed total. 2. Add a fourth mark and predict again. 3. Call total with an empty vector and decide what its sum should be.",
    solution: "The first total is 220; adding 80 makes it 300. An empty vector has total 0 because sum starts at zero and the loop executes no times. This is the additive identity and gives a useful well-defined empty-input result.",
    assignment: "Create a function that returns the largest value in a non-empty vector of integers. State its empty-input contract (for example, require a non-empty vector), test positive and negative values, and explain how your initialization avoids assuming that all values are positive.",
    quiz: [
      { question: "Why pass a read-only vector as const std::vector<int>&?", options: ["To guarantee it contains no integers", "To avoid copying and prevent modification", "To sort it automatically", "To make it global"], answer: 1, explanation: "A const reference provides access without copying the vector and disallows mutation through that parameter." },
      { question: "What does a range-based for loop do here?", options: ["Visits each element in the vector", "Removes the first element", "Allocates a new vector", "Sorts values by default"], answer: 0, explanation: "The loop binds value to each vector element in iteration order." }
    ]
  },
  {
    id: "python", title: "Python: Variables, collections, and functions", category: "Programming", skill: "Python", minutes: 35, level: "Beginner",
    description: "A foundational introduction to Python through readable expressions, lists, loops, and a reusable function.",
    prerequisites: ["A Python 3 interpreter", "No prior programming required"],
    why: "Python is approachable for automation, data exploration, scripting, and many machine-learning workflows.",
    sections: [
      { heading: "Represent a small dataset", body: "A variable name connects a useful label to a value, and a list stores an ordered group of values. Python uses indentation to show which statements belong to a function or loop. Consistent indentation is part of the program's structure, not merely visual decoration." },
      { heading: "Transform values with a function", body: "A function names a repeatable operation and can return a result to its caller. A for loop processes items one at a time, while an if condition can filter or classify them. Test the function on normal values and an edge case so that its behavior is explicit." }
    ],
    code: `def passed_marks(marks):
    passed = []
    for mark in marks:
        if mark >= 50:
            passed.append(mark)
    return passed

scores = [42, 75, 50, 91]
print(passed_marks(scores))`,
    exercise: "1. Predict the printed list. 2. Change the threshold to 60 and predict again. 3. Call the function with an empty list and explain the result.",
    solution: "The original output is [75, 50, 91], preserving the order of qualifying marks. With threshold 60, it is [75, 91]. For an empty list the loop does not run and the function returns an empty list.",
    assignment: "Write a function that receives a list of daily study-minute values and returns the average. Handle an empty list deliberately (for example, return None), test three ordinary values and the empty case, and describe your choice in a comment.",
    quiz: [
      { question: "What does append do to a Python list?", options: ["Adds an item at the end", "Sorts all items", "Deletes the list", "Changes every item to text"], answer: 0, explanation: "list.append(value) adds one item to the end of that list." },
      { question: "Why use a function for a repeated calculation?", options: ["It removes the need to test", "It gives the operation a reusable name", "It always makes code faster", "It converts code into a list"], answer: 1, explanation: "A function makes behavior reusable and easier to test in isolation." }
    ]
  },
  {
    id: "java", title: "Java: Classes, methods, and typed values", category: "Programming", skill: "Java", minutes: 35, level: "Beginner",
    description: "A foundational introduction to Java's class structure, methods, primitive values, and predictable branching.",
    prerequisites: ["JDK installed", "Basic familiarity with files and folders"],
    why: "Java's explicit types and class structure are useful foundations for backend services, Android-related learning, and large codebases.",
    sections: [
      { heading: "Read the class and method structure", body: "A Java source file commonly declares a class, and a program's main method is a standard starting point. The public static void main signature describes visibility, class-level access, and the absence of a return value. The Java compiler checks that expressions and declarations follow the language's type rules." },
      { heading: "Use a method to name behavior", body: "A method can accept parameters, calculate a value, and return it with a declared type. Calling a method makes the decision in main easier to read and test. The example uses an int mark and a Boolean result; Java's comparison operators produce a boolean value for the if statement." }
    ],
    code: `public class PassCheck {
    static boolean isPassing(int mark) {
        return mark >= 50;
    }

    public static void main(String[] args) {
        int mark = 72;
        if (isPassing(mark)) {
            System.out.println("Pass");
        } else {
            System.out.println("Keep practicing");
        }
    }
}`,
    exercise: "1. Predict the output for mark 72. 2. Change it to 49 and predict again. 3. Change the method's threshold to 40 and test marks 39 and 40.",
    solution: "72 prints Pass and 49 prints Keep practicing under the original rule. With the threshold changed to 40, 39 is false and 40 is true because >= includes equality.",
    assignment: "Add a method that converts a numeric mark into a simple label: Excellent for 80 and above, Pass for 50–79, and Practice otherwise. Test boundary values 49, 50, 79, and 80, and keep each condition understandable.",
    quiz: [
      { question: "What is the declared return type of isPassing?", options: ["int", "String", "boolean", "void"], answer: 2, explanation: "The method signature says boolean and the comparison returns true or false." },
      { question: "Why does the compiler care that mark is an int?", options: ["Types help check that expressions use compatible values", "It makes all inputs valid", "It chooses the output wording", "It prevents runtime errors of every kind"], answer: 0, explanation: "Static types let the compiler reject many incompatible operations before execution." }
    ]
  },
  {
    id: "dsa", title: "Data structures and algorithms: Search and cost", category: "Computer science", skill: "DSA", minutes: 40, level: "Beginner",
    description: "A foundational introduction to linear search, correctness, and how input size affects an algorithm's work.",
    prerequisites: ["Variables, loops, and lists or arrays"],
    why: "Reasoning about data structures and algorithm cost helps you choose understandable solutions that scale appropriately.",
    sections: [
      { heading: "Define the problem before coding", body: "Linear search asks whether a target occurs in a sequence and, if so, where it first occurs. The algorithm checks elements in order and can stop as soon as it finds a match. It works whether or not the input is sorted, which makes it a dependable baseline." },
      { heading: "Describe work as input grows", body: "For n elements, a linear search may inspect all n elements, so its worst-case work grows proportionally to n, written O(n). If the target is first, it may stop after one comparison; complexity notation usually describes growth, not an exact runtime. Correctness also depends on specifying what to return when no match exists." }
    ],
    code: `def linear_search(values, target):
    for index, value in enumerate(values):
        if value == target:
            return index
    return -1

print(linear_search([8, 3, 8, 5], 8))  # 0
print(linear_search([8, 3, 8, 5], 7))  # -1`,
    exercise: "1. Trace the comparisons for target 5 in [8, 3, 8, 5]. 2. Determine the returned index. 3. Add an empty-list test and state how many comparisons occur.",
    solution: "The algorithm checks indices 0, 1, 2, then 3; it returns 3 at the match. On an empty list the loop has no iterations, so it returns -1 after zero comparisons.",
    assignment: "Implement linear search in a language you are learning. Return the first matching index or a clearly documented not-found value, test duplicates and empty input, and write one sentence explaining worst-case O(n) growth.",
    quiz: [
      { question: "What is the worst-case number of inspections for linear search on n values?", options: ["One", "About n", "About n squared", "Always zero"], answer: 1, explanation: "If the target is last or absent, every item may need inspection." },
      { question: "Does linear search require sorted input?", options: ["Yes, always", "Only for a one-element list", "No", "Only when the target is absent"], answer: 2, explanation: "It checks each value sequentially and does not rely on order." }
    ]
  },
  {
    id: "html", title: "HTML: Structure and meaning", category: "Web development", skill: "HTML", minutes: 30, level: "Beginner",
    description: "A foundational introduction to semantic HTML, document structure, links, and accessible text alternatives.",
    prerequisites: ["A text editor and web browser"],
    why: "HTML supplies the meaningful structure that browsers, assistive technology, and search tools can interpret.",
    sections: [
      { heading: "Build a document with semantic elements", body: "HTML elements describe content, and elements such as main, nav, and article communicate purpose. A heading hierarchy helps readers navigate the page; choose a heading based on structure rather than how large it looks. The browser can display a document even when optional styling is absent." },
      { heading: "Make links and images understandable", body: "An anchor needs a meaningful destination and link text that makes sense out of context. Alternative text describes the relevant information conveyed by an image; decorative images can use empty alt text so assistive technology can skip them. Native HTML controls are usually a stronger accessible starting point than clickable generic containers." }
    ],
    code: `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><title>Study group</title></head>
  <body>
    <main>
      <h1>Study group</h1>
      <p>Meet on Thursday to review networking basics.</p>
      <a href="https://example.org/notes">Read the shared notes</a>
    </main>
  </body>
</html>`,
    exercise: "1. Identify the page's primary heading and main content. 2. Add a second-level heading called Meeting details. 3. Add a list of two items beneath it and use link text that names the destination.",
    solution: "The h1 is Study group and the main element contains the primary content. Add <h2>Meeting details</h2> followed by <ul><li>Thursday</li><li>Networking basics</li></ul>. The existing anchor uses descriptive text rather than a vague phrase such as click here.",
    assignment: "Create a one-page profile for a fictional student club with a title, short introduction, meeting details, a list of activities, and one useful link. Use semantic landmarks, a logical heading order, and descriptive link text; check it in a browser with CSS disabled.",
    quiz: [
      { question: "Which element communicates the primary page content?", options: ["<main>", "<span>", "<b>", "<br>"], answer: 0, explanation: "The main element identifies the document's dominant content." },
      { question: "What is a good purpose for image alt text?", options: ["Repeat the filename", "Describe relevant image information for people who cannot see it", "Add visual styling", "Force an image to load"], answer: 1, explanation: "Alternative text communicates the image's meaningful information or function." }
    ]
  },
  {
    id: "css", title: "CSS: Layout, selectors, and responsive design", category: "Web development", skill: "CSS", minutes: 35, level: "Beginner",
    description: "A foundational introduction to selecting elements, applying readable styles, and adapting a simple layout to screen width.",
    prerequisites: ["Basic HTML structure"],
    why: "CSS controls presentation and responsive layout while allowing content structure and visual design to remain separate.",
    sections: [
      { heading: "Connect selectors to declarations", body: "A CSS rule contains a selector and one or more property-value declarations. A class selector can be reused across related elements, and property names describe the visual choice being made. The cascade resolves competing rules using origin, importance, specificity, and source order; simple selectors keep that reasoning manageable." },
      { heading: "Design for different widths", body: "Flexbox is useful when items should align or wrap along one primary axis. A media query can change layout when a viewport passes a chosen width, but responsive design should also preserve readable text and usable controls. Test at narrow and wide widths instead of assuming one desktop screenshot represents every user." }
    ],
    code: `body {
  font-family: system-ui, sans-serif;
  line-height: 1.5;
  margin: 1rem;
}
.card-list {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
}
.card {
  flex: 1 1 15rem;
  padding: 1rem;
  border: 1px solid #9aa;
}
@media (max-width: 35rem) {
  body { margin: 0.75rem; }
}`,
    exercise: "1. Explain which selector styles every element with class card. 2. At a narrow screen, predict which rule changes the body margin. 3. Add a visible focus outline for keyboard users on links.",
    solution: "The .card selector applies its declarations to elements with that class. At widths at or below 35rem the media-query body rule sets the margin to 0.75rem. A simple focus rule is a:focus-visible { outline: 3px solid #245; outline-offset: 2px; }.",
    assignment: "Style a small list of three study resources as cards that wrap on narrow screens. Keep text readable, make links visibly focusable, and record one test at a narrow width and one at a wide width.",
    quiz: [
      { question: "What does .card select?", options: ["An element with id card", "Elements whose class includes card", "Every article only", "A CSS property named card"], answer: 1, explanation: "A leading dot selects a class in CSS." },
      { question: "What does flex-wrap: wrap allow?", options: ["Items to move onto another line when needed", "Text to become an image", "The browser to ignore widths", "A link to receive keyboard focus"], answer: 0, explanation: "Flex items can wrap onto additional lines when space is insufficient." }
    ]
  },
  {
    id: "javascript", title: "JavaScript: Events, state, and the DOM", category: "Web development", skill: "JavaScript", minutes: 40, level: "Beginner",
    description: "A foundational introduction to browser JavaScript through event handling, values, and small DOM updates.",
    prerequisites: ["Basic HTML", "A modern web browser"],
    why: "JavaScript lets web pages respond to user actions and is also used in many server and tooling environments.",
    sections: [
      { heading: "Listen for user actions", body: "The browser exposes page elements through the Document Object Model, or DOM. A button can register an event listener that runs when a user activates it with a pointer or keyboard. Keeping behavior in a named function makes the event's effect easier to explain and test." },
      { heading: "Update the interface from state", body: "A count stored in a variable represents the current value, and each activation changes that state. The page should display the new value after the update so visible output matches program state. Prefer textContent for plain text and avoid treating untrusted user text as HTML." }
    ],
    code: `const button = document.querySelector("#add");
const output = document.querySelector("#count");
let count = 0;

button.addEventListener("click", () => {
  count = count + 1;
  output.textContent = String(count);
});`,
    exercise: "1. Identify which line starts at zero. 2. Trace the displayed value after three clicks. 3. Add a reset button listener that returns the value to zero and updates the output.",
    solution: "The declaration let count = 0 initializes state. Three activations display 3. For a reset button with id reset, select it and add a click listener that sets count = 0 and output.textContent = String(count). Ensure the matching elements exist in the HTML.",
    assignment: "Build a tiny task counter with increment and reset buttons. Use semantic buttons, update a visible count on every action, test keyboard activation, and ensure the UI never shows a stale value.",
    quiz: [
      { question: "What does addEventListener do in the example?", options: ["Registers code to run for an event", "Creates an HTML file", "Automatically increments count", "Changes CSS permanently"], answer: 0, explanation: "The listener callback runs when the selected element receives the specified event." },
      { question: "Why use textContent for a plain count?", options: ["It treats the value as text rather than parsed markup", "It converts the number to CSS", "It disables keyboard use", "It creates a database"], answer: 0, explanation: "textContent writes text and avoids interpreting the value as HTML." }
    ]
  },
  {
    id: "web", title: "Web applications: Components, state, and React", category: "Web development", skill: "React", minutes: 40, level: "Beginner",
    description: "A foundational introduction to component-based interfaces, with React as a concrete example rather than a complete framework course.",
    prerequisites: ["HTML, CSS, and basic JavaScript"],
    why: "Component thinking helps organize interactive interfaces into smaller parts that can be reused and reasoned about.",
    sections: [
      { heading: "Think in components", body: "A component is a reusable unit of interface with a defined responsibility. In React, a function component returns a description of the UI, and props pass data from a parent. Components are most useful when their boundaries reflect meaningful parts of the interface rather than arbitrary fragments." },
      { heading: "Keep changing values in state", body: "When a value changes because of interaction, React state can trigger a re-render so the screen reflects the new value. A state setter should be used instead of changing the current value directly. This example introduces the shape of a component; a working app also needs a React project setup and the appropriate imports." }
    ],
    code: `function ClickCounter() {
  const [count, setCount] = React.useState(0);

  return (
    <section>
      <p>Clicks: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Add one
      </button>
    </section>
  );
}`,
    exercise: "1. Find the state value and the function that updates it. 2. Explain why directly assigning count = count + 1 is not the intended update. 3. Add a second button that resets the count.",
    solution: "count is the current state and setCount requests the next value so React can render again. A direct assignment mutates only a local binding and does not notify React. Add <button onClick={() => setCount(0)}>Reset</button> within the returned section.",
    assignment: "Create a component for one study resource that receives title and description as props. Render two instances with different content and add a small stateful save/unsave control; describe what should happen when state changes.",
    quiz: [
      { question: "What are props commonly used for?", options: ["Passing data into a component", "Replacing all HTML", "Persisting data in a database", "Installing dependencies"], answer: 0, explanation: "Props let a parent supply data or behavior to a child component." },
      { question: "What should a state setter do?", options: ["Request a state update that leads to a render", "Change a CSS selector", "Create a server", "Make a component immutable forever"], answer: 0, explanation: "React's state setter communicates an update to React so it can render the resulting UI." }
    ]
  },
  {
    id: "app", title: "Application design: From user need to first flow", category: "Product building", skill: "App development", minutes: 35, level: "Beginner",
    description: "A foundational introduction to planning a useful app flow before choosing a framework or writing implementation code.",
    prerequisites: ["Curiosity about a user problem", "No specific programming language required"],
    why: "A clear user problem and testable flow reduce wasted implementation effort and support more inclusive products.",
    sections: [
      { heading: "Start with a real user task", body: "An application should help a person complete a recognizable task, not merely demonstrate a collection of screens. Write a short problem statement that names the user, their goal, and the obstacle they face. Avoid claiming a problem is widespread until you have evidence from conversations, observations, or credible data." },
      { heading: "Map a small, testable flow", body: "A user flow lists the decisions and actions needed to complete one task, including success, empty, loading, and error states. A rough paper sketch can reveal confusing navigation before development starts. Accessibility and privacy belong in the first design decisions, not only in a final polish phase." }
    ],
    code: `// A framework-neutral description of a saved-resource flow
const flow = [
  "Open resource list",
  "Choose a resource",
  "Review title, owner, and availability",
  "Request or save the resource",
  "Show confirmation or explain the next step"
];

console.log(flow.length); // 5 steps`,
    exercise: "1. Choose a simple app task, such as finding a study room. 2. Write five ordered user actions. 3. Add one failure or empty state and decide what the interface should explain next.",
    solution: "A good answer includes a clear starting point and a visible completion state, for example open rooms, set a date, review available rooms, select one, confirm the request. An empty state should say no rooms match and offer a useful next action such as changing the date; it should not imply a successful booking.",
    assignment: "Sketch a three-screen flow for a student app idea. Include a one-sentence problem statement, the primary user task, a loading or empty state, an accessibility consideration, and the minimum data the app needs. Ask one peer to describe the flow back to you and record one improvement.",
    quiz: [
      { question: "Why map a flow before building screens?", options: ["To surface missing steps and states early", "To guarantee user demand", "To avoid talking to users", "To choose a color palette first"], answer: 0, explanation: "A flow helps reveal task gaps and confusing transitions before implementation." },
      { question: "Which is a useful empty-state design?", options: ["A blank screen", "A message explaining there are no results and a reasonable next step", "A false success notice", "A hidden error"], answer: 1, explanation: "Clear empty states explain the situation and help users continue." }
    ]
  },
  {
    id: "sql", title: "SQL: Query and summarize relational data", category: "Data", skill: "SQL", minutes: 35, level: "Beginner",
    description: "A foundational introduction to selecting, filtering, ordering, and grouping rows in a relational database.",
    prerequisites: ["A basic understanding of rows and columns"],
    why: "SQL is a practical language for asking structured questions of relational data and checking the results explicitly.",
    sections: [
      { heading: "Ask for only the rows and columns needed", body: "A SELECT query names the columns to return and FROM identifies the source table. WHERE filters rows before aggregation, while ORDER BY gives results a predictable order. Clear filters matter: a query that runs successfully can still answer the wrong question." },
      { heading: "Summarize groups carefully", body: "Aggregate functions such as COUNT and AVG summarize multiple rows. GROUP BY creates one result per grouping value, such as per category. When comparing query results, check for missing values and duplicates, and use a parameterized query in application code rather than building SQL by joining untrusted input." }
    ],
    code: `-- StudySession(user_id, minutes, subject)
SELECT subject, COUNT(*) AS sessions, AVG(minutes) AS avg_minutes
FROM StudySession
WHERE minutes > 0
GROUP BY subject
ORDER BY sessions DESC;`,
    exercise: "1. State what one result row represents. 2. Explain why zero-minute rows are excluded. 3. Modify the query to return only subjects with at least two sessions.",
    solution: "Each result row represents one subject with its session count and average positive duration. The WHERE clause removes zero-minute entries before grouping. Add HAVING COUNT(*) >= 2 after GROUP BY and before ORDER BY, because HAVING filters grouped results.",
    assignment: "Using a small fictional table of study sessions, write queries for sessions in one subject, the total number per subject, and subjects with at least two sessions. Include sample rows and explain one assumption about null values or duplicate records.",
    quiz: [
      { question: "Which clause filters rows before groups are calculated?", options: ["WHERE", "HAVING", "ORDER BY", "AS"], answer: 0, explanation: "WHERE filters source rows before grouping and aggregate calculations." },
      { question: "Which clause filters groups using an aggregate such as COUNT(*)?", options: ["FROM", "HAVING", "SELECT", "LIMIT"], answer: 1, explanation: "HAVING is applied to grouped results and can use aggregate expressions." }
    ]
  },
  {
    id: "dbms", title: "Database systems: Keys, relationships, and transactions", category: "Data", skill: "DBMS", minutes: 40, level: "Beginner",
    description: "A foundational introduction to relational database design, referential integrity, and the purpose of transactions.",
    prerequisites: ["Basic tables, rows, and columns"],
    why: "Database fundamentals help applications preserve consistent records and retrieve related information safely.",
    sections: [
      { heading: "Model entities and relationships", body: "A table represents one kind of entity, with columns for its attributes and rows for individual records. A primary key identifies a row, while a foreign key connects a row to a related table. Separating students and courses avoids repeating course details in every enrollment row and makes updates less error-prone." },
      { heading: "Use transactions for a unit of work", body: "A transaction groups database operations so they can succeed or fail together. ACID summarizes important properties: atomicity, consistency, isolation, and durability. Transactions do not replace constraints; primary keys, foreign keys, and validation rules still help protect data from invalid states." }
    ],
    code: `CREATE TABLE Student (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);
CREATE TABLE Enrollment (
  student_id INTEGER NOT NULL REFERENCES Student(id),
  course_code TEXT NOT NULL,
  PRIMARY KEY (student_id, course_code)
);
-- A student's course enrollment is identified by the pair of keys.`,
    exercise: "1. Explain why Enrollment has two columns in its primary key. 2. Identify which constraint prevents enrollment for a missing student. 3. Propose one transaction involving two related changes that should succeed or fail together.",
    solution: "The pair (student_id, course_code) can uniquely identify one student's enrollment while allowing many courses per student. The foreign key references Student(id), preventing a reference to a nonexistent student when constraints are enforced. For example, moving a seat between two course sections should update the old and new enrollment consistently within one transaction.",
    assignment: "Design a small relational schema for a study-group app with students, groups, and memberships. Identify primary and foreign keys, mark required fields, prevent duplicate membership, and describe one multi-step operation that should use a transaction.",
    quiz: [
      { question: "What does a foreign key do?", options: ["Connects a row to a referenced key in another table", "Encrypts every column", "Sorts the table automatically", "Creates an application screen"], answer: 0, explanation: "A foreign key expresses a relationship and can enforce referential integrity." },
      { question: "What is the central purpose of a transaction?", options: ["Group operations into a controlled unit of work", "Replace all database constraints", "Make every query public", "Guarantee an application has no bugs"], answer: 0, explanation: "A transaction lets related database changes be committed together or rolled back together." }
    ]
  },
  {
    id: "os", title: "Operating systems: Processes, files, and permissions", category: "Systems", skill: "Operating systems", minutes: 35, level: "Beginner",
    description: "A foundational introduction to operating-system responsibilities through processes, files, memory, and access permissions.",
    prerequisites: ["Comfort using a computer and navigating files"],
    why: "Operating-system concepts explain how applications share hardware and why permissions and process boundaries matter.",
    sections: [
      { heading: "Distinguish a program from a process", body: "A program is a set of instructions stored on disk; a process is a running instance managed by the operating system. The OS schedules process work, provides virtual memory, and mediates access to devices and files. A process boundary helps isolate work, but it is not a guarantee that faulty software cannot affect the system." },
      { heading: "Use least privilege for files", body: "File permissions describe which users may read, write, or execute a file. Giving software only the access it needs limits damage from mistakes or compromise. Before running a command with elevated privileges, understand what it changes and prefer a narrow permission change over unrestricted access." }
    ],
    code: `# Illustrative shell commands; inspect before changing permissions
ps                  # view processes (options vary by system)
ls -l notes.txt     # inspect file permissions
chmod u+x script.sh # allow the owner to execute this script
./script.sh         # run it as the current user`,
    exercise: "1. Explain the difference between a stored program and a running process. 2. Before running chmod u+x, identify whose execute permission changes. 3. Give one reason not to use a broad permission such as 777 by default.",
    solution: "The stored program is the file of instructions; a process is its active execution. u refers to the file owner, and x adds execute permission for that owner. Broad permissions can expose data or allow unintended changes by other users, so grant only necessary access.",
    assignment: "On a system you are authorized to use, inspect a non-sensitive test file's owner and permissions. Record what read, write, and execute mean for owner/group/others, then change only the test file and restore its original settings. Do not experiment on shared or production files.",
    quiz: [
      { question: "What is a process?", options: ["A running instance of a program", "A file extension", "A network address", "A permission bit only"], answer: 0, explanation: "A process is an executing program with operating-system-managed resources." },
      { question: "What is the principle of least privilege?", options: ["Give each user or process only the access needed", "Grant administrator access to every program", "Disable all permissions", "Store every file publicly"], answer: 0, explanation: "Restricting access to what is necessary reduces avoidable risk." }
    ]
  },
  {
    id: "networks", title: "Computer networks: Addresses, DNS, and HTTP", category: "Systems", skill: "Networks", minutes: 35, level: "Beginner",
    description: "A foundational introduction to how names, network addresses, and HTTP requests fit together when opening a website.",
    prerequisites: ["General familiarity with web browsing"],
    why: "Networking basics support web development, cloud operations, and security troubleshooting.",
    sections: [
      { heading: "Follow a name to a service", body: "A domain name is a human-readable name, while DNS helps a client discover network records associated with it. IP addresses let systems route packets toward network endpoints, though a real request can pass through many networks and services. DNS lookup, connection setup, and application requests are separate steps that can fail independently." },
      { heading: "Read an HTTP exchange", body: "HTTP describes requests and responses between clients and servers. A request has a method, path, headers, and sometimes a body; a response includes a status code, headers, and often content. HTTPS protects traffic in transit using TLS, but users and developers still need to consider server authorization, data handling, and endpoint correctness." }
    ],
    code: `GET /resources HTTP/1.1
Host: example.org
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{"items":[]}`,
    exercise: "1. Identify the request method and path. 2. Identify the response status. 3. Explain why a successful status with an empty items array is not necessarily an error.",
    solution: "The method is GET and the path is /resources. The response status is 200 OK. The request can succeed while returning zero resources; the application should represent that empty result clearly rather than treating it as a transport failure.",
    assignment: "Choose an HTTP request you use in a toy or public documentation example. Annotate its method, path, request headers, status code, and response body. Explain what a client should show for a not-found response and for a successful empty result.",
    quiz: [
      { question: "What is DNS primarily used for?", options: ["Associating domain names with DNS records such as addresses", "Encrypting every file on a device", "Rendering HTML styles", "Sorting database rows"], answer: 0, explanation: "DNS provides naming records that help clients locate network services." },
      { question: "What does HTTP 200 generally indicate?", options: ["The request succeeded at the HTTP level", "The server is unreachable", "The user is authenticated forever", "The response must contain at least one item"], answer: 0, explanation: "200 is a success status, but the body may validly contain an empty collection." }
    ]
  },
  {
    id: "ai", title: "Artificial intelligence: Tasks, limits, and responsible use", category: "AI and data", skill: "AI", minutes: 35, level: "Beginner",
    description: "A foundational introduction to AI as a broad field, with distinctions between rules, learned models, and generative systems.",
    prerequisites: ["No mathematics or programming required"],
    why: "AI literacy helps people choose appropriate tools, check outputs, and notice limitations and risks.",
    sections: [
      { heading: "Distinguish approaches to a task", body: "Artificial intelligence is a broad term for systems that perform tasks associated with perception, prediction, planning, or language. A rule-based system follows explicit instructions, while a machine-learning model derives patterns from example data. Generative models produce new content conditioned on inputs; a fluent answer is not by itself evidence that the answer is correct." },
      { heading: "Evaluate fitness and risk", body: "Before using an AI system, define the task, the cost of a mistake, and who is affected. Check outputs against reliable evidence, protect personal or confidential data, and give people a way to review consequential decisions. Different systems have different capabilities and limits, so avoid assuming that one benchmark or demo proves suitability for every use." }
    ],
    code: `# A transparent rule-based baseline for routing a help request
def route_request(topic):
    if topic == "account":
        return "account support"
    if topic == "course":
        return "course support"
    return "human review"

print(route_request("course"))`,
    exercise: "1. Is the example rule-based or learned from data? 2. What happens for an unknown topic? 3. Name a risk if an AI system automatically routed urgent safety requests without review.",
    solution: "It is rule-based because the categories are explicitly written as conditions. An unrecognized topic routes to human review. If urgent needs are misclassified, a delay could harm a person, so high-impact routing needs careful testing, escalation, and human oversight.",
    assignment: "Choose a low-risk student-support task and compare a rule-based baseline with a possible AI-assisted approach. State what data each would need, how you would measure usefulness and errors, and what information should never be submitted without authorization.",
    quiz: [
      { question: "Does fluent generated text prove that a statement is true?", options: ["Yes, always", "No; outputs need appropriate verification", "Only if it is long", "Only if it has a confident tone"], answer: 1, explanation: "Fluency is not a guarantee of factual accuracy or task suitability." },
      { question: "What is a sensible first step before adopting AI for a task?", options: ["Define the task and consequence of errors", "Upload all private data", "Assume the model is unbiased", "Remove every human review"], answer: 0, explanation: "Task definition and risk analysis guide tool choice, testing, and safeguards." }
    ]
  },
  {
    id: "ml", title: "Machine learning: Data splits and evaluation", category: "AI and data", skill: "Machine learning", minutes: 40, level: "Beginner",
    description: "A foundational introduction to supervised learning, held-out evaluation, and why a baseline matters.",
    prerequisites: ["Basic averages and tables", "Python familiarity is helpful but not required"],
    why: "Understanding data and evaluation prevents overclaiming model quality and is central to reliable applied machine learning.",
    sections: [
      { heading: "Learn a mapping from examples", body: "In supervised learning, examples pair input features with a known target label or value. A model uses training data to fit a mapping, and the goal is to perform usefully on examples it has not simply memorized. Data quality and the way labels were created affect what the model can learn." },
      { heading: "Keep evaluation separate", body: "A training set is used to fit model parameters, while a test set estimates performance on held-out examples. Repeatedly tuning choices against the test set leaks information and makes the final score optimistic; use validation data for iteration. A baseline gives a simple point of comparison, and the right metric depends on error costs and class balance." }
    ],
    code: `# Pseudocode for a disciplined supervised-learning workflow
train, test = split_data(rows, test_fraction=0.2, seed=7)
model = fit_baseline(train.features, train.labels)
predictions = model.predict(test.features)
score = accuracy(test.labels, predictions)
print(score)`,
    exercise: "1. Which data is used to fit the model? 2. Why keep test labels out of fitting? 3. If 99% of examples are negative, explain why accuracy alone may be misleading.",
    solution: "The training data fits the model. The test set should estimate performance on examples not used during fitting or tuning; using test labels leaks evaluation information. A model predicting negative every time could achieve 99% accuracy while failing to identify any positive example, so inspect metrics such as recall and precision as appropriate.",
    assignment: "Describe a small supervised-learning problem with a target, features, and plausible data source. Propose a simple baseline, a train/validation/test plan, one useful metric, and one potential source of label or sampling bias. Do not claim model performance without measurements.",
    quiz: [
      { question: "What is the main role of a held-out test set?", options: ["Estimate performance on examples not used to fit or tune", "Provide extra training labels", "Guarantee deployment safety", "Choose the UI color"], answer: 0, explanation: "A properly held-out set offers an estimate of generalization to unseen data." },
      { question: "Why compare against a baseline?", options: ["To check whether added complexity improves on a simple reference", "To guarantee a perfect score", "To avoid defining a metric", "To remove the need for data quality"], answer: 0, explanation: "A baseline helps determine whether a model adds meaningful value." }
    ]
  },
  {
    id: "cybersecurity", title: "Cybersecurity: Threats, controls, and safe practice", category: "Security", skill: "Cybersecurity", minutes: 40, level: "Beginner",
    description: "A foundational introduction to security thinking, account protection, and authorized practice only.",
    prerequisites: ["Basic web and computer familiarity"],
    why: "Security awareness reduces common risks and helps builders protect users and systems with proportionate controls.",
    sections: [
      { heading: "Think in assets, threats, and controls", body: "A useful security question starts with an asset, a plausible threat, and the harm that could result. Controls reduce likelihood or impact; no single control removes every risk. Least privilege, updates, careful handling of secrets, and tested recovery plans are practical foundations." },
      { heading: "Protect accounts and practice ethically", body: "Use unique passwords with a reputable password manager and enable multi-factor authentication where available. Authentication verifies who is signing in, while authorization determines what that identity may do. Test only systems for which you have explicit permission, keep exercises in an approved lab, and report suspected exposure through the proper channel." }
    ],
    code: `# Safe local validation example: never put real secrets in source control
import os

api_key = os.environ.get("DEMO_API_KEY")
if not api_key:
    raise RuntimeError("Set DEMO_API_KEY in your local environment")
print("A development credential is configured")`,
    exercise: "1. Identify where the example expects its key to come from. 2. Explain why printing the key itself would be unsafe. 3. Name one step to take if a credential is accidentally committed to a shared repository.",
    solution: "The value is read from an environment variable rather than written in source. Printing the key could expose it in logs, screenshots, or terminal history. Revoke or rotate the credential promptly, remove it from active use, notify the responsible owner, and follow the repository and incident-response process; deleting a visible line alone may not remove history or exposure.",
    assignment: "Make a one-page threat checklist for a toy student-resource app: list two assets, two plausible threats, and a proportionate control for each. Include a safe reporting path and state explicitly that any testing must use owned systems or an authorized lab.",
    quiz: [
      { question: "What is the difference between authentication and authorization?", options: ["Identity verification versus permission checking", "Encryption versus backup", "Storage versus networking", "Testing versus deployment"], answer: 0, explanation: "Authentication verifies identity; authorization determines allowed actions." },
      { question: "Where should a private API key generally not be stored?", options: ["A protected secret store or environment configuration", "A public source-code repository", "A managed secret service", "A restricted deployment setting"], answer: 1, explanation: "A public repository exposes the key; secrets must be protected and rotated if exposed." }
    ]
  },
  {
    id: "cloud", title: "Cloud computing: Services, deployment, and cost awareness", category: "Systems", skill: "Cloud", minutes: 35, level: "Beginner",
    description: "A foundational introduction to cloud service models and the practical responsibilities involved in deploying an application.",
    prerequisites: ["Basic web and networking familiarity"],
    why: "Cloud literacy helps teams reason about hosting, availability, security boundaries, and costs before deployment.",
    sections: [
      { heading: "Understand the service boundary", body: "Cloud services provide computing resources over managed infrastructure, but the exact division of responsibility depends on the service. With infrastructure-oriented services, customers manage more configuration; with managed platforms, the provider operates more of the underlying stack. Shared responsibility does not mean that the provider automatically secures application code, identities, or data choices." },
      { heading: "Deploy with operational awareness", body: "A useful deployment plan names the application, environment, secrets, data, access controls, and rollback path. Costs can depend on resource size, usage, storage, network transfer, and region, so set budgets or alerts and shut down unused experiments. A working URL is not proof of reliability, privacy, or security; verify each requirement separately." }
    ],
    code: `# Deployment checklist (provider-neutral)
application: study-resource-demo
environment: staging
secrets: managed outside source control
access: least privilege
health_check: /health
rollback: previous known-good release
budget_alert: configured before experimentation`,
    exercise: "1. Name two items in the checklist that should not be committed as application secrets. 2. Why include a rollback plan? 3. Add one check for user data protection before deployment.",
    solution: "Actual secret values should remain outside source control; the example only names their protected location. A rollback plan gives operators a way to restore a previously known-good release if a change fails. One appropriate data check is to confirm the environment uses only necessary data, access is restricted, and backups or retention are handled according to the application's needs.",
    assignment: "Draft a provider-neutral one-page deployment plan for a static student project. List what is hosted, who can access it, how secrets are handled, one cost control, one health check, and a rollback step. Do not deploy real personal data as a learning exercise.",
    quiz: [
      { question: "What does shared responsibility mean in cloud computing?", options: ["Provider and customer have different security responsibilities", "The provider owns every application decision", "Customers need no access controls", "Every cloud service has identical duties"], answer: 0, explanation: "The boundary varies by service, and customers retain responsibilities such as identity and data configuration." },
      { question: "Why configure cost alerts for a learning project?", options: ["Usage and resources can incur charges", "Alerts make every service free", "They improve source-code formatting", "They replace authentication"], answer: 0, explanation: "Monitoring and budgets can help detect unexpected consumption before costs grow." }
    ]
  },
  {
    id: "git", title: "Git: Commits, branches, and collaboration", category: "Developer tools", skill: "Git", minutes: 35, level: "Beginner",
    description: "A foundational introduction to Git as a version-control tool for recording changes and coordinating work.",
    prerequisites: ["A terminal and a folder of practice files"],
    why: "Version control makes changes reviewable and recoverable, and is a routine part of collaborative software work.",
    sections: [
      { heading: "Record intentional snapshots", body: "Git records project history as commits, each with a message that explains a change. The working tree contains current files, the staging area lets you choose what the next commit includes, and the repository stores history. Review git status and the staged diff before committing so unrelated or sensitive files are not included." },
      { heading: "Use branches to isolate work", body: "A branch is a movable name for a line of development, useful for a focused change or experiment. Small commits make review and debugging easier, while regular integration reduces long-lived divergence. A merge conflict is a request for a human to choose how overlapping edits should fit together; inspect the result and run relevant checks afterward." }
    ],
    code: `git status
git add README.md
git diff --staged
git commit -m "Document local setup"
git switch -c add-resource-form
# edit files, then inspect and commit the focused change`,
    exercise: "1. Which command shows selected changes before committing? 2. Why create a focused branch? 3. Name one check to perform after resolving a merge conflict.",
    solution: "git diff --staged reviews what is prepared for the next commit. A focused branch isolates the work and makes review easier. After resolving a conflict, inspect the full file, confirm no conflict markers remain, and run tests or other checks relevant to the change.",
    assignment: "Create a practice repository for a small note or webpage. Make two meaningful commits with clear messages, create a branch for one change, inspect the staged diff, and write a short reflection on what Git history makes easier to recover or review.",
    quiz: [
      { question: "What is the purpose of the staging area?", options: ["Choose changes for the next commit", "Host a live website", "Encrypt the whole drive", "Resolve every merge conflict automatically"], answer: 0, explanation: "Staging allows a developer to select the changes included in a commit." },
      { question: "What should you do after resolving a conflict?", options: ["Inspect the result and run relevant checks", "Assume the merge is correct", "Delete the repository", "Commit secret credentials"], answer: 0, explanation: "Conflict resolution requires review and validation because Git cannot decide intended behavior." }
    ]
  },
  {
    id: "aptitude", title: "Aptitude: Break down a timed reasoning problem", category: "Career skills", skill: "Aptitude", minutes: 30, level: "Beginner",
    description: "A foundational introduction to structured quantitative reasoning, estimation, and checking an answer under time pressure.",
    prerequisites: ["Basic arithmetic"],
    why: "A repeatable problem-solving process can improve clarity and reduce avoidable mistakes in assessments and everyday analysis.",
    sections: [
      { heading: "Translate words into a model", body: "First identify what is asked, what information is given, and what assumptions are required. Represent the relationship with a small equation or table before calculating. Estimation can reveal whether a result is plausible, but it does not replace checking the exact computation." },
      { heading: "Check units and edge conditions", body: "Keep units attached to intermediate values, especially when comparing rates, percentages, or time. After solving, substitute the answer back into the original conditions and check that it answers the question asked. If time is limited, show the key reasoning so a reviewer can follow the method even if arithmetic needs correction." }
    ],
    code: `# Example: 3 study sessions take 25 minutes each.
sessions = 3
minutes_each = 25
total_minutes = sessions * minutes_each
hours = total_minutes / 60
print(total_minutes, "minutes")
print(hours, "hours")`,
    exercise: "A club plans four 35-minute review sessions. 1. Find the total minutes. 2. Convert to hours and minutes. 3. Estimate first, then verify the exact result.",
    solution: "Four times 35 is 140 minutes. Since 120 minutes is two hours, the total is 2 hours 20 minutes. An estimate of about 2.3 hours is consistent with 140 divided by 60.",
    assignment: "Choose a multi-step arithmetic word problem from a legitimate practice source. Write the known values and units, show an estimate, solve step by step, and verify the answer by substituting it back. Record which step took the most care rather than claiming a score or result.",
    quiz: [
      { question: "Why estimate before doing exact arithmetic?", options: ["To catch results that are implausible", "To guarantee a correct answer without calculation", "To remove units", "To make every problem linear"], answer: 0, explanation: "Estimation is a sanity check that can expose large arithmetic or setup errors." },
      { question: "What is a useful final check?", options: ["Confirm the result's units and test it against the question", "Round every answer to zero", "Ignore assumptions", "Change the problem after solving"], answer: 0, explanation: "Units and substitution help verify that the result matches the original conditions." }
    ]
  },
  {
    id: "communication", title: "Communication: Explain technical work clearly", category: "Career skills", skill: "Communication", minutes: 30, level: "Beginner",
    description: "A foundational introduction to audience-aware explanations, active listening, and a useful structure for discussing a challenge.",
    prerequisites: ["No presentation experience required"],
    why: "Clear communication helps teams make decisions, exchange feedback, and understand technical work and its limitations.",
    sections: [
      { heading: "Adapt explanation to the listener", body: "Begin with the listener's goal and choose only the technical detail needed for that decision. Define unfamiliar terms, organize information in a logical order, and distinguish observed facts from assumptions. A concise explanation is not a shallow explanation when it preserves the reasoning and caveats that matter." },
      { heading: "Listen and structure examples honestly", body: "Active listening includes clarifying the question, reflecting important details, and checking whether a response answered the concern. For a behavioral interview, a structure such as Situation, Task, Action, Result can help organize an actual example. Do not invent achievements; explain your own contribution, what changed, and what you learned, even when the result was mixed." }
    ],
    code: `# A planning outline, not a script to memorize
context = "What was happening?"
responsibility = "What part was mine?"
actions = "What did I actually do and why?"
outcome = "What happened, and what did I learn?"

for prompt in [context, responsibility, actions, outcome]:
    print(prompt)`,
    exercise: "1. Choose a real low-stakes learning or teamwork experience. 2. Write one factual sentence for context, your responsibility, action, and outcome. 3. Remove any claim you cannot support and add one lesson or next step.",
    solution: "A strong outline states context briefly, identifies the speaker's actual role, gives specific actions, and reports an honest outcome or learning. If the outcome was uncertain or incomplete, say so and explain what evidence or follow-up would be needed; do not substitute a fabricated success.",
    assignment: "Prepare a two-minute explanation of a technical concept for a non-specialist. Start with why it matters, use one analogy only if it remains accurate, explain one limitation, and ask a listener what was unclear. Revise based on the feedback and note what changed.",
    quiz: [
      { question: "What is a good first step when explaining a technical topic?", options: ["Understand the listener's goal and context", "Use the most jargon possible", "Hide uncertainty", "Start with every implementation detail"], answer: 0, explanation: "The audience and decision determine which detail is relevant and how to frame it." },
      { question: "What should a behavioral interview example do?", options: ["Describe a truthful situation, actions, and outcome or learning", "Claim work that someone else did", "Guarantee a future result", "Avoid mentioning context"], answer: 0, explanation: "A structured, honest example makes the candidate's contribution and learning understandable." }
    ]
  }
];

export const projectBriefs = [
  {
    id: "campus", title: "Campus Resource Exchange", category: "Full-stack application",
    description: "Build a small campus directory where students can list, discover, and request shared study resources such as books, equipment, or notes. Treat listings as user-provided information and make availability and request state clear; the project does not imply that any real campus service exists.",
    technologies: ["HTML", "CSS", "JavaScript or React", "SQL", "Git"],
    prerequisites: ["HTML and CSS fundamentals", "Basic JavaScript", "Introductory SQL is helpful"],
    steps: ["Interview or observe a few consenting peers about one resource-sharing task; document needs without collecting unnecessary personal data.", "Sketch listing, detail, empty, and request-confirmation states; define what a listing contains and which fields are public.", "Implement a responsive interface with search or filtering and a clear way to create, edit, and mark a sample listing unavailable.", "Add persistence only after defining data validation, access rules, and how duplicate or stale requests are handled.", "Test keyboard use, narrow layouts, invalid inputs, and the complete request path; document known limits and setup instructions."],
    milestones: ["Problem and data model: state the user task, define listing and request fields, and identify privacy-sensitive information to exclude.", "Navigable prototype: build semantic screens for browsing, listing details, an empty search, and a request result using sample data.", "Working core flow: implement listing creation and search/filter behavior with input validation and understandable feedback.", "Reviewed project: persist data if within scope, test accessibility and edge cases, document run steps, and list unresolved risks honestly."],
    evaluation: ["A reader can explain the intended user task and data boundaries.", "Listings and requests have clear states, validation, and empty/error feedback.", "Keyboard navigation and responsive layout are usable.", "Tests cover ordinary, missing, duplicate, and unavailable-resource cases.", "Documentation distinguishes a learning prototype from a deployed campus service."],
    difficulty: "Beginner to intermediate"
  },
  {
    id: "study-habits", title: "Study Habit Analytics", category: "Data and visualization",
    description: "Create a privacy-conscious tool that helps a learner review self-entered study sessions over time. Emphasize descriptive summaries rather than unsupported predictions, judgments, or claims that one study pattern works for everyone.",
    technologies: ["Python", "CSV or SQLite", "SQL", "Charting library", "Git"],
    prerequisites: ["Basic Python or spreadsheet skills", "Familiarity with averages and simple tables"],
    steps: ["Specify the question the learner wants to answer, such as how many minutes were recorded per subject in a week.", "Design a minimal data record with date, duration, and optional subject; explain that the entries are self-reported and can be incomplete.", "Load sample or synthetic data, validate date and duration fields, and handle missing or invalid records explicitly.", "Calculate transparent summaries and create a labeled chart with units, time range, and a note on incomplete data.", "Test edge cases such as no records and zero duration; document local storage, data deletion, and interpretation limits."],
    milestones: ["Question and schema: select one descriptive question and define the smallest useful, non-sensitive session record.", "Reliable ingestion: read sample records, validate them, and report rejected or incomplete rows instead of silently distorting results.", "Transparent analysis: compute grouped totals or averages and check each result against a small hand-worked example.", "Readable report: show a clearly labeled visualization, include an empty state and limitations note, and provide a way to remove sample data."],
    evaluation: ["Data fields and assumptions are documented and limited to project needs.", "Calculations can be checked against a hand-worked sample.", "Charts include labels, units, and a clear date range.", "Missing, malformed, and empty data are handled honestly.", "The interface does not present correlation or self-reported totals as causal advice."],
    difficulty: "Beginner"
  },
  {
    id: "opportunity-tracker", title: "Accessible Opportunity Tracker", category: "Web application",
    description: "Build a small personal tracker for links to programs or opportunities that a student chooses to save. Keep source, last-checked date, eligibility notes, and deadline uncertainty visible; never imply a listing is open unless the official source has been checked.",
    technologies: ["HTML", "CSS", "JavaScript or React", "Local storage or SQL", "Git"],
    prerequisites: ["HTML and CSS fundamentals", "Basic JavaScript", "Introductory accessibility concepts"],
    steps: ["Define the record fields: organization, official source URL, type, last verified date, personal notes, and a status that can represent unknown.", "Design a form and list with semantic labels, keyboard support, clear focus, and an accessible way to hear validation messages.", "Implement add, edit, archive, and source-link behavior using sample entries; do not scrape sites or invent vacancies.", "Show stale verification dates and distinguish a saved portal from a confirmed open role.", "Test with keyboard-only navigation, screen-reader-friendly labels where available, invalid URLs, empty lists, and small screens."],
    milestones: ["Trust model: document how source URLs, verification dates, and unknown status prevent misleading vacancy claims.", "Accessible prototype: implement the labeled save form and opportunity list with visible keyboard focus.", "Personal tracking flow: add, edit, archive, and revisit saved records; surface when verification is old or missing.", "Quality review: test empty and invalid states, check responsive accessibility, and document that official listings must be rechecked."],
    evaluation: ["Source URL and verification date are visible for each saved record.", "Unknown, expired, or unverified status is not rendered as an open vacancy.", "Form controls have programmatic labels and keyboard access.", "Validation errors explain how to correct an entry.", "The project does not claim live vacancy coverage or automated verification."],
    difficulty: "Beginner to intermediate"
  },
  {
    id: "secure-study-api", title: "Secure Study API", category: "Backend and security",
    description: "Design a small API for a learner's study sessions, applying basic validation, authentication concepts, access boundaries, and safe operational defaults in an authorized local environment.",
    technologies: ["Node.js or Python", "HTTP", "SQL", "Automated tests", "Git"],
    prerequisites: ["Basic programming", "Introductory HTTP and SQL", "Basic security awareness"],
    steps: ["Write a minimal API contract for creating and listing a user's own study sessions, including validation and error responses.", "Define a data model and state how a request's authenticated identity is connected to stored records.", "Implement input validation and parameterized database operations; keep credentials outside version control.", "Add authorization checks so one test user cannot read or modify another user's records.", "Write tests for valid, malformed, unauthenticated, unauthorized, missing, and duplicate cases; document that the local exercise is not a security certification."],
    milestones: ["Contract and threat sketch: define endpoints, data fields, trust boundaries, and at least two plausible misuse cases.", "Validated core endpoint: implement create/read behavior with explicit input constraints and safe query parameterization.", "Authorization and tests: ensure ownership checks apply to every record operation and cover cross-user denial cases.", "Operational review: handle errors without leaking secrets, document environment setup and credential rotation, and state deployment limits."],
    evaluation: ["API requests and responses have documented shapes and status behavior.", "Input validation rejects malformed or out-of-range values.", "Queries are parameterized and secrets are not committed.", "Tests demonstrate authentication and ownership checks, including denial cases.", "Documentation avoids claiming the sample is production-secure or independently audited."],
    difficulty: "Intermediate"
  }
];

export const opportunities = [
  { id: 'google', title: 'Explore internships at Google', organization: 'Google', type: 'Internships', description: 'Engineering, research and business internship pathways. Browse official listings to check current availability.', eligibility: 'Role-specific. Check degree, location and work authorization requirements on the official listing.', deadline: 'Varies by listing — verify on official site', url: 'https://www.google.com/about/careers/applications/internships', tags: ['Technology', 'Global'], verified: '2026-12-03' },
  { id: 'microsoft', title: 'Microsoft university internships', organization: 'Microsoft', type: 'Internships', description: 'Official university internship and early-career program directory.', eligibility: 'Current Bachelor’s, Master’s, MBA or PhD students; additional role and location requirements apply.', deadline: 'Varies by listing — verify on official site', url: 'https://careers.microsoft.com/students/', tags: ['Technology', 'Students'], verified: '2026-12-03' }
];

export const interviewQuestions = [
  { id: "technical-1", category: "Technical", question: "How would you explain the difference between a primary key and a foreign key?", guidance: "Define each in plain language, describe the relationship they express, and use a small example. Mention that constraints can help prevent invalid references.", example: "A primary key identifies a row in its own table; a foreign key stores a reference to a key in another table, such as an enrollment pointing to a student." },
  { id: "technical-2", category: "Technical", question: "How would you investigate a function that returns the wrong result?", guidance: "Clarify expected behavior, reproduce the issue with a small input, inspect intermediate values, compare with an edge case, then test the fix. Explain how you would avoid changing unrelated behavior.", example: "For a search function, I would test a present target, an absent target, a duplicate, and an empty list, then trace the returned index against the contract." },
  { id: "hr-1", category: "HR", question: "Tell me about a time you had to learn something unfamiliar.", guidance: "Choose a real example, explain the context and your responsibility, describe concrete learning actions, and be candid about the outcome and what you would do next. Do not inflate your role.", example: "A truthful structure could be: I encountered [specific topic], needed to [actual task], tried [actions], and learned [evidence-based takeaway]. Fill each bracket only with your own experience." },
  { id: "hr-2", category: "HR", question: "What kind of team environment helps you do your best work?", guidance: "Connect a working preference to a practical behavior, such as requesting clear priorities or sharing progress early. Include one way you adapt when team needs differ.", example: "I work well when priorities and ownership are explicit, so I confirm the next deliverable and share blockers early; I can adapt by agreeing on a check-in rhythm that suits the team." },
  { id: "aptitude-1", category: "Aptitude", question: "A task takes 24 minutes at a steady pace. How long would three identical tasks take, and how would you check?", guidance: "State the assumption that task times add with no overlap, multiply, keep units, and verify the scale with an estimate.", example: "3 × 24 = 72 minutes, or 1 hour 12 minutes. Since three tasks should take more than one task but less than two hours, the estimate is plausible." },
  { id: "aptitude-2", category: "Aptitude", question: "A list contains 8, 12, and 16. How would you find its mean and explain what the result represents?", guidance: "Add the values, divide by the number of observations, and distinguish the mean from a value that must occur in the list.", example: "The sum is 36 and there are three values, so the mean is 12. It is the arithmetic average, though in this example it also happens to be an observed value." },
  { id: "group-1", category: "Group discussion", question: "How should a group approach a proposal when members disagree about its cost and benefit?", guidance: "Listen for each person's assumptions, agree on decision criteria, separate evidence from estimates, and invite quieter participants before summarizing options. Disagreement should be handled respectfully, not as a contest.", example: "We could list the expected benefits, costs, and uncertainties, then compare options against agreed criteria. What evidence would help us test the largest uncertainty?" },
  { id: "group-2", category: "Group discussion", question: "How can you contribute when you do not know the answer to a discussion question?", guidance: "Be transparent about what you do not know, connect to relevant evidence you do have, ask a clarifying question, and help the group identify a way to verify its assumption.", example: "I am not certain about that figure, so I would not want to guess. We can note the assumption and check a reliable source before treating it as fact." }
];

export const assessmentQuestions: { question: string; options: string[] }[] = [
  { question: "Which kind of task sounds most satisfying to work on?", options: ["Build a usable interface or tool", "Find patterns and explain what data says", "Experiment with how a model can learn or generate", "Identify risks and protect accounts or systems", "Deploy a service and make it reliable"] },
  { question: "Which project activity would you choose first?", options: ["Turn a rough idea into a working prototype", "Clean a dataset and answer a focused question", "Compare a simple model with a baseline", "Review access and threat scenarios", "Configure hosting, monitoring, and a rollback plan"] },
  { question: "When debugging, what are you most curious to inspect?", options: ["How a feature behaves for its user", "Whether the measurements support the conclusion", "Why a model's predictions differ", "How an unexpected access path could occur", "Where a deployment or network service is failing"] },
  { question: "Which learning activity would keep your attention longest?", options: ["Making a small app easier to use", "Summarizing records with a clear chart", "Testing AI or ML ideas against evidence", "Practicing safe defensive security in a lab", "Automating a cloud deployment"] },
  { question: "What outcome would you most like to understand?", options: ["A useful feature people can try", "A trustworthy answer to a data question", "A measured model result and its limitations", "A safer system with a clear risk explanation", "A service that can be operated predictably"] }
];
