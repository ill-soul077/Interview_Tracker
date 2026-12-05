// Phase 1: Interview Prep Syllabus (Shared Core, SWE Interviews & BD CSE Lecturer)

const baseTopics = (() => {
const tuf = "https://takeuforward.org";
const prep = (path, title) => [title, tuf + "/prep-hub/" + path];
const blog = (area, path, title) => [title, tuf + "/blogs/" + area + "/" + path];
const dsa = (path, title) => blog("data-structure-and-algorithm", path, title);
const os = (path, title) => blog("operating-system", path, title);
const net = (path, title) => blog("computer-networks", path, title);
const db = (path, title) => blog("database-management-system", path, title);

const a2z = prep("strivers-a2z-dsa-sheet", "A2Z DSA sheet");
const cpp = prep("cpp", "C++ for Beginners");
const sql = prep("sql---75-frequently-asked-interview-questions", "SQL 75");
const sqlCourse = prep("sql-data-engineering-foundations", "SQL fundamentals");
const dbms = prep("dbms-databases-and-sql-explained-deeply", "DBMS sheet");
const oop = prep("oops", "OOPs in Java");
const design = prep("low-level-design", "Low Level Design");
const osSheet = prep("operating-system-by-striver", "Operating Systems sheet");
const network = prep("computer-networks-by-striver", "Computer Networks sheet");
const ml = "https://developers.google.com/machine-learning/crash-course";
const mit = "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/pages";
const cGuide = ["C pointers · cppreference", "https://en.cppreference.com/c/language/pointer"];

const row = (id, subject, title, priority, track, summary, prompt, resources) =>
  ({ id, subject, title, priority, track, summary, prompt, resources });

return [
  row("arrays-hashing", "DSA", "Arrays & hashing", "now", "shared", "Linear scans, frequency maps, prefix sums, and array edge cases.", "Count subarrays with sum k when the array can contain negative values. Explain what the map stores.", [dsa("two-sum", "Two Sum"), dsa("subarray-sum-equals-k", "Subarray Sum Equals K")]),
  row("sql-joins", "SQL & DBMS", "SQL joins & aggregation", "now", "shared", "Inner and left joins, GROUP BY, HAVING, COUNT, and NULLs.", "List every department with its employee count, including departments with no employees.", [["Table Join Operation", tuf + "/practice/sql/table-join-operation"], sql]),
  row("oop-principles", "OOP & design", "OOP principles", "now", "shared", "Classes, encapsulation, abstraction, inheritance, and polymorphism.", "Use a small Java example to show how a base-class reference can call an overridden method.", [oop]),
  row("complexity-tracing", "Programming", "Code tracing & complexity", "now", "shared", "Dry-run loops, trace output, and estimate time and auxiliary space.", "Trace a loop that doubles its counter each time. State the output for a small input and derive the complexity.", [cpp, a2z]),
  row("binary-search", "DSA", "Binary search", "now", "shared", "Search a sorted array, handle boundaries, and find first or last occurrences.", "Write binary search for the first occurrence of a value. Explain the logarithmic running time.", [dsa("binary-search-algorithm", "Binary search algorithm"), dsa("first-occurrence-in-a-sorted-array", "First occurrence in a sorted array")]),
  row("sorting", "DSA", "Sorting & divide and conquer", "now", "shared", "Know basic sorts and compare merge sort, quicksort, stability, and complexity.", "Trace merge sort on six integers. Explain its recurrence and compare its auxiliary space with in-place sorting.", [dsa("merge-sort-algorithm", "Merge sort"), a2z]),
  row("strings", "DSA", "Strings & frequency counting", "now", "shared", "Palindrome checks, character counts, and basic string manipulation.", "Check whether two strings are anagrams and explain how your solution handles repeated letters.", [dsa("valid-palindrome", "Valid Palindrome"), a2z]),
  row("recursion", "DSA", "Recursion & call stacks", "now", "shared", "Base cases, recursive calls, stack space, and Tower of Hanoi.", "Write Tower of Hanoi pseudocode and derive the number of moves for n disks.", [a2z, cpp]),
  row("linked-lists", "DSA", "Linked lists", "now", "shared", "Reverse a list and detect cycles with slow and fast pointers.", "Reverse a singly linked list in place. Test the empty list and the single-node case.", [dsa("reverse-a-singly-linked-list", "Reverse a singly linked list"), dsa("detect-cycle-linked-list", "Detect a linked-list cycle")]),
  row("stacks-queues", "DSA", "Stacks & queues", "now", "shared", "Stack and queue operations, bracket matching, and queue implementations.", "Check whether a string of brackets is balanced. Explain why a stack fits the problem.", [dsa("introduction-to-stack", "Introduction to Stack"), dsa("implement-a-queue-using-stacks", "Implement a queue using stacks")]),
  row("trees", "DSA", "Binary trees & BSTs", "now", "shared", "Tree traversals, BST search and insertion, and worst-case complexity.", "Trace the inorder and level-order traversals of a small BST. When does BST search take linear time?", [dsa("trees/binary-tree-level-order-traversal", "Level-order traversal"), dsa("binary-search-tree", "BST operations")]),
  row("graphs", "DSA", "Graphs, BFS & DFS", "now", "shared", "Adjacency lists, traversals, components, and basic cycle detection.", "Use an adjacency list to trace BFS and DFS. Modify one traversal to count connected components.", [dsa("detect-a-cycle-in-an-undirected-graph", "Undirected graph cycle detection"), a2z]),
  row("sql-subqueries", "SQL & DBMS", "SQL self-joins & subqueries", "now", "shared", "Self-joins, EXISTS, subqueries, and finding missing records.", "Write a query to find students who share an address with another student. Avoid duplicate pairs.", [sql, sqlCourse]),
  row("db-design", "SQL & DBMS", "Keys, ER diagrams & normalization", "now", "shared", "Keys, constraints, functional dependencies, ER diagrams, and 1NF to 3NF.", "Find the keys and dependencies in a student–course table, then decompose it into 3NF.", [db("normalisation-in-dbms-and-its-forms", "Normalization through 3NF"), dbms]),
  row("db-transactions", "SQL & DBMS", "Transactions, ACID & indexes", "now", "shared", "Explain transaction guarantees and when an index helps a query.", "Use a transfer between two accounts to explain atomicity. Give one reason an index can slow down writes.", [db("transactions-in-dbms-acid-properties-and-states", "Transactions and ACID"), dbms]),
  row("oop-java", "OOP & design", "Java interfaces & method behavior", "now", "shared", "Overloading, overriding, interfaces, abstract classes, and composition.", "Explain how Java interfaces allow a class to implement multiple contracts. Trace one overriding example.", [oop]),
  row("c-pointers", "Programming", "C pointers & parameter passing", "now", "lecturer", "Pointers, arrays, addresses, and function parameters.", "Explain why a swap function that receives two integers by value cannot change the caller’s variables.", [cGuide, cpp]),
  row("processes-threads", "Operating systems", "Processes, threads & scheduling", "now", "shared", "Process and thread differences, context switches, and FCFS, SJF, and round robin.", "Draw a round-robin schedule for three processes. Calculate average waiting and turnaround time.", [os("cpu-scheduling-basics", "CPU scheduling"), os("program-vs-process-vs-thread", "Program, process, and thread")]),
  row("synchronization", "Operating systems", "Synchronization & deadlock", "now", "shared", "Race conditions, mutexes, semaphores, and deadlock vs starvation.", "Explain the four deadlock conditions. Then explain how starvation can happen without deadlock.", [os("deadlock-conditions-in-operating-systems", "Deadlock conditions"), os("mutex-vs-semaphore", "Mutex vs semaphore")]),
  row("paging", "Operating systems", "Paging & virtual memory", "now", "shared", "Pages, frames, page tables, offsets, and address calculations.", "With a 32-bit virtual address and 4 KiB pages, calculate the offset width and number of virtual pages.", [os("paging-in-memory-management", "Paging in memory management"), osSheet]),
  row("network-models", "Networking", "OSI, TCP/IP, TCP & UDP", "now", "shared", "Layer responsibilities, transport choices, and common protocols.", "Compare TCP and UDP. Choose one for a file transfer and one for live voice, then justify both choices.", [net("osi-model-layers-and-protocols", "OSI layers and protocols"), net("udp-user-datagram-protocol-basics-and-working", "UDP basics")]),
  row("network-subnet", "Networking", "IPv4 subnetting, DNS & HTTP", "now", "shared", "CIDR, subnet masks, domain lookup, and HTTP/HTTPS request flow.", "Find the network address and usable host range for 192.0.2.70/26. Then explain what DNS does before an HTTP request.", [net("classless-addressing-cidr-and-route-aggregation", "CIDR and route aggregation"), network]),
  row("ml-generalization", "AI & ML", "Data splits, overfitting & bias–variance", "now", "lecturer", "Supervised vs unsupervised learning, data splits, and generalization.", "A model has high training accuracy and much lower validation accuracy. Diagnose the issue and explain how to choose a final test set.", [["Data splits and generalization", ml + "/overfitting"], ["Google ML Glossary", "https://developers.google.com/machine-learning/glossary"]]),
  row("ml-evaluation", "AI & ML", "Features & classification metrics", "now", "lecturer", "Feature engineering, confusion matrices, precision, recall, F1, and ROC/AUC.", "Compare precision and recall for a classifier where missing positives is costly. Calculate both from a confusion matrix.", [["Classification metrics", ml + "/classification"], ["Working with numerical data", ml + "/numerical-data"]]),
  row("ml-ensembles", "AI & ML", "Bagging, boosting & stacking", "now", "lecturer", "Understand how these approaches combine models and how their training differs.", "Explain why random forests are associated with bagging. Compare that with boosting and stacking.", [["scikit-learn ensemble guide", "https://scikit-learn.org/stable/modules/ensemble"]]),
  row("digital-logic", "Digital logic", "Boolean logic, multiplexers & decoders", "now", "lecturer", "Truth tables, Boolean simplification, combinational logic, and multiplexers.", "Sketch an 8-to-1 multiplexer using two 4-to-1 multiplexers and a final selector.", [["Nand2Tetris: Boolean Logic", "https://www.nand2tetris.org/project01"], ["MIT: Computation Structures notes", mit + "/lecture-notes/"]]),
  row("windows", "DSA", "Sliding window & two pointers", "next", "shared", "Fixed and variable windows, pair searches, and when a window is valid.", "Find the maximum sum for any length-k window. Explain what changes for a variable-length window.", [dsa("two-pointer-introduction", "Two-pointer introduction"), dsa("maximum-sum-subarray-of-size-k", "Maximum sum subarray of size k")]),
  row("heaps", "DSA", "Heaps & priority queues", "next", "shared", "Heap properties, insertion, removal, and top-k problems.", "Find the k largest values using a min-heap. Explain why its size can stay at k.", [dsa("introduction-to-heap", "Introduction to Heap"), dsa("k-th-largest-element-in-an-array", "K-th largest element")]),
  row("greedy", "DSA", "Greedy & interval scheduling", "next", "shared", "Greedy choices, sorting intervals, and justification by example or proof.", "Choose the maximum number of non-overlapping meetings. Explain why picking the earliest finish works.", [dsa("n-meetings-in-one-room", "Meeting scheduling with greedy")]),
  row("backtracking-dp", "DSA", "Backtracking & basic DP", "next", "shared", "Subset generation, memoization, tabulation, and state transitions.", "Generate all subsets of an array. Then solve a separate stair-counting problem with memoization and tabulation.", [a2z]),
  row("graph-extensions", "DSA", "Topological sort, Dijkstra & MST", "next", "shared", "Dependency ordering, nonnegative shortest paths, and Prim vs Kruskal.", "Trace Dijkstra on a small weighted graph. Explain how a shortest-path tree differs from a minimum spanning tree.", [dsa("course-schedule-i", "Course Schedule I"), dsa("dijkstras-algorithm", "Dijkstra’s algorithm"), a2z]),
  row("sql-window", "SQL & DBMS", "SQL ranking, window functions & CTEs", "next", "shared", "Top-N queries, ROW_NUMBER, DENSE_RANK, and basic CTEs.", "Return the top two distinct salaries per department while keeping ties.", [sql]),
  row("db-formal", "SQL & DBMS", "Relational algebra & schedules", "next", "lecturer", "Selection, projection, joins, transaction schedules, and serializability.", "Express a join-and-filter query in relational algebra. Then check a small schedule for conflicting actions.", [dbms]),
  row("os-next", "Operating systems", "Page replacement & disk scheduling", "next", "lecturer", "FIFO, LRU, and basic disk scheduling algorithms.", "Trace FIFO and LRU on the same page-reference string. Count the page faults for both.", [os("fifo-page-replacement-algorithm", "FIFO page replacement"), os("lru-page-replacement-algorithm", "LRU page replacement"), osSheet]),
  row("network-routing", "Networking", "Routing basics & NAT", "next", "shared", "Routing tables, forwarding, and basic address translation.", "Use a small routing table to choose the longest-prefix match for a packet.", [net("nat-packet-flow", "NAT packet flow"), network]),
  row("solid", "OOP & design", "SOLID & design patterns", "next", "swe", "SOLID, Strategy, Factory Method, and Observer.", "Choose a pattern for switching between different payment methods and explain the choice.", [design]),
  row("aptitude", "Aptitude", "Math, reasoning & English", "next", "swe", "Percentages, simple algebra, logic, and sentence-level English for aptitude screens.", "Solve a short mixed set under time pressure and identify the type of mistake you repeat.", [["Quantitative aptitude", tuf + "/practice/quantitative"], ["Logical reasoning", tuf + "/practice/logical"], ["Verbal practice", tuf + "/practice/verbal"]]),
  row("digital-state", "Digital logic", "Flip-flops & sequential circuits", "next", "lecturer", "Clocked storage, D flip-flops, registers, and state.", "Draw the output of a D flip-flop over several rising clock edges.", [["Nand2Tetris: Memory", "https://www.nand2tetris.org/project03"]]),
  row("architecture", "Architecture & theory", "CPU architecture, cache & pipelining", "next", "lecturer", "CPU datapath, memory hierarchy, cache hits and misses, and pipeline hazards.", "Given a small direct-mapped cache, calculate which accesses hit. Explain what can stall a pipeline.", [["MIT: Computation Structures notes", mit + "/lecture-notes/"], ["MIT: Pipelining practice", mit + "/tutorial-problems/"]]),
  row("automata", "Architecture & theory", "Theory of computation", "next", "lecturer", "Finite automata (DFA and NFA), regular expressions, and regular languages.", "Draw a DFA for binary strings ending in 01. Explain how a DFA differs from an NFA.", [["MIT: Finite Automata and Regular Expressions", "https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/resources/introduction-finite-automata-regular-expressions/"], ["MIT: Automata lecture notes", "https://ocw.mit.edu/courses/6-045j-automata-computability-and-complexity-spring-2011/pages/lecture-notes/"]]),
  row("compilers", "Architecture & theory", "Compiler design", "next", "lecturer", "Tokens, lexical analysis, grammars, and top-down parsing.", "Tokenize a simple assignment and show how its token sequence fits a small grammar.", [["Stanford CS143: Compiler handouts", "https://web.stanford.edu/class/archive/cs/cs143/cs143.1128/"]]),
  row("sdlc-testing", "Software engineering", "SDLC & software testing", "next", "lecturer", "Development stages, unit vs integration tests, and boundary cases.", "Choose unit and integration tests for a sign-up form, then justify two boundary test cases.", [["IBM: Software Development Lifecycle", "https://www.ibm.com/think/topics/sdlc"], ["MIT: Software Construction readings", "https://www.ocw.mit.edu/courses/6-005-software-construction-spring-2016/pages/readings/"]]),
  row("tries", "DSA", "Tries & advanced string matching", "later", "shared", "Prefix tries and advanced pattern matching such as KMP.", "Implement prefix lookup in a trie and explain its time cost in terms of the query length.", [dsa("trie-implementation", "Trie implementation"), a2z]),
  row("hard-dsa", "DSA", "Bit manipulation & advanced DSA", "later", "shared", "Basic XOR first, then harder bit tricks, graph problems, and DP variants as needed.", "Use XOR to find the one value with an odd occurrence count. Explain which input assumptions your solution needs.", [a2z]),
  row("backend-design", "OOP & design", "Backend & small system-design exercises", "later", "swe", "HTTP API basics, data models, and design choices in a small service.", "Outline the API and table schema for a URL shortener. Explain the main trade-off in your short-code strategy.", [design, network]),
  row("db-production", "SQL & DBMS", "Advanced SQL & production databases", "later", "swe", "Date ranges, hierarchical queries, query plans, recovery, and scaling.", "Read a simple query plan and identify when a full scan might be reasonable.", [sqlCourse, dbms]),
  row("systems-advanced", "Operating systems", "Advanced systems & networking", "later", "shared", "Kernel internals, virtualization, advanced routing, and wireless networking.", "Explain one difference between a virtual machine and a container in terms of their use of the host kernel.", [osSheet, network]),
];
})();

