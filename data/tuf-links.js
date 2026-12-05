// Verified TakeUForward sheet URLs, exact ?open=<moduleId[,subtopicId]> deep-links,
// and exact "What to Read / Solve on TUF" subtopic lists so you never drown in filler rows.

const TUF = "https://takeuforward.org";

export const SHEETS = {
  a2z: `${TUF}/prep-hub/strivers-a2z-dsa-sheet`,
  s180: `${TUF}/prep-hub/strivers-180-master-dsa-patterns`,
  s150: `${TUF}/prep-hub/strivers-150-master-patterns-in-dsa`,
  s75: `${TUF}/prep-hub/strivers-75-sheet`,
  blind75: `${TUF}/prep-hub/blind-75`,
  cpp: `${TUF}/prep-hub/cpp`,
  sql75: `${TUF}/prep-hub/sql---75-frequently-asked-interview-questions`,
  sqlDe: `${TUF}/prep-hub/sql-data-engineering-foundations`,
  dbms: `${TUF}/prep-hub/dbms-databases-and-sql-explained-deeply`,
  os: `${TUF}/prep-hub/operating-system-by-striver`,
  cn: `${TUF}/prep-hub/computer-networks-by-striver`,
  oops: `${TUF}/prep-hub/oops`,
  lld: `${TUF}/prep-hub/low-level-design`,
  quant: `${TUF}/practice/quantitative`,
  logical: `${TUF}/practice/logical`,
  verbal: `${TUF}/practice/verbal`,
};

export function openUrl(sheetUrl, ids) {
  if (!ids || !ids.length) return sheetUrl;
  return `${sheetUrl}?open=${ids.join(",")}`;
}