const { syllabus, subjects, curriculum } = (() => {

const a2z = ["TakeUForward A2Z", "https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet"];
const cpp = ["TakeUForward C++", "https://takeuforward.org/prep-hub/cpp"];
const sql = ["TakeUForward SQL 75", "https://takeuforward.org/prep-hub/sql---75-frequently-asked-interview-questions"];
const pg = ["PostgreSQL tutorial", "https://www.postgresql.org/docs/current/tutorial.html"];
const db = ["TakeUForward DBMS", "https://takeuforward.org/prep-hub/dbms-databases-and-sql-explained-deeply"];
const oop = ["TakeUForward OOP", "https://takeuforward.org/prep-hub/oops"];
const lld = ["TakeUForward low-level design", "https://takeuforward.org/prep-hub/low-level-design"];
const os = ["TakeUForward Operating Systems", "https://takeuforward.org/prep-hub/operating-system-by-striver"];
const cn = ["TakeUForward Computer Networks", "https://takeuforward.org/prep-hub/computer-networks-by-striver"];
const algo = ["MIT Introduction to Algorithms", "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/"];
const discrete = ["MIT Mathematics for Computer Science", "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/readings/"];
const hardware = ["MIT Computation Structures", "https://ocw.mit.edu/courses/6-004-computation-structures-spring-2009/pages/lecture-notes/"];
const theory = ["MIT Automata, Computability, and Complexity", "https://ocw.mit.edu/courses/6-045j-automata-computability-and-complexity-spring-2011/pages/lecture-notes/"];
const compiler = ["Stanford CS143 handouts", "https://web.stanford.edu/class/archive/cs/cs143/cs143.1128/"];
const ml = ["Google ML Crash Course", "https://developers.google.com/machine-learning/crash-course"];
const testing = ["MIT Software Construction", "https://www.ocw.mit.edu/courses/6-005-software-construction-spring-2016/pages/readings/"];
const tools = ["MIT Missing Semester", "https://missing.csail.mit.edu/"];
const web = ["MDN Learn Web Development", "https://developer.mozilla.org/en-US/docs/Learn_web_development"];
const http = ["MDN HTTP guide", "https://developer.mozilla.org/en-US/docs/Web/HTTP"];
const distributed = ["IBM distributed systems", "https://www.ibm.com/think/topics/distributed-systems"];
const row = (id, subject, title, priority, track, summary, prompt, ...resources) =>
  ({ id, subject, title, priority, track, summary, prompt, resources });

const added = [
  row("control-flow", "Programming", "Variables, control flow & functions", "now", "shared", "Types, conditions, loops, input/output, scope and parameters.", "Read a list of integers and count the positive values. Trace your function by hand on three inputs.", cpp),
  row("debugging", "Programming", "Debugging & edge cases", "now", "shared", "Isolate bugs with a minimal failing case, traces, assertions and a debugger.", "A loop skips the final element of an array. Identify the off-by-one error and write three regression cases.", tools, testing),
  row("language-collections", "Programming", "Standard-library collections", "now", "shared", "Use dynamic arrays, maps, sets, stacks and queues in your main language.", "Choose a library collection for counting words and another for removing duplicates while preserving order.", cpp, ["Python tutorial", "https://docs.python.org/3/tutorial/"]),
  row("references-memory", "Programming", "References, lifetime & memory", "next", "shared", "Scope, object lifetime, stack and heap concepts, value vs reference semantics.", "Compare a local variable with a dynamically allocated object. When can a reference become invalid?", cpp, os),
  row("exceptions-io", "Programming", "Exceptions, files & resource cleanup", "next", "swe", "Handle failed operations and close files or other resources correctly.", "Write pseudocode that reads a file, handles malformed input and releases the file on every path.", ["Python tutorial", "https://docs.python.org/3/tutorial/"], testing),
  row("brute-optimal", "DSA", "Brute force, invariants & optimization", "now", "shared", "Develop a simple baseline, explain correctness and improve the bottleneck.", "Start with a quadratic pair-sum solution. Explain how hashing changes the runtime and memory use.", algo, a2z),
  row("prefix-sums", "DSA", "Prefix sums & Kadane’s algorithm", "now", "shared", "Compute range sums and find a maximum-sum contiguous subarray.", "Build a prefix-sum array. Then trace Kadane’s algorithm on an all-negative input.", ["Subarray Sum Equals K", "https://takeuforward.org/blogs/data-structure-and-algorithm/subarray-sum-equals-k"], a2z),
  row("matrix", "DSA", "Matrices & grid traversal", "next", "shared", "Index boundaries, traversal orders, flood fill and grid BFS.", "Count the connected islands in a rectangular grid using four-way moves.", a2z, algo),
  row("intervals", "DSA", "Intervals & merge patterns", "next", "shared", "Sort and merge intervals, handle shared endpoints and test boundary cases.", "Merge overlapping intervals and explain how your answer changes for half-open endpoints.", a2z),
  row("binary-on-answer", "DSA", "Binary search on the answer", "next", "shared", "Recognize a monotone feasibility condition and search for its boundary.", "Find the smallest capacity that ships a list of weights within D days. Define the feasibility check.", a2z),
  row("monotone", "DSA", "Monotonic stacks & deques", "next", "shared", "Use ordered stacks for next-greater queries and deques for window maxima.", "Find the next greater element for each number. Explain why each item is pushed and popped at most once.", a2z),
  row("disjoint-set", "DSA", "Union–find & graph connectivity", "next", "shared", "Path compression, union by size, cycle detection and connected components.", "Trace unions on five nodes. Identify the first edge that would create a cycle in an undirected graph.", a2z, algo),
  row("dp-states", "DSA", "DP patterns beyond the basics", "next", "shared", "Knapsack, subsequences, grid paths and state compression.", "Derive a 0/1 knapsack recurrence. Explain why a one-dimensional implementation updates capacities backwards.", a2z, algo),
  row("advanced-graph", "DSA", "Advanced graphs & shortest paths", "later", "shared", "Negative edges, strongly connected components, and algorithms for all-pairs paths.", "Explain why Dijkstra can fail with a negative edge. Choose a suitable alternative.", a2z, algo),
  row("range-queries", "DSA", "Fenwick trees & segment trees", "later", "shared", "Answer range queries when array values can change.", "Compare using prefix sums and a segment tree for a workload with many point updates.", algo, a2z),
  row("recurrences", "Discrete math & probability", "Recurrences & asymptotic bounds", "next", "lecturer", "Big O, Omega and Theta. Solve simple recurrences with recursion trees or substitution.", "Derive the time bound for T(n) = 2T(n/2) + n and explain what each term represents.", discrete, algo),
  row("logic-proof", "Discrete math & probability", "Logic, sets & proof methods", "next", "lecturer", "Propositional logic, sets, quantifiers, direct proofs, contradiction and induction.", "Negate a quantified statement and prove a simple formula by induction.", discrete),
  row("relations-counting", "Discrete math & probability", "Relations, functions & counting", "next", "lecturer", "Equivalence relations, bijections, permutations, combinations and the pigeonhole principle.", "Count how many five-character codes contain exactly two digits when positions matter.", discrete),
  row("probability", "Discrete math & probability", "Probability & Bayes’ rule", "next", "lecturer", "Conditional probability, independence, random variables and expectation.", "Compute the probability of a true positive given an observed positive result and a known base rate.", discrete),
  row("graph-math", "Discrete math & probability", "Graph theory fundamentals", "next", "lecturer", "Degrees, paths, trees, connectivity, bipartite graphs and graph proofs.", "Prove that the sum of all degrees in an undirected graph is twice its number of edges.", discrete),
  row("sql-basics", "SQL & DBMS", "SQL filters, grouping & NULL", "now", "shared", "SELECT, WHERE, ORDER BY, DISTINCT, grouping and three-valued logic.", "Explain the results of COUNT(*) and COUNT(score) on a table with missing scores.", sql, pg),
  row("sql-data-changes", "SQL & DBMS", "SQL data and schema changes", "now", "shared", "CREATE, INSERT, UPDATE, DELETE, constraints and transactions.", "Define tables for students and courses and add a foreign key that rejects invalid enrollments.", pg, db),
  row("sql-set", "SQL & DBMS", "SQL set operations & query order", "next", "shared", "UNION, UNION ALL, INTERSECT, EXCEPT and logical query processing.", "Find customers who bought from one category but never from another. Explain how duplicates affect your result.", sql, pg),
  row("indexes-plans", "SQL & DBMS", "Index choices & query plans", "next", "swe", "Compare common index structures, selectivity and query plan basics.", "Choose an index for a frequent query with equality on user_id and a date-range filter.", db, pg),
  row("relational-concurrency", "SQL & DBMS", "Isolation & concurrency anomalies", "next", "shared", "Dirty reads, non-repeatable reads, phantoms, locks and isolation levels.", "Create a two-transaction example of a non-repeatable read and explain how isolation affects it.", db, pg),
  row("oop-object-design", "OOP & design", "Object relationships & UML", "next", "shared", "Association, aggregation, composition and small class diagrams.", "Sketch the classes and relationships for a library system with loans and borrowing rules.", oop, lld),
  row("ll-design", "OOP & design", "Low-level design exercises", "next", "swe", "Map requirements to interfaces and data models. Explain class responsibilities.", "Design a simple notification service that can add delivery channels with small changes.", lld),
  row("scheduling", "Operating systems", "CPU scheduling calculations", "now", "shared", "Waiting time, turnaround time, response time and scheduling trade-offs.", "Calculate waiting and turnaround times under FCFS and round robin for the same arrivals and burst lengths.", os),
  row("ipc-syscalls", "Operating systems", "System calls & interprocess communication", "next", "shared", "User and kernel modes, system calls, pipes and shared memory.", "Explain how a program reads a file through a system call. Compare a pipe with shared memory.", os),
  row("filesystems", "Operating systems", "File systems & storage", "next", "shared", "Directories, file metadata, buffers, and storage I/O basics.", "Describe the difference between a file descriptor and file metadata.", os),
  row("memory-translation", "Operating systems", "TLBs, page faults & address translation", "next", "shared", "Follow a memory access through the TLB and page table.", "Explain the difference between a TLB miss and a page fault using a single memory reference.", os),
  row("tcp-flow", "Networking", "TCP reliability & flow control", "next", "shared", "Handshakes, sequence numbers, retransmission and flow vs congestion control.", "Explain how TCP responds to packet loss and how that differs from a slow receiver.", cn),
  row("name-http", "Networking", "What happens when you open a URL?", "now", "shared", "DNS resolution, transport setup, TLS, HTTP request and response.", "Walk through a browser opening an HTTPS URL from an empty cache.", cn, http),
  row("lan-ethernet", "Networking", "Ethernet, switching & ARP", "next", "lecturer", "MAC addresses, frames, local delivery and gateway selection.", "Explain how a device uses ARP when sending traffic to a host outside its subnet.", cn),
  row("binary-representation", "Digital logic & hardware", "Number systems & signed representation", "now", "lecturer", "Binary and hex conversion, two’s complement, overflow and bit widths.", "Represent −13 in eight-bit two’s complement and explain how to detect signed addition overflow.", hardware),
  row("logic-kmap", "Digital logic & hardware", "Boolean algebra & Karnaugh maps", "next", "lecturer", "Truth tables, De Morgan’s laws, SOP/POS and simplification.", "Simplify a four-variable Boolean expression with a K-map and draw the gates.", hardware),
  row("counter-fsm", "Digital logic & hardware", "Counters, registers & finite-state circuits", "next", "lecturer", "State diagrams, clocked registers and state transitions.", "Sketch a synchronous modulo-four counter and write its state transition table.", hardware),
  row("cpu-isa", "Computer architecture", "Instructions, assembly & datapaths", "next", "lecturer", "Registers, ALU operations, instruction cycles and addressing modes.", "Trace a load followed by an add and identify which datapath components are used.", hardware),
  row("pipeline-hazards", "Computer architecture", "Pipeline hazards & performance", "next", "lecturer", "CPI, data and control hazards, forwarding and stalls.", "Show where a dependent instruction would stall in a simple five-stage pipeline.", hardware),
  row("automata-cfg", "Theory & compilers", "Context-free grammars & computability", "next", "lecturer", "CFGs, parse trees, pushdown automata and the idea of decidability.", "Write a grammar for balanced parentheses and draw a parse tree for a short string.", theory),
  row("complexity-classes", "Theory & compilers", "P, NP & reductions", "later", "lecturer", "Decision problems, verification, NP-completeness and polynomial-time reductions.", "Explain the difference between finding an answer and verifying a candidate answer using a graph problem.", theory),
  row("compiler-phases", "Theory & compilers", "Parsing, semantic checks & intermediate code", "next", "lecturer", "Parser roles, type checking, symbol tables and three-address code.", "Turn a simple arithmetic assignment into three-address code. Identify a type error a parser alone cannot find.", compiler),
  row("git", "Software engineering & tools", "Git branches, merges & review", "now", "swe", "Commits, branches, diffs, merges, conflicts and code review.", "Describe how to resolve a merge conflict and verify that the resolution preserves both intended changes.", ["Pro Git book", "https://git-scm.com/book/en/v2"]),
  row("linux", "Software engineering & tools", "Shell & Linux fundamentals", "next", "swe", "Files, processes, permissions, pipes and redirects.", "Combine shell commands to count matching lines in a local log file and explain each pipe.", tools),
  row("testing-techniques", "Software engineering & tools", "Test design & regression tests", "now", "shared", "Unit and integration tests, equivalence partitions, boundaries and regressions.", "Design boundary tests for a form that accepts ages from 18 through 65. Identify a useful regression test.", testing),
  row("requirements", "Software engineering & tools", "Requirements, Agile & maintenance", "next", "shared", "Functional and non-functional requirements, iteration, review and maintenance.", "Write one acceptance criterion and one non-functional requirement for a course registration system.", ["IBM SDLC guide", "https://www.ibm.com/think/topics/sdlc"], testing),
  row("project-explanation", "Software engineering & tools", "Project explanation & trade-offs", "now", "swe", "Explain your role, your design decisions, testing and what you would improve.", "Give a 90-second explanation of one project. Name one decision you made and the trade-off it introduced.", testing, lld),
  row("web-basics", "Web, backend & distributed systems", "Web fundamentals & accessibility", "next", "swe", "HTML, CSS, JavaScript, keyboard access, semantic markup and responsive layouts.", "Explain how a semantic form label helps a user and why a button is appropriate for a submit action.", web),
  row("api", "Web, backend & distributed systems", "REST APIs & HTTP semantics", "next", "swe", "Resources, HTTP methods, status codes, idempotency and input validation.", "Design an API for creating and listing tasks. Explain which operations should be idempotent.", http, web),
  row("system-components", "Web, backend & distributed systems", "Caching, queues & load balancing", "next", "swe", "Basic service architecture, asynchronous work and cache trade-offs.", "Draw a simple image-processing service and explain where a queue and a cache would help.", distributed, lld),
  row("dist-consistency", "Web, backend & distributed systems", "Replication, consistency & failures", "later", "swe", "Replicas, availability, timeouts, retries and duplicate requests.", "Explain how a retry might create duplicate work and how a service can handle repeated requests safely.", distributed),
  row("auth-safety", "Security fundamentals", "Authentication, authorization & sessions", "next", "shared", "Identity, permissions, least privilege, sessions and password storage concepts.", "Explain the difference between logging in and being allowed to edit another user’s record.", http, cn),
  row("crypto-basics", "Security fundamentals", "Hashing, encryption & TLS concepts", "next", "lecturer", "Explain the goals of hashes, encryption, signatures and TLS at a conceptual level.", "Distinguish hashing, symmetric encryption and digital signatures with a use case for each.", cn),
  row("secure-design", "Security fundamentals", "Secure design & privacy basics", "later", "shared", "Safe defaults, access checks, data minimization and handling sensitive information.", "List the minimum data a classroom attendance system needs and explain how to restrict access.", cn, testing),
  row("ml-models", "AI & ML", "Regression, classification & baseline models", "now", "lecturer", "Linear and logistic regression, trees, simple baselines and common loss functions.", "Choose a baseline for a binary classification dataset and explain how you would compare it with logistic regression.", ml),
  row("ml-validation", "AI & ML", "Cross-validation & data leakage", "next", "lecturer", "Held-out tests, preprocessing within folds, leakage and class imbalance.", "Explain why scaling the full dataset before splitting can leak information. Describe a corrected workflow.", ml),
  row("ai-search", "AI & ML", "AI search & heuristics", "next", "lecturer", "Uninformed search, greedy best-first and A*.", "Explain how a heuristic changes search order and what makes an A* heuristic admissible.", algo, ["BUET undergraduate courses", "https://cse.buet.ac.bd/academics/ug_courses"]),
  row("ml-experiment", "AI & ML", "Experimental design & reproducibility", "later", "lecturer", "Baselines, ablations, fixed splits, seeds and limitations.", "Design an ablation to test whether one model component actually improves a result.", ml),
  row("lecturer-teaching", "Teaching & interview practice", "Teaching demonstration", "now", "lecturer", "Give a short explanation with a concrete example, a visual cue and a comprehension check.", "Teach binary search in five minutes. Ask a question that reveals whether the learner understands the sorted-input requirement.", algo),
  row("lecturer-viva", "Teaching & interview practice", "Explain and defend a technical claim", "next", "lecturer", "Define unfamiliar terms, justify assumptions and respond to follow-up questions.", "Explain why hashing can speed up a lookup and when its performance can degrade.", algo),
];

const groupOverrides = {
  "Digital logic": "Digital logic & hardware",
  "Software engineering": "Software engineering & tools",
};
const idOverrides = {
  architecture: "Computer architecture",
  automata: "Theory & compilers",
  compilers: "Theory & compilers",
  "backend-design": "Web, backend & distributed systems",
};

const syllabus = [
  ...baseTopics.map(topic => ({
    ...topic,
    subject: idOverrides[topic.id] || groupOverrides[topic.subject] || topic.subject,
  })),
  ...added,
];

const subjects = [
  ["Programming", "Code fluency, tracing and debugging"],
  ["DSA", "Data structures, algorithms and coding patterns"],
  ["SQL & DBMS", "Queries, schema design and transactions"],
  ["OOP & design", "Object behavior, class design and patterns"],
  ["Operating systems", "Processes, concurrency and memory"],
  ["Networking", "IP, transport protocols and the web request flow"],
  ["Software engineering & tools", "Testing, Git, Linux and software projects"],
  ["Web, backend & distributed systems", "APIs, web development and services"],
  ["Discrete math & probability", "Proofs, counting, graphs and probability"],
  ["Digital logic & hardware", "Representation, circuits and state"],
  ["Computer architecture", "Datapaths, cache and pipelines"],
  ["Theory & compilers", "Automata, grammars and language processing"],
  ["AI & ML", "Learning, evaluation and experimental methods"],
  ["Security fundamentals", "Identity, trust and safe software design"],
  ["Teaching & interview practice", "Short lessons and verbal explanations"],
  ["Aptitude", "Timed reasoning, arithmetic and English"],
];

const curriculum = [
  ["ACM/IEEE-CS/AAAI curriculum knowledge areas", "https://csed.acm.org/knowledge-areas/"],
  a2z, sql, db, oop, os, cn, lld, algo, discrete, hardware, theory, compiler, ml, testing, tools, web, http, distributed,
  ["Striver’s 75 revision sheet", "https://takeuforward.org/prep-hub/strivers-75-sheet"],
  ["AtCoder contests", "https://atcoder.jp/contests/"],
];
return { syllabus, subjects, curriculum };
})();

// Essentials are an interview-prep starting point for the topic's listed track.
const essentialIds = new Set([
  "complexity-tracing", "c-pointers", "control-flow", "debugging", "language-collections",
  "arrays-hashing", "binary-search", "sorting", "strings", "recursion", "linked-lists",
  "stacks-queues", "trees", "graphs", "windows", "heaps", "backtracking-dp", "prefix-sums",
  "sql-basics", "sql-joins", "sql-subqueries", "db-design", "db-transactions", "sql-data-changes",
  "oop-principles", "oop-java", "solid",
  "processes-threads", "synchronization", "paging", "scheduling",
  "network-models", "network-subnet", "name-http",
  "sdlc-testing", "git", "testing-techniques", "project-explanation",
  "web-basics", "api",
  "logic-proof", "recurrences", "probability",
  "digital-logic", "binary-representation", "digital-state",
  "architecture", "cpu-isa",
  "automata", "compilers",
  "ml-generalization", "ml-evaluation", "ml-models", "ml-validation",
  "auth-safety", "crypto-basics",
  "lecturer-teaching", "lecturer-viva",
  "aptitude",
]);

export const phase1PriorityOf = topic => {
  if (essentialIds.has(topic.id)) return "essential";
  return topic.priority === "later" ? "advanced" : "next";
};