export const TUF_TOPIC_LINKS = {
  // 1. Programming
  "complexity-tracing": {
    primary: ["TUF C++ · Logic & Complexity", openUrl(SHEETS.a2z, [1995, 2014])],
    alt: [["TUF C++ · Flowcharts & Thinking", openUrl(SHEETS.cpp, [2318])]],
    read: [
      "Time Complexity & Space Complexity analysis (A2Z Step 1)",
      "Loop dry-running & nested loop step counting",
      "Pattern / Logic Building: 2–3 loop trace problems",
    ],
  },
  "control-flow": {
    primary: ["TUF C++ · Control Flow & Functions", openUrl(SHEETS.cpp, [2319, 2320])],
    alt: [["A2Z · Language Basics", openUrl(SHEETS.a2z, [1995, 2014])]],
    read: [
      "Data types, I/O & If-Else / Switch conditions",
      "For, While & Do-While loop mechanics",
      "Functions: pass-by-value vs pass-by-reference & variable scope",
    ],
  },
  "c-pointers": {
    primary: ["TUF C++ · Pointers & Memory", openUrl(SHEETS.cpp, [2323])],
    alt: [],
    read: [
      "Pointers, address-of (&) and dereference (*) operators",
      "Pointer arithmetic with arrays",
      "Passing pointers to functions (swap & modifying caller state)",
    ],
  },
  "language-collections": {
    primary: ["TUF C++ · STL & Dynamic Arrays", openUrl(SHEETS.cpp, [2326, 17190])],
    alt: [["A2Z · Collections & Basic Hashing", openUrl(SHEETS.a2z, [1995, 2023])]],
    read: [
      "Dynamic Arrays (vector) & resizing behavior",
      "Standard Template Library: unordered_map / map & unordered_set / set",
      "stack, queue, priority_queue & sort() comparator usage",
    ],
  },
  "references-memory": {
    primary: ["TUF C++ · Pointers & Structs", openUrl(SHEETS.cpp, [2323, 2324])],
    alt: [["TUF OS · Memory Management", openUrl(SHEETS.os, [1989])]],
    read: [
      "Pointers & Memory Access foundations",
      "Structures (struct) & memory layout",
      "Stack vs Heap allocation & avoiding dangling references",
    ],
  },

  // 2. Data Structures & Algorithms
  "brute-optimal": {
    primary: ["TUF A2Z · Beginner Foundations", openUrl(SHEETS.a2z, [1995, 2014])],
    alt: [["Striver's 180 · Arrays Linear Scan", openUrl(SHEETS.s180, [2217, 2218])]],
    read: [
      "Time Complexity bottlenecks (why O(n^2) TLEs and when O(n) / O(n log n) is needed)",
      "Basic Arrays & Basic Hashing transition (trading O(n) space for O(1) lookup)",
    ],
  },
  "arrays-hashing": {
    primary: ["TUF A2Z · Arrays & Hashing", openUrl(SHEETS.a2z, [1997, 2027, 2028, 1998])],
    alt: [
      ["Striver's 180 · Arrays & Hashing", openUrl(SHEETS.s180, [2217, 2218, 2221])],
      ["Striver's 75 · Arrays & Hashing", openUrl(SHEETS.s75, [2205])],
    ],
    read: [
      "Two Sum & 3 Sum",
      "Majority Element (Boyer–Moore voting)",
      "Longest Consecutive Sequence in an Array",
      "Count Subarrays with Given Sum K (prefix-sum hash map)",
    ],
  },
  "prefix-sums": {
    primary: ["TUF A2Z · Subarrays & Kadane", openUrl(SHEETS.a2z, [1997, 2027, 2028])],
    alt: [["Striver's 75 · Arrays & Hashing", openUrl(SHEETS.s75, [2205])]],
    read: [
      "Kadane's Algorithm (Maximum Subarray Sum, including all-negative edge case)",
      "Longest Subarray with Sum K (Positives + Negatives)",
      "Count Subarrays with Given Sum & Maximum Product Subarray",
    ],
  },
  "matrix": {
    primary: ["TUF A2Z · Arrays & Matrix", openUrl(SHEETS.a2z, [1997, 2027])],
    alt: [["Blind 75 · Matrix", openUrl(SHEETS.blind75, [587])]],
    read: [
      "Set Matrix Zeroes",
      "Rotate Matrix by 90 Degrees",
      "Print Matrix in Spiral Manner",
    ],
  },
  "sorting": {
    primary: ["TUF A2Z · Sorting Algorithms", openUrl(SHEETS.a2z, [1996, 2026])],
    alt: [["Striver's 180 · Divide & Conquer", openUrl(SHEETS.s180, [2217, 2230])]],
    read: [
      "Insertion Sort (know why it's O(n) on nearly sorted data)",
      "Merge Sort (divide & conquer recurrence, stability, O(n) space)",
      "Quick Sort (partition logic, in-place O(log n) stack, O(n^2) worst case)",
    ],
  },
  "binary-search": {
    primary: ["TUF A2Z · Binary Search", openUrl(SHEETS.a2z, [1999, 2035])],
    alt: [
      ["Striver's 180 · Binary Search", openUrl(SHEETS.s180, [2223])],
      ["Striver's 75 · Binary Search", openUrl(SHEETS.s75, [2206])],
    ],
    read: [
      "Lower Bound, Upper Bound & First/Last Occurrence in a Sorted Array",
      "Search in Rotated Sorted Array I & II",
      "Find Minimum / Peak Element in Sorted/Rotated Array",
    ],
  },
  "binary-on-answer": {
    primary: ["TUF A2Z · BS on Answer", openUrl(SHEETS.a2z, [1999, 2037])],
    alt: [["Striver's 75 · BS & Search on Answer", openUrl(SHEETS.s75, [2206])]],
    read: [
      "Koko Eating Bananas (monotone feasibility template)",
      "Aggressive Cows (maximize minimum distance)",
      "Book Allocation / Split Array Largest Sum",
    ],
  },
  "strings": {
    primary: ["TUF A2Z · Strings (Basic & Medium)", openUrl(SHEETS.a2z, [17176])],
    alt: [
      ["Striver's 180 · Strings", openUrl(SHEETS.s180, [2261])],
      ["Blind 75 · Strings", openUrl(SHEETS.blind75, [649])],
    ],
    read: [
      "Valid Anagram & Isomorphic Strings",
      "Reverse Words in a String & Longest Common Prefix",
      "String to Integer (atoi) / Palindrome Substring checks",
    ],
  },
  "recursion": {
    primary: ["TUF A2Z · Recursion", openUrl(SHEETS.a2z, [2000, 2041])],
    alt: [
      ["Striver's 180 · Recursion & Backtracking", openUrl(SHEETS.s180, [2230])],
      ["TUF C++ · Recursion", openUrl(SHEETS.cpp, [2325])],
    ],
    read: [
      "Pow(x, n) fast exponentiation",
      "Generate Parentheses & Power Set / All Subsequences",
      "Subsequence / Combination Sum I & II",
    ],
  },
  "linked-lists": {
    primary: ["TUF A2Z · Linked List", openUrl(SHEETS.a2z, [2001, 2047])],
    alt: [
      ["Striver's 180 · Linked List", openUrl(SHEETS.s180, [2233])],
      ["Striver's 75 · Linked Lists", openUrl(SHEETS.s75, [2208])],
    ],
    read: [
      "Reverse a Singly Linked List & Find Middle (Tortoise–Hare)",
      "Detect a Loop & Find Starting Point of Loop in LL",
      "Merge Two Sorted Lists & Remove Nth Node from Back",
    ],
  },
  "stacks-queues": {
    primary: ["TUF A2Z · Stack & Queues", openUrl(SHEETS.a2z, [2005, 2066])],
    alt: [
      ["Striver's 180 · Stack & Queues", openUrl(SHEETS.s180, [2236])],
      ["Striver's 75 · Stacks, Queues & Caches", openUrl(SHEETS.s75, [2209])],
    ],
    read: [
      "Implement Stack using Queue & Queue using Stacks",
      "Balanced Parentheses",
      "Min Stack & LRU Cache (FAQs)",
    ],
  },
  "monotone": {
    primary: ["TUF A2Z · Monotonic Stack/Queue", openUrl(SHEETS.a2z, [2005, 2066])],
    alt: [["Striver's 180 · Stack & Queues", openUrl(SHEETS.s180, [2236])]],
    read: [
      "Next Greater Element I & II",
      "Largest Rectangle in Histogram / Trapping Rainwater",
      "Sliding Window Maximum (Monotonic Deque)",
    ],
  },
  "windows": {
    primary: ["TUF A2Z · Sliding Window & 2 Pointers", openUrl(SHEETS.a2z, [2004, 2061])],
    alt: [
      ["Striver's 180 · Sliding Window", openUrl(SHEETS.s180, [2227])],
      ["Striver's 75 · Sliding Window", openUrl(SHEETS.s75, [2207])],
    ],
    read: [
      "Constant Window template & Max Consecutive Ones III",
      "Longest Substring Without Repeating Characters",
      "Longest Repeating Character Replacement & Minimum Window Substring",
    ],
  },
  "heaps": {
    primary: ["TUF A2Z · Heaps", openUrl(SHEETS.a2z, [2008, 2080])],
    alt: [
      ["Striver's 180 · Heaps", openUrl(SHEETS.s180, [2242])],
      ["Blind 75 · Heap", openUrl(SHEETS.blind75, [574])],
    ],
    read: [
      "Heap Theory & Build Min/Max-Heapify",
      "K-th Largest Element in an Array / Stream",
      "Merge K Sorted Lists & Find Median from Data Stream",
    ],
  },
  "greedy": {
    primary: ["TUF A2Z · Greedy & Scheduling", openUrl(SHEETS.a2z, [2003, 2058])],
    alt: [
      ["Striver's 180 · Greedy", openUrl(SHEETS.s180, [2239])],
      ["Striver's 75 · Greedy & Intervals", openUrl(SHEETS.s75, [2210])],
    ],
    read: [
      "N Meetings in One Room (earliest finish time)",
      "Minimum Number of Platforms Required for a Railway",
      "Jump Game I & Job Sequencing Problem",
    ],
  },
  "intervals": {
    primary: ["TUF A2Z · Interval Problems", openUrl(SHEETS.a2z, [2003, 2058])],
    alt: [
      ["Blind 75 · Intervals", openUrl(SHEETS.blind75, [576])],
      ["Striver's 75 · Greedy & Intervals", openUrl(SHEETS.s75, [2210])],
    ],
    read: [
      "Insert New Interval",
      "Merge Overlapping Subintervals",
      "Non-overlapping Intervals (minimum removals)",
    ],
  },
  "trees": {
    primary: ["TUF A2Z · Binary Trees & BSTs", openUrl(SHEETS.a2z, [2006, 2070, 2007, 2076])],
    alt: [
      ["Striver's 180 · Trees & BSTs", openUrl(SHEETS.s180, [2244, 2247])],
      ["Striver's 75 · Binary Trees & BST", openUrl(SHEETS.s75, [2211])],
    ],
    read: [
      "Preorder/Inorder/Postorder & Level-Order Traversals",
      "Height, Diameter, Balanced Check & Lowest Common Ancestor (LCA)",
      "BST Search/Insert/Delete, Validate BST & Kth Smallest in BST",
    ],
  },
  "graphs": {
    primary: ["TUF A2Z · Graphs (BFS, DFS & Cycles)", openUrl(SHEETS.a2z, [2009, 2083, 2084, 2085])],
    alt: [
      ["Striver's 180 · Graphs", openUrl(SHEETS.s180, [2249])],
      ["Striver's 75 · Graphs", openUrl(SHEETS.s75, [2213])],
    ],
    read: [
      "Connected Components, Graph Representation, BFS & DFS (Theory and traversals)",
      "Number of Islands, Flood Fill & Rotten Oranges (Traversal Problems)",
      "Detect Cycle in Undirected Graph, Directed Graph & Bipartite Graph (Cycles)",
    ],
  },
  "graph-extensions": {
    primary: ["TUF A2Z · Topo Sort, Shortest Path & MST", openUrl(SHEETS.a2z, [2009, 2086, 2087, 2088])],
    alt: [["Striver's 75 · Shortest Paths & DSU", openUrl(SHEETS.s75, [2213])]],
    read: [
      "Topological Sort / Kahn's BFS & Course Schedule I/II (Hard Problems)",
      "Dijkstra's Algorithm using Priority Queue (Shortest Path Algorithms)",
      "MST Theory: Prim's vs Kruskal's Algorithm (Minimum Spanning Tree)",
    ],
  },
  "disjoint-set": {
    primary: ["TUF A2Z · MST & Disjoint Set", openUrl(SHEETS.a2z, [2009, 2088])],
    alt: [["Striver's 75 · Graphs & DSU", openUrl(SHEETS.s75, [2213])]],
    read: [
      "Disjoint Set (Union by Rank/Size & Path Compression)",
      "Kruskal's Algorithm for MST",
      "Number of Operations to Make Network Connected / Accounts Merge",
    ],
  },
  "backtracking-dp": {
    primary: ["TUF A2Z · Backtracking & 1D/2D DP", openUrl(SHEETS.a2z, [2000, 2041, 2010, 2093])],
    alt: [
      ["Striver's 180 · Dynamic Programming", openUrl(SHEETS.s180, [2254])],
      ["Striver's 75 · Dynamic Programming", openUrl(SHEETS.s75, [2214])],
    ],
    read: [
      "Backtracking: Subsets, Permutations & N-Queens",
      "1D DP: Climbing Stairs & House Robber (Maximum Sum of Non-Adjacent Elements)",
      "Memoization -> Tabulation -> Space Optimization workflow",
    ],
  },
  "dp-states": {
    primary: ["TUF A2Z · DP Patterns (Grids/Subseq)", openUrl(SHEETS.a2z, [2010, 2093])],
    alt: [
      ["Striver's 180 · DP Patterns", openUrl(SHEETS.s180, [2254])],
      ["Blind 75 · Dynamic Programming", openUrl(SHEETS.blind75, [568])],
    ],
    read: [
      "DP on Grids: Grid Unique Paths & Minimum Path Sum",
      "DP on Subsequences: 0/1 Knapsack, Coin Change & Subset Sum Equals Target",
      "DP on Strings / LIS: Longest Common Subsequence, Edit Distance & Longest Increasing Subsequence",
    ],
  },
  "tries": {
    primary: ["TUF A2Z · Tries & String Matching", openUrl(SHEETS.a2z, [2011, 2102, 2012])],
    alt: [
      ["Striver's 180 · Tries", openUrl(SHEETS.s180, [2259])],
      ["Striver's 75 · Tries & String Matching", openUrl(SHEETS.s75, [2212, 2215])],
    ],
    read: [
      "Trie Implementation (insert, search, startsWith)",
      "KMP Algorithm / LPS array or Rabin-Karp (Strings Advanced Algo)",
    ],
  },
  "hard-dsa": {
    primary: ["TUF A2Z · Bit Manipulation & Maths", openUrl(SHEETS.a2z, [2002, 17180, 2013])],
    alt: [["Striver's 180 · Bit Manipulation", openUrl(SHEETS.s180, [2263, 2265])]],
    read: [
      "Bit Manipulation Theory: check/set/clear bit, power of 2, count set bits",
      "Single Number I & II (XOR properties)",
      "Sieve of Eratosthenes (Maths)",
    ],
  },
  "advanced-graph": {
    primary: ["TUF A2Z · SCC, Bridges & Shortest Paths", openUrl(SHEETS.a2z, [2009, 2087, 2090])],
    alt: [["Striver's 180 · Graphs", openUrl(SHEETS.s180, [2249])]],
    read: [
      "Bellman–Ford Algorithm & Floyd–Warshall Algorithm (negative edges & all-pairs)",
      "Kosaraju's Algorithm for Strongly Connected Components (Additional Algorithms)",
      "Bridges in Graph / Articulation Point (Tarjan's intuition)",
    ],
  },
  "range-queries": {
    primary: ["TUF A2Z · Arrays & Prefix Foundations", openUrl(SHEETS.a2z, [1997, 2027, 2028])],
    alt: [],
    read: [
      "Review static prefix-sum limits on point updates, then read the CP-Algorithms Fenwick/Segment Tree link in Details",
    ],
  },

  // 3. SQL & DBMS
  "sql-basics": {
    primary: ["TUF SQL 75 · Filtering & Grouping", openUrl(SHEETS.sql75, [2369, 2370, 2371])],
    alt: [["TUF DBMS · Querying & Aggregation", openUrl(SHEETS.dbms, [2511, 2512])]],
    read: [
      "Querying & Filtering: Non-Referred Customers (IS NULL trap) & Big Countries",
      "Aggregation & Grouping: Unique Subjects per Teacher, Large Classes (GROUP BY + HAVING) & Email Duplicates",
      "Conditional Logic: Special Bonus Calculation / Query Quality Analysis (CASE WHEN)",
    ],
  },
  "sql-joins": {
    primary: ["TUF SQL 75 · Joins & Aggregation", openUrl(SHEETS.sql75, [2372])],
    alt: [["TUF DBMS · SQL Joins", openUrl(SHEETS.dbms, [2514])]],
    read: [
      "Table Join Operation (LEFT JOIN fundamentals)",
      "Low Bonus Employees (LEFT JOIN + NULL filter)",
      "Average Experience by Project & Most Frequent Travellers (JOIN + GROUP BY + COUNT)",
    ],
  },
  "sql-subqueries": {
    primary: ["TUF SQL 75 · Self-Joins & Subqueries", openUrl(SHEETS.sql75, [2373, 2374])],
    alt: [["TUF DBMS · Subqueries", openUrl(SHEETS.dbms, [2515])]],
    read: [
      "Employees Earning More Than Their Manager (classic self-join)",
      "Missing Records / Customers Who Never Order (LEFT JOIN IS NULL vs NOT EXISTS)",
      "Correlated vs Uncorrelated Subqueries & NOT IN NULL pitfall",
    ],
  },
  "sql-set": {
    primary: ["TUF SQL 75 · Set Operations", openUrl(SHEETS.sql75, [2375])],
    alt: [["TUF DBMS · Set Operations", openUrl(SHEETS.dbms, [2513])]],
    read: [
      "UNION vs UNION ALL, INTERSECT & EXCEPT / MINUS",
      "2–3 combined-result problems in Set Operations (Module 7)",
    ],
  },
  "sql-window": {
    primary: ["TUF SQL 75 · Window Functions & CTEs", openUrl(SHEETS.sql75, [2377, 2378, 2380])],
    alt: [["TUF SQL DE · Window & CTEs", openUrl(SHEETS.sqlDe, [450, 452])]],
    read: [
      "Ranking & Top-N: Department Top 3 Salaries (ROW_NUMBER vs RANK vs DENSE_RANK)",
      "Window Functions: Running totals & LAG / LEAD comparisons",
      "CTEs & Hierarchies: WITH clause readability & basic recursive CTE intuition",
    ],
  },
  "db-design": {
    primary: ["TUF DBMS · ER Modeling & Normalization", openUrl(SHEETS.dbms, [2508, 17230])],
    alt: [["TUF DBMS · Core Foundations", openUrl(SHEETS.dbms, [2506, 17229])]],
    read: [
      "Keys: Super, Candidate, Primary, Foreign & Composite Keys",
      "ER Diagrams: Cardinality (1:1, 1:N, M:N junction tables) & Weak Entities",
      "Functional Dependencies & Normalization: 1NF, 2NF, 3NF & BCNF",
    ],
  },
  "sql-data-changes": {
    primary: ["TUF DBMS · DDL, DML & Schema Evolution", openUrl(SHEETS.dbms, [2516, 17233])],
    alt: [["TUF SQL DE · Schema Evolution", openUrl(SHEETS.sqlDe, [446])]],
    read: [
      "CREATE TABLE, ALTER TABLE & Constraints (PRIMARY KEY, FOREIGN KEY, UNIQUE, CHECK)",
      "INSERT, UPDATE, DELETE vs TRUNCATE vs DROP",
      "Views & Parameterized Safe SQL (preventing SQL injection)",
    ],
  },
  "db-transactions": {
    primary: ["TUF DBMS · Transactions, ACID & Recovery", openUrl(SHEETS.dbms, [2521, 17235])],
    alt: [["TUF DBMS · Keys & Storage", openUrl(SHEETS.dbms, [2518])]],
    read: [
      "Transaction States & ACID Properties (Atomicity, Consistency, Isolation, Durability)",
      "COMMIT, ROLLBACK & SAVEPOINT",
      "Write-Ahead Logging (WAL) & Crash Recovery basics",
    ],
  },
  "relational-concurrency": {
    primary: ["TUF DBMS · Concurrency & Isolation", openUrl(SHEETS.dbms, [17234, 2521])],
    alt: [],
    read: [
      "Read Phenomena: Dirty Read, Non-Repeatable Read & Phantom Read",
      "SQL Isolation Levels (Read Uncommitted -> Read Committed -> Repeatable Read -> Serializable)",
      "Shared vs Exclusive Locks, Two-Phase Locking (2PL) & MVCC overview",
    ],
  },
  "db-formal": {
    primary: ["TUF DBMS · Relational Algebra & Schedules", openUrl(SHEETS.dbms, [17231, 17234])],
    alt: [],
    read: [
      "Relational Algebra: Selection (σ), Projection (π), Rename, Joins & Division",
      "Conflict Serializability (Precedence Graph) & Recoverable / Cascadeless Schedules",
    ],
  },
  "indexes-plans": {
    primary: ["TUF DBMS · Indexes & Query Execution", openUrl(SHEETS.dbms, [2518, 17232, 2520])],
    alt: [["TUF SQL DE · Query Performance", openUrl(SHEETS.sqlDe, [753, 755])]],
    read: [
      "B+ Tree vs Hash Indexes & Clustered vs Non-Clustered Indexes",
      "Composite Index column order (leftmost prefix rule) & Covering Indexes",
      "Query Execution Order & EXPLAIN: Index Scan vs Sequential Full Table Scan",
    ],
  },
  "db-production": {
    primary: ["TUF SQL DE · Scaling & Situational Qs", openUrl(SHEETS.sqlDe, [756, 764, 765])],
    alt: [["TUF SQL 75 · Dates & Sequences", openUrl(SHEETS.sql75, [2376, 2379])]],
    read: [
      "Partitioning, Read Replicas (replication lag) & Sharding trade-offs",
      "3–4 Situational Easy/Medium interview questions",
    ],
  },

  // 4. OOP & Low-Level Design
  "oop-principles": {
    primary: ["TUF OOPS · Core Principles", openUrl(SHEETS.oops, [34, 132])],
    alt: [],
    read: [
      "Classes, Objects & Constructors (skip basic Java syntax if already comfortable)",
      "Encapsulation & Access Modifiers",
      "Inheritance, Polymorphism (compile-time vs runtime) & Abstraction",
    ],
  },
  "oop-java": {
    primary: ["TUF OOPS · Interfaces & Advanced OOP", openUrl(SHEETS.oops, [2, 3])],
    alt: [],
    read: [
      "Interfaces vs Abstract Classes (when to choose each)",
      "Method Overloading vs Method Overriding & Dynamic Method Dispatch",
      "Static Keyword & Final / Immutability rules",
    ],
  },
  "oop-object-design": {
    primary: ["TUF OOPS · Relationships & Lifecycle", openUrl(SHEETS.oops, [188, 164])],
    alt: [["TUF LLD · UML Diagrams", openUrl(SHEETS.lld, [222])]],
    read: [
      "Association, Aggregation vs Composition (ownership & lifecycle difference)",
      "UML Class Diagram arrows (is-a, implements, has-a) in LLD UML module",
    ],
  },
  "solid": {
    primary: ["TUF LLD · SOLID & Design Patterns", openUrl(SHEETS.lld, [197, 35, 17])],
    alt: [["TUF LLD · Structural Patterns & DI", openUrl(SHEETS.lld, [209, 97])]],
    read: [
      "All 5 SOLID Principles (SRP, OCP, LSP, ISP, DIP)",
      "Creational: Singleton (thread-safe) & Factory / Builder",
      "Behavioural & Structural: Strategy, Observer & Decorator / Adapter",
    ],
  },
  "ll-design": {
    primary: ["TUF LLD · Interview Problems", openUrl(SHEETS.lld, [18, 125])],
    alt: [["TUF LLD · Parts 2 & 3", openUrl(SHEETS.lld, [126, 127])]],
    read: [
      "Best Practices in LLD (requirement scoping -> entities -> interfaces)",
      "Pick ONLY 2–3 classic case studies in Part 1 (e.g., Parking Lot, Elevator / Notification / Tic-Tac-Toe)",
    ],
  },

  // 5. Operating Systems
  "processes-threads": {
    primary: ["TUF OS · Processes & Multithreading", openUrl(SHEETS.os, [951, 954])],
    alt: [["TUF OS · Module-1 Intro (Optional)", openUrl(SHEETS.os, [950])]],
    read: [
      "Program vs. Process vs. Thread (shared heap/code vs private stack/registers)",
      "Process States, Process Control Block (PCB) & Context Switching in OS",
      "User-level vs Kernel-level Threads & Multithreading models",
    ],
  },
  "scheduling": {
    primary: ["TUF OS · CPU Scheduling", openUrl(SHEETS.os, [952])],
    alt: [["TUF OS · Kernel & Multicore", openUrl(SHEETS.os, [953])]],
    read: [
      "CPU Scheduling Basics (Arrival, Burst, Completion, Turnaround & Waiting Time formulas)",
      "FCFS, SJF / SRTF, Priority (aging) & Round Robin (quantum trade-off)",
      "1 hand-traced Gantt chart comparing FCFS vs SRTF vs Round Robin",
    ],
  },
  "synchronization": {
    primary: ["TUF OS · Synchronization & Deadlocks", openUrl(SHEETS.os, [955, 1910])],
    alt: [],
    read: [
      "Race Conditions & Critical Section Problem (Mutual Exclusion, Progress, Bounded Waiting)",
      "Mutex vs Semaphore & Producer–Consumer / Readers–Writers intuition",
      "Deadlock: 4 Coffman Conditions, Prevention/Avoidance (Banker's intuition) & Deadlock vs Starvation",
    ],
  },
  "ipc-syscalls": {
    primary: ["TUF OS · System Calls & IPC", openUrl(SHEETS.os, [1911])],
    alt: [["TUF OS · Kernel Modes", openUrl(SHEETS.os, [953])]],
    read: [
      "User Mode vs Kernel Mode & how a System Call traps to the OS",
      "fork() & exec() basics",
      "IPC comparison: Pipes vs Message Queues vs Shared Memory",
    ],
  },
  "paging": {
    primary: ["TUF OS · Memory & Virtual Memory", openUrl(SHEETS.os, [1989, 1990])],
    alt: [],
    read: [
      "Contiguous Allocation & Internal vs External Fragmentation",
      "Paging: Virtual Page Number + Offset address calculation & Page Tables",
      "Virtual Memory & Demand Paging basics",
    ],
  },
  "memory-translation": {
    primary: ["TUF OS · Paging, TLB & Translation", openUrl(SHEETS.os, [1990])],
    alt: [],
    read: [
      "Translation Lookaside Buffer (TLB): Effective Memory Access Time (EMAT)",
      "TLB Miss vs Page Fault lifecycle",
      "Multi-level (Hierarchical) Page Tables",
    ],
  },
  "os-next": {
    primary: ["TUF OS · Page Replacement & Disk I/O", openUrl(SHEETS.os, [1991, 1993])],
    alt: [],
    read: [
      "Page Replacement: FIFO (Belady's Anomaly), Optimal & LRU",
      "Thrashing & Working-Set intuition",
      "Disk Scheduling: FCFS, SSTF, SCAN & C-SCAN",
    ],
  },
  "filesystems": {
    primary: ["TUF OS · File Systems & Storage", openUrl(SHEETS.os, [1992])],
    alt: [["TUF OS · Storage & I/O", openUrl(SHEETS.os, [1993])]],
    read: [
      "File Descriptor vs Inode (file metadata) & Directory structure",
      "File Allocation Methods: Contiguous, Linked & Indexed (inode pointers)",
    ],
  },
  "systems-advanced": {
    primary: ["TUF OS · Virtualization & Containers", openUrl(SHEETS.os, [1994])],
    alt: [["TUF CN · Wireless & Performance", openUrl(SHEETS.cn, [947, 948])]],
    read: [
      "Virtual Machines (Hypervisors) vs Containers (shared host kernel, namespaces/cgroups)",
      "Interview Revision summary in Module 14",
    ],
  },

  // 6. Computer Networks & Security
  "network-models": {
    primary: ["TUF CN · Network Models & Transport", openUrl(SHEETS.cn, [935, 941])],
    alt: [["TUF CN · Module-1 Foundations (Optional)", openUrl(SHEETS.cn, [934])]],
    read: [
      "Module-2: OSI Model (7 layers + PDUs), TCP/IP Model, OSI vs TCP/IP & Encapsulation/Decapsulation",
      "Module-7: Port numbers/multiplexing, UDP, TCP 3-way handshake & TCP vs UDP",
    ],
  },
  "network-subnet": {
    primary: ["TUF CN · IPv4/CIDR & Application Layer", openUrl(SHEETS.cn, [939, 943])],
    alt: [],
    read: [
      "Module-5: IPv4 Addressing, Subnet Masks, Classless CIDR (/prefix host calculations) & IPv4 vs IPv6",
      "Module-8: DNS resolution hierarchy & HTTP/HTTPS methods, status codes & cookies/statelessness",
    ],
  },
  "name-http": {
    primary: ["TUF CN · DNS, HTTP & TLS Flow", openUrl(SHEETS.cn, [943, 946])],
    alt: [],
    read: [
      "Module-8: DNS lookup steps & HTTP/1.1 vs HTTP/2 vs HTTP/3 overview",
      "Module-12: HTTPS / TLS Handshake overview (end-to-end URL opening flow)",
    ],
  },
  "network-routing": {
    primary: ["TUF CN · Routing & NAT", openUrl(SHEETS.cn, [940, 942])],
    alt: [],
    read: [
      "Module-6: Forwarding vs Routing, Longest-Prefix Match & Distance Vector (RIP) vs Link State (OSPF)",
      "Module-9: Private vs Public IPs, NAT / NAPT port translation & DHCP (DORA)",
    ],
  },
  "tcp-flow": {
    primary: ["TUF CN · TCP Flow/Congestion & Perf", openUrl(SHEETS.cn, [941, 948])],
    alt: [],
    read: [
      "Module-7: Sequence/ACK numbers, Retransmission, Flow Control (Sliding Window / rwnd) vs Congestion Control (Slow Start / AIMD)",
      "Module-14: Latency vs Bandwidth, Throughput, RTT & Packet Loss",
    ],
  },
  "lan-ethernet": {
    primary: ["TUF CN · Data Link, VLANs & Switching", openUrl(SHEETS.cn, [936, 937, 944])],
    alt: [],
    read: [
      "Module-3: MAC Address & Ethernet Frame, Error Detection (Parity/CRC), CSMA/CD & ARP",
      "Module-4 & 10: Hub vs Switch vs Router, Switch MAC learning table & VLAN basics",
    ],
  },
  "auth-safety": {
    primary: ["TUF CN · Network Security", openUrl(SHEETS.cn, [945])],
    alt: [],
    read: [
      "Authentication vs Authorization, Firewalls & Common Network Attacks (DoS/DDoS, MITM, Spoofing)",
      "Pair with the OWASP Authentication Cheat Sheet in Details for password hashing & session/JWT safety",
    ],
  },
  "crypto-basics": {
    primary: ["TUF CN · Cryptography & Secure Protocols", openUrl(SHEETS.cn, [946])],
    alt: [],
    read: [
      "Symmetric vs Asymmetric Encryption",
      "Cryptographic Hashing, MACs & Digital Signatures",
      "TLS/HTTPS Certificates (CA trust chain) & Key Exchange",
    ],
  },
  "secure-design": {
    primary: ["TUF CN · Network & OS Security", openUrl(SHEETS.cn, [945])],
    alt: [["TUF OS · OS Security", openUrl(SHEETS.os, [1994])]],
    read: [
      "Defense in Depth, Access Control & OS Protection rings",
      "Pair with OWASP Top 10 in Details for application-level safe design",
    ],
  },

  // 7. Software Engineering, System Design & Aptitude
  "project-explanation": {
    primary: ["TUF LLD · Intro & Best Practices", openUrl(SHEETS.lld, [131, 18])],
    alt: [],
    read: [
      "Introduction to LLD & Clean Architecture / Modularity best practices",
    ],
  },
  "system-components": {
    primary: ["TUF LLD · Concurrency & Case Studies", openUrl(SHEETS.lld, [149, 125])],
    alt: [],
    read: [
      "Thread-safety in services & Rate Limiter / Cache LLD case study (+ IBM Distributed Systems link in Details)",
    ],
  },
  "backend-design": {
    primary: ["TUF LLD · System Case Studies", openUrl(SHEETS.lld, [125, 126])],
    alt: [["TUF CN · Application Layer", openUrl(SHEETS.cn, [943])]],
    read: [
      "URL Shortener / Splitwise / Parking Lot data modeling & API boundaries",
    ],
  },
  "aptitude": {
    primary: ["TUF Practice · Quantitative Aptitude", SHEETS.quant],
    alt: [
      ["TUF Practice · Logical Reasoning", SHEETS.logical],
      ["TUF Practice · Verbal Ability", SHEETS.verbal],
    ],
    read: [
      "Quantitative: Percentages, Profit & Loss, Ratios, Time & Work, Speed/Distance, Permutations & Probability",
      "Logical: Blood Relations, Seating Arrangements, Syllogisms & Number/Letter Series",
      "Verbal: Reading Comprehension, Spotting Errors & Sentence Completion (do 10–15 timed Qs/set, not all 47 sets at once)",
    ],
  },
};