export const PRIORITY_LABELS = { essential: "Essential", next: "Study next", advanced: "Advanced" };

const EST_BY_SUBJECT = {
  "Programming": 60,
  "DSA": 90,
  "SQL & DBMS": 75,
  "OOP & design": 75,
  "Operating systems": 75,
  "Networking": 70,
  "Software engineering & tools": 60,
  "Web, backend & distributed systems": 75,
  "Discrete math & probability": 80,
  "Digital logic & hardware": 75,
  "Computer architecture": 80,
  "Theory & compilers": 85,
  "AI & ML": 75,
  "Security fundamentals": 65,
  "Teaching & interview practice": 60,
  "Aptitude": 60,
};

const EXTRA_LINKS = {
  "complexity-tracing": [["Python Tutor · Visual Code Tracer", "https://pythontutor.com/"]],
  "control-flow": [["Python Official Tutorial · Control Flow", "https://docs.python.org/3/tutorial/controlflow.html"]],
  "language-collections": [["Java Collections Trail", "https://dev.java/learn/api/collections-framework/"]],
  "oop-principles": [["Java OOP Concepts · dev.java", "https://dev.java/learn/oop/"]],
  "oop-java": [["Interfaces · dev.java", "https://dev.java/learn/interfaces/"], ["Inheritance · dev.java", "https://dev.java/learn/inheritance/"]],
  "solid": [["Refactoring.Guru · Design Patterns", "https://refactoring.guru/design-patterns"]],
  "auth-safety": [["OWASP Authentication Cheat Sheet", "https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html"]],
  "crypto-basics": [["MDN Web Security & TLS", "https://developer.mozilla.org/en-US/docs/Web/Security"]],
  "secure-design": [["OWASP Top 10 Risks", "https://owasp.org/www-project-top-ten/"]],
  "range-queries": [["CP-Algorithms · Fenwick & Segment Trees", "https://cp-algorithms.com/data_structures/fenwick.html"]],
  "tries": [["CP-Algorithms · String Processing & KMP", "https://cp-algorithms.com/string/prefix-function.html"]],
};

export const PHASE1_TOPICS = syllabus.map(t => {
  const tier = phase1PriorityOf(t);
  const baseMin = EST_BY_SUBJECT[t.subject] || 75;
  const estMinutes = tier === "essential" ? baseMin : tier === "next" ? baseMin + 15 : baseMin + 30;
  const extras = EXTRA_LINKS[t.id] || [];
  const genericTufPrep = new Set([
    "https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet",
    "https://takeuforward.org/prep-hub/cpp",
    "https://takeuforward.org/prep-hub/sql---75-frequently-asked-interview-questions",
    "https://takeuforward.org/prep-hub/sql-data-engineering-foundations",
    "https://takeuforward.org/prep-hub/dbms-databases-and-sql-explained-deeply",
    "https://takeuforward.org/prep-hub/oops",
    "https://takeuforward.org/prep-hub/low-level-design",
    "https://takeuforward.org/prep-hub/operating-system-by-striver",
    "https://takeuforward.org/prep-hub/computer-networks-by-striver",
    "https://takeuforward.org/practice/quantitative",
    "https://takeuforward.org/practice/logical",
    "https://takeuforward.org/practice/verbal",
  ]);
  const seen = new Set();
  const curatedResources = [];
  for (const [label, url] of [...t.resources, ...extras]) {
    if (genericTufPrep.has(url) || seen.has(url)) continue;
    seen.add(url);
    curatedResources.push([label, url]);
  }
  return {
    ...t,
    phase: "phase1",
    tier,
    estMinutes,
    extraResources: curatedResources,
  };
});

export const PHASE1_SUBJECTS = subjects;
export const PHASE1_CURRICULUM = curriculum;
