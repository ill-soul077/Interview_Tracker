// Verified 2-question active-recall quiz bank for all 135 Phase 1 & Phase 2 topics (270 questions).
// Tuple format: [question, correctChoice, wrongChoice1, wrongChoice2, explanation]

export const QUIZ_BANK = {
  "complexity-tracing": [
    [
      "A loop doubles i from 1 until i >= n. What is its time complexity?",
      "O(log n)",
      "O(n)",
      "O(n log n)",
      "After k steps i = 2^k, so reaching n takes ceil(log2 n) iterations."
    ],
    [
      "What is the auxiliary space of an iterative scan maintaining only an index and running sum?",
      "O(1)",
      "O(n)",
      "O(log n)",
      "Auxiliary space excludes the input array and counts only the constant extra variables."
    ]
  ],
  "c-pointers": [
    [
      "How can a C function modify an int variable declared in its caller?",
      "Accept an int* pointer and dereference it",
      "Reassign an int parameter passed by value",
      "Return void after changing a local copy",
      "C passes arguments by value; passing the variable's address lets the callee write to caller memory."
    ],
    [
      "Given int a[] = {10, 20, 30}; what does *(a + 2) evaluate to?",
      "30",
      "12",
      "20",
      "Pointer arithmetic scales by sizeof(int), advancing two elements from a[0] to a[2]."
    ]
  ],
  "control-flow": [
    [
      "When is a standard while-loop condition evaluated?",
      "Before every iteration, including the first",
      "Only after the first iteration completes",
      "Only once when entering the function",
      "If the condition is initially false, a while-loop body executes zero times."
    ],
    [
      "What happens to local non-static variables when a function returns?",
      "Their stack frame is popped and their lifetime ends",
      "They persist automatically across future calls",
      "They move to global memory",
      "Automatic stack variables only live for the duration of that specific invocation."
    ]
  ],
  "debugging": [
    [
      "An array has length n (0-indexed) and a loop runs for i = 0; i <= n; i++. What bug occurs?",
      "Out-of-bounds access at index n",
      "Skipping index 0",
      "Infinite loop for positive n",
      "Valid indices are 0 through n - 1; accessing a[n] reads past the end of the array."
    ],
    [
      "Why construct a minimal failing test case first when debugging?",
      "It strips away unrelated code so the root cause is isolated",
      "It guarantees no other bugs exist in production",
      "It optimizes runtime performance",
      "A minimal reproducer shrinks the search space and becomes a permanent regression test afterward."
    ]
  ],
  "language-collections": [
    [
      "Which collection checks membership in O(1) average time while storing unique keys?",
      "Hash set (unordered_set / set)",
      "Dynamic array (vector / list)",
      "FIFO queue",
      "Hash tables map keys to buckets in expected constant time without duplicates."
    ],
    [
      "To preserve insertion order while deduplicating items in one pass, what combination works best?",
      "Result array/list plus a hash set of seen items",
      "Min-heap alone",
      "Unordered hash set alone in C++",
      "A hash set gives O(1) seen checks while appending unseen items to a list preserves exact arrival order."
    ]
  ],
  "references-memory": [
    [
      "When does a pointer or reference become dangling?",
      "When the referenced object's lifetime ends while the pointer is still held",
      "When two pointers alias the same valid heap object",
      "When a const reference binds to a caller variable",
      "Returning the address of a local stack variable or freeing heap memory leaves existing pointers dangling."
    ],
    [
      "How does stack allocation differ from heap allocation?",
      "Stack frames follow LIFO scope automatically; heap objects outlive functions until freed/GC'd",
      "Heap access is always faster and free of fragmentation",
      "Stack memory is shared across separate OS processes",
      "Stack allocation adjusts the stack pointer deterministically on entry/exit, whereas heap lifetime is dynamic."
    ]
  ],
  "exceptions-io": [
    [
      "Why use RAII (C++), try-with-resources (Java), or 'with' context managers (Python) for files?",
      "They guarantee the resource closes even if an exception is thrown mid-block",
      "They make disk hardware spin faster",
      "They suppress all syntax errors automatically",
      "Deterministic cleanup on scope exit prevents descriptor leaks along error paths."
    ],
    [
      "What should happen when parsing malformed user input from a file?",
      "Fail predictably with context and release open handles cleanly",
      "Silently return uninitialized memory",
      "Keep retrying the corrupt line infinitely",
      "Safe error handling surfaces actionable diagnostics while preserving resource invariants."
    ]
  ],
  "brute-optimal": [
    [
      "Why state a brute-force baseline briefly before coding the optimal approach in interviews?",
      "It confirms problem understanding, edge cases, and the exact bottleneck to beat",
      "Interviewers prefer O(n^2) final code",
      "It avoids analyzing space complexity",
      "Naming the baseline makes correctness clear and guides which redundant work to eliminate."
    ],
    [
      "Replacing nested pair-sum loops with a hash map typically trades:",
      "O(n) extra space for O(n) average time instead of O(n^2) time",
      "O(1) space for O(2^n) time",
      "Exactness for approximation",
      "Storing seen complements eliminates the inner scan at the cost of linear memory."
    ]
  ],
  "arrays-hashing": [
    [
      "To count subarrays summing to k when negative numbers exist, what should the hash map store?",
      "Frequency of each prefix sum seen so far",
      "Only the index of positive elements",
      "Sliding window start pointers",
      "Negative numbers break sliding-window monotonicity, whereas prefixSum - k counts all valid start positions."
    ],
    [
      "Why initialize prefixFreq[0] = 1 before scanning for subarrays with sum k?",
      "So subarrays starting at index 0 with prefixSum == k are counted",
      "To avoid division by zero",
      "Because arrays are 1-indexed",
      "When current prefix sum equals k, prefixSum - k is 0, representing the empty prefix before index 0."
    ]
  ],
  "prefix-sums": [
    [
      "After O(n) preprocessing of prefix sums P, answering any static range sum [L, R] takes:",
      "O(1) time via P[R + 1] - P[L]",
      "O(log n) time",
      "O(R - L) time",
      "Subtracting cumulative sums up to L from R+1 cancels everything before L in constant time."
    ],
    [
      "On an array of all negative numbers like [-8, -3, -5], what should standard non-empty Kadane return?",
      "-3 (the largest single element)",
      "0",
      "-16",
      "Initializing current/best sum to arr[0] (or -infinity) ensures at least one element is chosen."
    ]
  ],
  "matrix": [
    [
      "When running BFS or DFS on an R x C grid, how do you prevent infinite revisits?",
      "Check bounds first and mark cells visited immediately when enqueuing/entering",
      "Only move right and down",
      "Sort each row beforehand",
      "Marking visited on enqueue (not just on pop) prevents duplicate queue entries and cycles."
    ],
    [
      "What is the time complexity of visiting every cell once in an R x C grid with 4-directional checks?",
      "O(R * C)",
      "O((R * C)^2)",
      "O(R + C)",
      "Each of the R*C cells inspects at most 4 neighbors."
    ]
  ],
  "sorting": [
    [
      "What does it mean for a sorting algorithm like Merge Sort to be stable?",
      "Equal-key elements preserve their original relative order",
      "Its worst-case runtime is always O(n)",
      "It never uses extra memory",
      "Stability matters when sorting multi-field records (e.g., sort by name then stably by department)."
    ],
    [
      "Compare Merge Sort and in-place Quicksort:",
      "Merge Sort guarantees O(n log n) time with O(n) extra space; Quicksort uses O(log n) average stack space but has O(n^2) worst-case time",
      "Quicksort is always stable and O(n log n) worst-case",
      "Merge Sort requires O(1) extra array space by default",
      "Merge Sort's split is always balanced, whereas Quicksort depends on pivot balance."
    ]
  ],
  "binary-search": [
    [
      "When finding the FIRST occurrence of target in a sorted array and a[mid] == target, what do you do?",
      "Record mid as a candidate and continue searching the left half (high = mid - 1)",
      "Return mid immediately",
      "Search the right half (low = mid + 1)",
      "Earlier duplicates could still sit to the left of mid."
    ],
    [
      "Why write mid = low + (high - low) / 2 instead of (low + high) / 2 in fixed-width integers?",
      "To prevent signed integer overflow when low + high exceeds INT_MAX",
      "To make division faster",
      "To round toward +infinity",
      "high - low cannot overflow when 0 <= low <= high."
    ]
  ],
  "binary-on-answer": [
    [
      "When is 'binary search on the answer' applicable?",
      "When feasibility check(x) flips monotonically (e.g., False...False, True...True)",
      "Only when the input array itself is already sorted",
      "Whenever greedy fails",
      "Monotonicity of the predicate over the candidate range guarantees a clean threshold boundary."
    ],
    [
      "If each feasibility check takes O(n) over an answer range of size M, total runtime is:",
      "O(n log M)",
      "O(n * M)",
      "O(log(n + M))",
      "Binary search runs O(log M) predicate evaluations, each scanning n items."
    ]
  ],
  "strings": [
    [
      "How can you test whether two ASCII/Unicode strings of length n are anagrams in O(n) time?",
      "Compare character frequency counts and verify every count matches",
      "Check only that their lengths and character sums match",
      "Compare first and last characters",
      "Equal character sums can collide (e.g., 'ac' vs 'bb'), whereas exact frequency counts characterize anagrams."
    ],
    [
      "Why can repeated string concatenation s = s + ch inside a loop take O(n^2) time in languages with immutable strings?",
      "Each concatenation allocates and copies the entire prefix built so far",
      "Characters are sorted on each append",
      "Immutable strings use linked lists",
      "Using a mutable buffer/list + join avoids copying 1 + 2 + ... + n characters."
    ]
  ],
  "recursion": [
    [
      "What is the recurrence and total move count for n-disk Tower of Hanoi?",
      "T(n) = 2T(n - 1) + 1, giving 2^n - 1 moves",
      "T(n) = T(n - 1) + n, giving n(n+1)/2 moves",
      "T(n) = 2T(n/2) + n, giving O(n log n) moves",
      "Moving n-1 disks twice plus the largest disk once yields 2^n - 1."
    ],
    [
      "What causes stack overflow in recursion?",
      "Missing/unreachable base case or recursion depth exceeding call-stack memory",
      "Using a hash map parameter",
      "Returning base values too early",
      "Each active recursive call consumes a stack frame until hitting a base case."
    ]
  ],
  "linked-lists": [
    [
      "In Floyd's tortoise-and-hare cycle detection, why must the fast pointer catch the slow pointer inside a cycle?",
      "Inside the cycle, the distance from fast to slow decreases by 1 step every iteration",
      "Fast jumps randomly",
      "Linked lists have bounded value ranges",
      "Moving 2 steps vs 1 step closes the modular gap by 1 each turn without skipping over slow."
    ],
    [
      "When reversing a singly linked list iteratively in O(1) space, why save next = curr.next before changing curr.next?",
      "Overwriting curr.next first loses the pointer to the rest of the unvisited list",
      "To allocate a copy of the node",
      "To keep the original list unchanged",
      "Three pointers (prev, curr, next) rewire links safely in one pass."
    ]
  ],
  "stacks-queues": [
    [
      "Why does a LIFO stack naturally validate nested brackets like '([{}])'?",
      "The most recently opened unmatched bracket must always be closed first",
      "Brackets close in FIFO arrival order",
      "Stacks sort characters alphabetically",
      "Inner scopes close before outer scopes, matching Last-In First-Out order."
    ],
    [
      "Implementing a FIFO queue with two stacks achieves O(1) amortized dequeue because:",
      "Each element is pushed to in-stack once, moved to out-stack once, and popped once",
      "Both stacks are reversed on every enqueue",
      "Elements skip the stack when empty",
      "Amortized accounting charges at most a constant number of stack operations to each element."
    ]
  ],
  "monotone": [
    [
      "Why does finding Next Greater Elements with a monotonic decreasing stack run in O(n) total time?",
      "Every index is pushed onto the stack at most once and popped at most once",
      "The inner while loop never runs more than once",
      "The array must be sorted first",
      "Total pops across all n iterations cannot exceed total pushes (n)."
    ],
    [
      "Which structure maintains the maximum of every sliding window of size k in O(n) time?",
      "Monotonic decreasing deque storing candidate indices",
      "Standard FIFO queue without eviction",
      "Balanced BST in O(1) worst-case",
      "Dropping out-of-window indices from the front and smaller values from the back keeps the current max at front."
    ]
  ],
  "windows": [
    [
      "When does a variable-size two-pointer sliding window work cleanly for subarray sum constraints?",
      "When adding/removing elements changes window validity monotonically (e.g., non-negative numbers for sum <= K)",
      "On arbitrary arrays with positive and negative values without modification",
      "Only when window length is fixed",
      "Non-negativity guarantees shrinking the left boundary never increases the window sum."
    ],
    [
      "To transition a fixed-size window of length k from [i, i+k-1] to [i+1, i+k] in O(1):",
      "Subtract a[i] and add a[i + k]",
      "Re-sum all k elements",
      "Sort the new window",
      "Updating only the outgoing and incoming boundary elements avoids an O(k) rescan."
    ]
  ],
  "heaps": [
    [
      "To find the k largest elements of an n-element stream using O(k) memory, which heap do you maintain?",
      "A min-heap of size k holding the k largest seen so far",
      "A max-heap of size k",
      "A min-heap of size n",
      "The smallest among the top k sits at the min-heap root, letting you test/evict it in O(log k)."
    ],
    [
      "Building a binary heap bottom-up (heapify / Floyd's method) on n elements takes:",
      "O(n) time",
      "O(n log n) lower bound",
      "O(log n) time",
      "Most nodes sit near the leaves and sift down only a few levels, summing to linear work."
    ]
  ],
  "greedy": [
    [
      "To select the maximum number of non-overlapping intervals, you greedily sort by:",
      "Earliest finish (end) time",
      "Shortest duration",
      "Earliest start time",
      "Finishing as early as possible leaves the maximum remaining timeline for subsequent intervals."
    ],
    [
      "How do you typically prove a greedy algorithm is optimal?",
      "Exchange argument or greedy-stays-ahead induction",
      "Testing three small examples",
      "Checking that runtime is O(n log n)",
      "Showing any optimal solution can swap in the greedy choice without worsening proves optimality."
    ]
  ],
  "intervals": [
    [
      "After sorting intervals by start time, when do [s1, e1] and [s2, e2] (with s1 <= s2) overlap (closed intervals)?",
      "When s2 <= e1, merging into [s1, max(e1, e2)]",
      "Whenever e1 < e2",
      "Only when s1 == s2",
      "Using max(e1, e2) handles the case where the first interval completely contains the second."
    ],
    [
      "For half-open intervals [1, 4) and [4, 7), should they merge as overlapping?",
      "Only if touching endpoints are treated as continuous; strictly they share no interior point",
      "They always overlap at point 4",
      "Half-open intervals cannot be sorted",
      "Clarifying inclusive [a,b] vs half-open [a,b) endpoint rules avoids classic off-by-one bugs."
    ]
  ],
  "trees": [
    [
      "Which traversal of a Binary Search Tree (BST) visits keys in non-decreasing sorted order?",
      "Inorder (Left, Root, Right)",
      "Preorder (Root, Left, Right)",
      "Level-order (BFS)",
      "All smaller keys are in the left subtree and all larger keys are in the right subtree."
    ],
    [
      "When does search/insertion in an unbalanced BST degrade from O(log n) to O(n)?",
      "When keys are inserted in sorted or nearly sorted order, forming a skewed chain",
      "When all keys are powers of two",
      "When the tree is complete",
      "Without balancing (AVL/Red-Black), height h can reach n - 1."
    ]
  ],
  "graphs": [
    [
      "On an unweighted graph with V vertices and E edges (adjacency list), BFS from a source finds:",
      "Shortest-path edge counts to all reachable vertices in O(V + E) time",
      "Minimum spanning tree for weighted edges",
      "Topological order of any cyclic graph",
      "BFS explores vertices layer by layer in increasing distance from the source."
    ],
    [
      "How does cycle detection in a directed graph differ from an undirected graph using DFS?",
      "Directed DFS checks for back-edges to nodes currently on the active recursion stack (visiting state)",
      "Revisiting any already-finished node always means a directed cycle",
      "Undirected graphs cannot have cycles",
      "A cross/forward edge to an already-completed vertex in a DAG is not a cycle."
    ]
  ],
  "graph-extensions": [
    [
      "What graph condition is required for a valid topological ordering to exist?",
      "The directed graph must be acyclic (a DAG)",
      "The graph must be connected and undirected",
      "All edge weights must be positive",
      "Any directed cycle creates circular dependencies with no valid linear order."
    ],
    [
      "How does a Shortest-Path Tree (Dijkstra) differ from a Minimum Spanning Tree (Prim/Kruskal)?",
      "Dijkstra minimizes each node's distance from the source; MST minimizes total weight of all chosen edges",
      "They always pick the exact same edges on positive graphs",
      "MST works only on directed graphs",
      "A star vs path triangle with weights 5, 5, 6 shows MST total 10 != shortest paths from root."
    ]
  ],
  "disjoint-set": [
    [
      "With both union by rank/size and path compression, Disjoint Set Union (DSU) operations run in:",
      "Nearly constant amortized time O(alpha(V))",
      "O(V) amortized time",
      "O(log^2 V) worst-case per find",
      "Inverse Ackermann alpha(V) <= 4 for all practical input sizes."
    ],
    [
      "How does Kruskal's MST algorithm use DSU?",
      "Sort edges by weight and add an edge iff its endpoints lie in different DSU components",
      "Pop minimum-distance vertices from a priority queue",
      "Relax all V-1 edges repeatedly",
      "DSU detects in near O(1) whether adding an edge would close a cycle."
    ]
  ],
  "backtracking-dp": [
    [
      "When does a recursive backtracking problem benefit from Dynamic Programming (memoization/tabulation)?",
      "When distinct recursion paths repeatedly solve identical overlapping subproblems",
      "Whenever we must print every single permutation explicitly",
      "Only when greedy also works",
      "Caching overlapping states collapses exponential recomputation to polynomial states * transitions."
    ],
    [
      "How many subsets exist for an array of n distinct elements?",
      "2^n",
      "n!",
      "n(n + 1) / 2",
      "Each element independently has 2 choices: include or exclude."
    ]
  ],
  "dp-states": [
    [
      "In 1D space-optimized 0/1 Knapsack, why iterate capacity w backwards from W down to weight[i]?",
      "So each item is used at most once per transition rather than reusing updated current-row values",
      "To avoid negative array indices",
      "Because weights are sorted descending",
      "Forward iteration reuses item i multiple times (solving Unbounded Knapsack instead)."
    ],
    [
      "What defines a complete DP formulation before writing code?",
      "State parameters, base cases, recurrence transition, and evaluation/topological order",
      "Choosing between for-loops and while-loops",
      "Sorting the input array",
      "Missing state dimensions or wrong transition order causes invalid dependencies."
    ]
  ],
  "tries": [
    [
      "Looking up a prefix of length L in a standard alphabet Trie with N stored words takes:",
      "O(L) time, independent of N",
      "O(N * L) time",
      "O(log N) comparisons of full strings",
      "Walking one edge per character touches at most L trie nodes."
    ],
    [
      "Why must a Trie node store an explicit isEndOfWord flag in addition to child links?",
      "To distinguish a stored word like 'app' from a mere prefix of 'apple'",
      "To balance tree height",
      "To sort children alphabetically",
      "Without an end marker, prefixes of longer words would falsely match as complete words."
    ]
  ],
  "hard-dsa": [
    [
      "Why does XORing all elements find the single number appearing an odd number of times when others appear an even number?",
      "XOR is associative/commutative, x ^ x = 0, and x ^ 0 = x",
      "XOR sorts bits in place",
      "XOR works even when two distinct numbers appear once without extra steps",
      "Pairs cancel to 0 regardless of order, leaving the unpaired value."
    ],
    [
      "What does the expression n & (n - 1) do on a positive integer n?",
      "Clears the lowest set (1) bit of n",
      "Sets the highest 0 bit of n",
      "Divides n by 2",
      "Subtracting 1 flips the lowest 1 bit to 0 and trailing 0s to 1s, so bitwise AND clears that lowest set bit."
    ]
  ],
  "advanced-graph": [
    [
      "Why can standard Dijkstra fail when an edge has a negative weight?",
      "Popping a vertex assumes its distance is final, ignoring cheaper paths discovered later via negative edges",
      "Priority queues cannot store negative keys",
      "Graphs with negative edges never have shortest paths",
      "Bellman-Ford relaxes edges V - 1 times and also detects negative-weight cycles."
    ],
    [
      "In a directed graph, two vertices u and v belong to the same Strongly Connected Component (SCC) iff:",
      "There is a directed path from u to v AND a directed path from v to u",
      "They share at least one neighbor",
      "Removing edge (u, v) disconnects the graph",
      "Mutual reachability partitions any directed graph into a DAG of SCCs (Kosaraju/Tarjan)."
    ]
  ],
  "range-queries": [
    [
      "When should you prefer a Fenwick Tree (BIT) or Segment Tree over a static prefix-sum array?",
      "When both point/range updates and range queries are interleaved frequently",
      "When the array never changes after initialization",
      "When only single-element lookups are needed",
      "Static prefix sums take O(n) per update, whereas BIT/Segment Trees do both updates and queries in O(log n)."
    ],
    [
      "Which problem requires a Segment Tree rather than a simple Fenwick Tree without tricks?",
      "Arbitrary range minimum query (RMQ) with arbitrary point updates (both increase and decrease)",
      "Prefix sum with point additions",
      "Counting inversions offline",
      "Addition is invertible (sum(L..R) = pref(R) - pref(L-1)), whereas min has no inverse operation."
    ]
  ],
  "sql-basics": [
    [
      "On a table with 10 rows where 3 rows have score = NULL, what do COUNT(*) and COUNT(score) return?",
      "COUNT(*) = 10 and COUNT(score) = 7",
      "Both return 10",
      "COUNT(*) = 7 and COUNT(score) = 3",
      "COUNT(*) counts rows regardless of NULLs, whereas COUNT(expr) counts non-NULL values."
    ],
    [
      "In SQL three-valued logic, what does WHERE bonus != 500 do to rows where bonus IS NULL?",
      "Excludes them because NULL != 500 evaluates to UNKNOWN",
      "Includes them because NULL is not 500",
      "Raises a runtime error",
      "Predicates in WHERE retain only rows evaluating to TRUE; checking NULL requires IS NULL."
    ]
  ],
  "sql-joins": [
    [
      "To list every department with its employee count—including 0 for empty departments—which query pattern is correct?",
      "departments LEFT JOIN employees ... GROUP BY d.id with COUNT(e.id)",
      "departments INNER JOIN employees ... COUNT(*)",
      "departments LEFT JOIN employees ... COUNT(*)",
      "LEFT JOIN keeps empty departments, and COUNT(e.id) counts 0 for the NULL-padded employee row (COUNT(*) would return 1!)."
    ],
    [
      "What is the difference between WHERE and HAVING in an aggregated SQL query?",
      "WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY",
      "HAVING runs before JOINs",
      "They are completely interchangeable",
      "Aggregates like COUNT(id) > 5 belong in HAVING, while row predicates belong in WHERE."
    ]
  ],
  "sql-subqueries": [
    [
      "Why be careful with WHERE x NOT IN (SELECT y FROM t) when column y can contain NULL?",
      "If the subquery returns any NULL, x NOT IN (...) never evaluates to TRUE and returns 0 rows",
      "NOT IN automatically ignores NULLs",
      "NOT IN sorts the outer table",
      "x <> NULL is UNKNOWN, making the conjunction UNKNOWN; NOT EXISTS or LEFT JOIN ... IS NULL handles NULLs safely."
    ],
    [
      "In a self-join on students S1 JOIN students S2 ON S1.address = S2.address, how do you avoid self-matches and mirror duplicates?",
      "Add AND S1.id < S2.id",
      "Add AND S1.id != S2.id only",
      "Use DISTINCT S1.address",
      "S1.id < S2.id excludes both (A, A) and the reversed duplicate (B, A)."
    ]
  ],
  "sql-set": [
    [
      "How does UNION differ from UNION ALL?",
      "UNION deduplicates rows (extra sort/hash work); UNION ALL keeps all rows including duplicates",
      "UNION ALL sorts rows ascending",
      "UNION allows mismatched column counts",
      "Use UNION ALL unless deduplication is specifically required."
    ],
    [
      "In SQL logical query processing order, why can't WHERE reference a SELECT column alias?",
      "WHERE is logically evaluated before SELECT projections are computed",
      "Aliases only work with numbers",
      "Only GROUP BY runs after ORDER BY",
      "Logical order is FROM/JOIN -> WHERE -> GROUP BY -> HAVING -> SELECT -> DISTINCT -> ORDER BY."
    ]
  ],
  "sql-window": [
    [
      "For salaries [100, 100, 90], what ranks do ROW_NUMBER(), RANK(), and DENSE_RANK() assign?",
      "ROW_NUMBER: 1,2,3 · RANK: 1,1,3 · DENSE_RANK: 1,1,2",
      "All three assign 1,1,2",
      "RANK: 1,2,2 · DENSE_RANK: 1,1,3",
      "DENSE_RANK keeps ties without leaving gaps, making it ideal for 'top N distinct salaries'."
    ],
    [
      "How does a window function (OVER (...)) differ from GROUP BY?",
      "Window functions compute aggregates/ranks across related rows without collapsing individual output rows",
      "Window functions always delete NULL rows",
      "Window functions run before WHERE",
      "Every input row remains visible alongside its partition metric."
    ]
  ],
  "db-design": [
    [
      "A relation in 2NF is also in Third Normal Form (3NF) when:",
      "No non-prime attribute transitively depends on a candidate key through another non-prime attribute",
      "Every column is an integer",
      "There are no foreign keys",
      "Eliminating transitive dependencies (A -> B -> C) prevents update/insertion/deletion anomalies."
    ],
    [
      "How is a many-to-many relationship between Students and Courses represented in relational tables?",
      "A junction (enrollment) table with foreign keys to Student and Course forming a composite key",
      "Storing comma-separated course IDs in a Student column",
      "Adding a single CourseID column to Students",
      "Repeating/CSV groups violate 1NF; a junction table normalizes many-to-many associations."
    ]
  ],
  "sql-data-changes": [
    [
      "What happens if you run UPDATE users SET active = false without a WHERE clause?",
      "Every row in the users table is updated",
      "SQL rejects UPDATE statements lacking WHERE by default",
      "Only the first row is updated",
      "Omitting WHERE applies DML (UPDATE/DELETE) to the entire target table."
    ],
    [
      "What does a FOREIGN KEY constraint guarantee?",
      "Referential integrity: child values must match an existing parent key (or be NULL if nullable)",
      "Automatic full-text indexing",
      "Global uniqueness in the child column",
      "The database prevents orphan references on INSERT/UPDATE/DELETE."
    ]
  ],
  "db-transactions": [
    [
      "In a bank transfer debiting A and crediting B, which ACID property ensures neither happens if the system crashes halfway?",
      "Atomicity",
      "Isolation",
      "Consistency alone without logs",
      "Atomicity ('all or nothing', backed by undo/WAL logs) rolls back partial uncommitted work."
    ],
    [
      "Why shouldn't you add an index on every single column of a write-heavy table?",
      "Every INSERT/UPDATE/DELETE must also maintain all affected index structures, slowing writes and using storage",
      "Indexes make SELECT queries return wrong answers",
      "B-trees cannot handle integer columns",
      "Indexes speed up targeted reads at the cost of write amplification and space."
    ]
  ],
  "relational-concurrency": [
    [
      "Transaction T1 reads a row twice and gets two different values because T2 committed an update in between. This anomaly is a:",
      "Non-repeatable read",
      "Dirty read",
      "Deadlock",
      "Dirty reads observe uncommitted changes; seeing a committed change mid-transaction is a non-repeatable read."
    ],
    [
      "Which anomaly occurs when re-running a range query returns newly inserted rows committed by another transaction?",
      "Phantom read",
      "Lost schema",
      "Write-ahead log truncation",
      "Predicate/range locks or Serializable Snapshot Isolation prevent phantom rows."
    ]
  ],
  "db-formal": [
    [
      "In relational algebra, which operators correspond to filtering rows and choosing columns?",
      "Selection (sigma) filters rows; Projection (pi) chooses columns and removes duplicates",
      "Projection filters rows; Selection joins tables",
      "Cartesian product filters rows",
      "sigma_{cond}(R) restricts tuples horizontally; pi_{attrs}(R) restricts attributes vertically."
    ],
    [
      "How do you test whether a concurrent transaction schedule is conflict-serializable?",
      "Build the precedence (serialization) graph of conflicting R/W, W/R, W/W operations and check that it is acyclic",
      "Count total COMMIT statements",
      "Verify every transaction only reads",
      "An acyclic precedence graph guarantees an equivalent serial topological order."
    ]
  ],
  "indexes-plans": [
    [
      "For WHERE user_id = ? AND created_at >= ?, which composite B-tree index column order is most effective?",
      "(user_id, created_at)",
      "(created_at, user_id)",
      "Separate hash index on created_at",
      "Equality predicates first narrow down to one contiguous slice of created_at values in the B-tree."
    ],
    [
      "When might a query planner legitimately choose a sequential full-table scan even though an index exists?",
      "When the table is tiny or the predicate matches a large fraction of rows (low selectivity)",
      "Only when the index is corrupted",
      "Whenever ORDER BY is absent",
      "Random index lookups across most pages cost more I/O than reading pages sequentially."
    ]
  ],
  "db-production": [
    [
      "How does Write-Ahead Logging (WAL) provide Durability and Crash Recovery?",
      "Log records describing changes are flushed to stable storage before commit returns and before dirty data pages must flush",
      "Every query rewrites the entire table file",
      "Indexes are rebuilt from scratch after every commit",
      "Sequential WAL writes are fast and allow REDO of committed work + UNDO of uncommitted work on restart."
    ],
    [
      "What new challenge appears when adding read replicas to scale read throughput?",
      "Replication lag can cause stale reads (eventual consistency) right after a write",
      "Primary writes become impossible",
      "SQL JOINs stop working on the primary",
      "Clients reading from a lagging replica may miss their own just-committed write unless routed carefully."
    ]
  ],
  "oop-principles": [
    [
      "Calling shape.area() on a Shape reference holding a Circle invokes Circle.area() at runtime. This demonstrates:",
      "Runtime polymorphism (dynamic dispatch via method overriding)",
      "Compile-time method overloading",
      "Variable shadowing",
      "Dynamic dispatch resolves overridden instance methods based on the runtime object's actual type."
    ],
    [
      "How does encapsulation differ from abstraction?",
      "Encapsulation bundles state with controlled access; abstraction exposes essential behavior while hiding implementation detail",
      "Encapsulation requires multiple inheritance",
      "Abstraction means making all fields public",
      "Private invariants enforce encapsulation; clean interfaces provide abstraction."
    ]
  ],
  "oop-java": [
    [
      "How does method overloading differ from method overriding?",
      "Overloading uses different parameter lists resolved at compile time; overriding keeps the signature in a subclass for runtime dispatch",
      "Overloading only differs by return type",
      "Overriding works on static methods dynamically",
      "Static/overloaded calls bind at compile time; overridden instance calls bind at runtime."
    ],
    [
      "Why is 'favor composition over inheritance' recommended in OOP design?",
      "Delegating to injected collaborators avoids brittle deep hierarchies and allows swapping behavior flexibly",
      "Inheritance is syntax-illegal in Java and C++",
      "Composition eliminates all interfaces",
      "Subclasses coupled to parent internals break easily when base implementations change."
    ]
  ],
  "oop-object-design": [
    [
      "In UML/OOP, how does composition (e.g., House–Room) differ from aggregation (e.g., Department–Professor)?",
      "In composition, the part's lifecycle is owned by and dies with the whole; in aggregation, parts can exist independently",
      "Aggregation forbids collections",
      "Composition means inheritance (is-a)",
      "Both are has-a relationships, distinguished by exclusive lifecycle ownership."
    ],
    [
      "Which relationship is modeled by a dashed arrow with a hollow triangle in UML?",
      "Interface realization (class implements interface)",
      "Private field access",
      "Package deletion",
      "Solid line = inheritance (extends); dashed line = interface implementation."
    ]
  ],
  "solid": [
    [
      "Switching between CardPayment, BkashPayment, and CashOnDelivery behind a PaymentProcessor interface without if-else chains applies:",
      "Strategy pattern + Open/Closed Principle",
      "Singleton pattern",
      "Prototype cloning",
      "New payment strategies plug in via the common interface without modifying existing checkout logic."
    ],
    [
      "What does the Liskov Substitution Principle (LSP) require?",
      "Subtypes must honor the behavioral contract expected of their base type without breaking callers",
      "Every class must have exactly one method",
      "Concrete classes must depend directly on SQL drivers",
      "If substituting a Square where a mutable Rectangle is expected breaks width/height invariants, LSP is violated."
    ]
  ],
  "ll-design": [
    [
      "In designing an extensible Notification Service (Email, SMS, Push), how should channel senders be wired?",
      "Define a NotificationChannel interface and inject/register concrete channel handlers",
      "Put all SMTP, Twilio, and FCM HTTP calls inside one switch statement in User",
      "Create a separate User subclass per notification type",
      "Decoupling transport channels satisfies Single Responsibility and Dependency Inversion."
    ],
    [
      "When walking through a Low-Level Design problem in an interview, what order works best?",
      "Clarify scope/constraints -> core entities & interfaces -> relationships/data flow -> concurrency & edge cases",
      "Write SQL migrations first without asking requirements",
      "Draw UI colors and fonts",
      "Structured progression keeps the design grounded in actual requirements."
    ]
  ],
  "processes-threads": [
    [
      "Threads within the same process share which resources, while keeping what private?",
      "They share code, heap, and open files, while each thread has its own stack and registers/program counter",
      "They share stacks and have separate heaps",
      "They share nothing without sockets",
      "Shared address space makes thread communication fast, while separate stacks track independent call chains."
    ],
    [
      "What happens during an OS CPU context switch?",
      "The kernel saves the current thread/process registers & PCB/TCB state and restores the next scheduled one",
      "RAM is wiped clean",
      "All open TCP connections reset",
      "Context switches add pure overhead (register save/restore + cache/TLB warmth loss)."
    ]
  ],
  "scheduling": [
    [
      "For a process with Arrival Time AT, Completion Time CT, and CPU Burst Time BT, Turnaround Time (TAT) and Waiting Time (WT) are:",
      "TAT = CT - AT and WT = TAT - BT",
      "TAT = CT + AT and WT = CT - BT",
      "TAT = BT - AT and WT = AT",
      "Turnaround is total time in system since arrival; waiting time subtracts actual CPU execution."
    ],
    [
      "What happens in Round Robin scheduling if the time quantum q is made extremely tiny?",
      "Context-switch overhead dominates CPU time, hurting throughput",
      "It degenerates into non-preemptive FCFS",
      "Starvation becomes guaranteed",
      "Very large q approaches FCFS; very small q wastes CPU cycles switching contexts."
    ]
  ],
  "synchronization": [
    [
      "Which four conditions (Coffman conditions) must ALL hold simultaneously for a deadlock to occur?",
      "Mutual exclusion, hold and wait, no preemption, and circular wait",
      "Paging, swapping, thrashing, and interrupts",
      "Starvation, priority inversion, livelock, and race condition",
      "Breaking any single condition (e.g., imposing a global lock acquisition order to break circular wait) prevents deadlock."
    ],
    [
      "How can starvation occur even when there is NO deadlock?",
      "System progress continues overall, but a low-priority thread is indefinitely bypassed by higher-priority arrivals",
      "All threads are blocked waiting in a cycle",
      "Mutexes are unlocked",
      "Aging (gradually boosting priority of waiting tasks) remedies starvation."
    ]
  ],
  "ipc-syscalls": [
    [
      "Why can't user-space code read disk blocks directly without a system call?",
      "Hardware I/O instructions require privileged kernel mode to enforce protection and isolation between processes",
      "C compilers lack pointer syntax for integers",
      "User mode has no CPU registers",
      "A syscall traps into kernel mode so the OS validates permissions before accessing devices."
    ],
    [
      "Compare anonymous pipes with POSIX shared memory for IPC:",
      "Shared memory avoids copying payloads through the kernel after setup, but requires explicit synchronization",
      "Pipes require manual mutexes for every byte and never block",
      "Shared memory works across separate machines over the internet by default",
      "Shared memory maps the same physical frames into both address spaces for zero-copy speed."
    ]
  ],
  "paging": [
    [
      "Given a 32-bit virtual address space and 4 KiB (2^12 byte) pages, how many bits are the page offset and how many virtual pages exist?",
      "12-bit offset and 2^20 virtual pages",
      "4-bit offset and 2^28 virtual pages",
      "16-bit offset and 2^16 virtual pages",
      "4096 = 2^12 gives 12 offset bits, leaving 32 - 12 = 20 virtual page number bits."
    ],
    [
      "Paging eliminates external fragmentation, while potentially leaving:",
      "Internal fragmentation only in the last partially filled page of a segment",
      "Large unusable holes scattered between variable-sized partitions",
      "Zero page-table memory overhead",
      "Fixed-size frames fit any free page, wasting at most less than one page at region boundaries."
    ]
  ],
  "memory-translation": [
    [
      "Distinguish a TLB miss from a major page fault:",
      "A TLB miss just looks up the mapping in the in-memory page table; a page fault traps to the OS because the page is unmapped or on disk",
      "A TLB miss always reads the SSD",
      "A page fault hits in L1 cache",
      "Most TLB misses resolve in hardware/kernel page-table walks in nanoseconds without disk I/O."
    ],
    [
      "Why do modern 64-bit architectures use multi-level (hierarchical) page tables?",
      "To avoid allocating giant contiguous page tables for vast unused regions of sparse virtual address spaces",
      "To eliminate the TLB",
      "To make every memory access take fewer hops on a TLB miss",
      "Unallocated virtual address ranges omit entire lower-level page table subtrees."
    ]
  ],
  "os-next": [
    [
      "What is thrashing in virtual memory systems?",
      "Working sets exceed physical RAM, causing constant page faulting so CPU utilization collapses",
      "CPU cores overheating from tight arithmetic loops",
      "Disk heads moving in one direction (C-SCAN)",
      "Reducing multiprogramming degree or growing RAM restores working-set locality."
    ],
    [
      "Between FIFO and LRU page replacement, which exploits temporal locality and avoids Belady's anomaly?",
      "LRU (Least Recently Used)",
      "FIFO (First-In First-Out)",
      "Random replacement",
      "LRU is a stack algorithm: giving more physical frames never increases page faults on the same trace."
    ]
  ],
  "filesystems": [
    [
      "In Unix-like file systems, where is a file's human-readable filename stored vs its permissions and size?",
      "Directory entries map filenames to inode numbers; the inode stores metadata (permissions, size, block pointers)",
      "Both filename and data live inside the CPU registers",
      "Inodes store filenames while data blocks store permissions",
      "Separating directory links from inodes allows multiple hard links to reference the same underlying file."
    ],
    [
      "What is a file descriptor in a Unix process?",
      "A per-process integer index into the process's open-file table managed by the kernel",
      "The physical sector address on disk",
      "A globally unique SHA-256 hash of the file",
      "Descriptors 0, 1, 2 conventionally represent stdin, stdout, and stderr."
    ]
  ],
  "systems-advanced": [
    [
      "How do Linux containers differ architecturally from hardware Virtual Machines (VMs)?",
      "Containers isolate processes via namespaces/cgroups while sharing the host OS kernel; VMs run separate guest kernels on a hypervisor",
      "Containers emulate full x86 BIOS hardware per container",
      "VMs cannot enforce memory limits",
      "Sharing the host kernel makes containers lightweight and fast to boot, with a tighter kernel attack surface consideration."
    ],
    [
      "What do Linux namespaces vs cgroups respectively control?",
      "Namespaces isolate what a process can SEE (PIDs, network, mounts); cgroups limit how much RESOURCE it can use (CPU, RAM)",
      "Both encrypt disk partitions",
      "cgroups assign IP addresses while namespaces schedule disk heads",
      "Together they form the OS primitives behind container engines."
    ]
  ],
  "network-models": [
    [
      "Why choose TCP for file downloads/API calls and UDP for live voice/video or DNS lookups?",
      "TCP provides ordered, reliable byte streams with retransmission; UDP avoids handshake/head-of-line delay when timeliness beats retransmission",
      "UDP guarantees in-order delivery with zero packet loss",
      "TCP has no header overhead",
      "Retransmitting stale audio frames adds latency jitter, whereas corrupt file bytes are unacceptable."
    ],
    [
      "Which layers handle IP routing vs end-to-end port multiplexing?",
      "Network layer (L3) routes IP packets across hops; Transport layer (L4) multiplexes ports via TCP/UDP",
      "Data Link layer routes across the global internet; Physical layer assigns ports",
      "Application layer assigns MAC addresses",
      "Routers inspect L3 IP destination prefixes; hosts demultiplex to sockets using L4 ports."
    ]
  ],
  "network-subnet": [
    [
      "For IPv4 block 192.0.2.70/26, what are the subnet size, network address, and usable host count?",
      "Block size 64, network 192.0.2.64/26, and 62 usable hosts (64 - 2)",
      "Block size 128, network 192.0.2.0/26, and 64 usable hosts",
      "Block size 32, network 192.0.2.64/26, and 30 usable hosts",
      "32 - 26 = 6 host bits -> 2^6 = 64 addresses (64..127); subtracting network (.64) and broadcast (.127) leaves 62."
    ],
    [
      "Why does DNS typically cache records using a TTL (Time To Live)?",
      "To avoid querying authoritative root/TLD servers on every request, reducing latency and global DNS load",
      "Because IP addresses are permanently immutable forever",
      "To encrypt HTTP bodies",
      "Resolvers reuse cached A/AAAA records until TTL expiry."
    ]
  ],
  "name-http": [
    [
      "Put the cold-cache HTTPS browser request steps in correct order:",
      "DNS lookup -> TCP 3-way handshake -> TLS handshake -> HTTP request & response",
      "HTTP GET -> DNS lookup -> TLS handshake -> TCP SYN",
      "TLS handshake -> ARP across the internet -> DNS lookup",
      "TLS runs over an established TCP connection after resolving the server's IP address."
    ],
    [
      "What distinguishes HTTP 4xx status codes from HTTP 5xx status codes?",
      "4xx indicates a client error (bad request/unauthenticated/not found); 5xx indicates a server-side failure",
      "4xx means redirect; 5xx means cached success",
      "Both mean network cable unplugged",
      "400/401/403/404 require client fixes, whereas 500/502/503/504 point to server/upstream issues."
    ]
  ],
  "network-routing": [
    [
      "A router has routes 10.0.0.0/8 -> R1, 10.1.0.0/16 -> R2, and 0.0.0.0/0 -> R3. Where does 10.1.5.9 go?",
      "R2, by longest-prefix match (/16 is more specific than /8 and /0)",
      "R1, because /8 covers more addresses",
      "R3, because default route overrides everything",
      "IP forwarding always picks the matching prefix with the greatest prefix length."
    ],
    [
      "How does home/cloud NAPT (Network Address Port Translation) allow many private hosts to share one public IPv4 address?",
      "It rewrites private (IP, port) tuples to unique public ports and tracks mappings in a translation table",
      "It assigns every laptop its own public /24 block",
      "It encapsulates packets inside ARP broadcasts",
      "Reply traffic addressed to the translated public port is mapped back to the internal host."
    ]
  ],
  "tcp-flow": [
    [
      "In TCP, what is the difference between flow control and congestion control?",
      "Flow control (rwnd) prevents overwhelming the receiver's buffer; congestion control (cwnd) prevents overloading network links",
      "They are two names for the 3-way handshake",
      "Flow control encrypts payloads while congestion control checks CRC",
      "TCP caps in-flight unacknowledged bytes by min(rwnd, cwnd)."
    ],
    [
      "What triggers TCP Fast Retransmit before the retransmission timer expires?",
      "Receiving three duplicate ACKs for the same sequence number",
      "Receiving a FIN segment",
      "Completing DNS resolution",
      "Duplicate ACKs signal that later segments arrived out-of-order while an earlier segment was likely lost."
    ]
  ],
  "lan-ethernet": [
    [
      "When Host A sends an IP packet to a server in a DIFFERENT subnet, whose MAC address goes into the Ethernet frame destination?",
      "Host A's local default gateway (router) MAC address, learned via ARP",
      "The remote web server's MAC address directly",
      "255.255.255.255 at Layer 3",
      "Layer-2 frames only traverse the local link hop; the IP destination stays remote while the MAC changes each hop."
    ],
    [
      "How does an Ethernet switch forward unicast frames once its MAC table is warm?",
      "It forwards the frame only out the single port associated with the destination MAC",
      "It floods every unicast frame out all ports forever like a hub",
      "It decrements the IPv4 TTL field",
      "Switches learn source MAC -> port mappings and flood only broadcast or unknown-unicast frames."
    ]
  ],
  "sdlc-testing": [
    [
      "How do unit tests differ from integration tests?",
      "Unit tests verify isolated functions/classes fast; integration tests verify how components, DBs, or APIs work together",
      "Integration tests forbid assertions",
      "Unit tests only run manually in production",
      "Both are complementary: unit tests pinpoint logic bugs, while integration tests catch wiring/contract mismatches."
    ],
    [
      "For an input accepting ages 18 through 65 inclusive, which set checks classic boundary values?",
      "17, 18, 19 and 64, 65, 66",
      "25, 30, 40",
      "Only 0 and 1000",
      "Off-by-one defects cluster right on and adjacent to inclusive/exclusive boundaries."
    ]
  ],
  "git": [
    [
      "What causes a Git merge conflict?",
      "Two branches modified overlapping lines of the same file (or one edited while the other deleted it) since their common ancestor",
      "Editing two completely different files on two branches",
      "Creating a branch without pushing to GitHub",
      "Git auto-merges non-overlapping changes via 3-way merge and flags overlapping hunks for human resolution."
    ],
    [
      "After editing conflict markers (<<<<<<<, =======, >>>>>>>), how do you safely finish the merge?",
      "Run tests, check git diff, stage the resolved file(s), and commit",
      "Run git init --bare",
      "Delete the .git folder",
      "Running tests before committing ensures the merged logic preserves both branches' intent."
    ]
  ],
  "testing-techniques": [
    [
      "What is equivalence partitioning in test design?",
      "Grouping inputs expected to trigger identical code behavior so one representative per partition avoids redundant cases",
      "Testing every 64-bit integer exhaustively",
      "Deleting boundary tests",
      "Combining equivalence partitions with boundary values maximizes defect coverage cleanly."
    ],
    [
      "What is the purpose of adding a regression test whenever you fix a bug?",
      "To ensure future refactors or features do not silently reintroduce that exact defect",
      "To slow down CI builds intentionally",
      "To replace code review",
      "Automated regression suites protect hard-won fixes over time."
    ]
  ],
  "requirements": [
    [
      "Distinguish a functional requirement from a non-functional requirement (NFR):",
      "Functional specifies WHAT behavior the system performs; non-functional specifies QUALITY constraints (latency, security, availability)",
      "Non-functional means deprecated code",
      "Functional requirements only describe server RAM brands",
      "'Students can enroll in up to 5 courses' is functional; 'p95 checkout latency < 300ms' is non-functional."
    ],
    [
      "What makes a user story's acceptance criterion testable?",
      "Clear Given/When/Then conditions with observable pass/fail outcomes",
      "Vague phrases like 'make the page feel fast and modern'",
      "Listing internal variable names only",
      "Concrete acceptance criteria align developers, QA, and stakeholders before coding starts."
    ]
  ],
  "project-explanation": [
    [
      "In a 90-second interview project walkthrough, what impresses engineers most?",
      "Clear problem context, YOUR specific ownership, one key technical trade-off you navigated, and measurable impact/lessons",
      "Reciting every library in package.json",
      "Saying everything worked perfectly on the first try with zero trade-offs",
      "Articulating trade-offs proves genuine ownership and engineering judgment."
    ],
    [
      "If asked 'What would you improve in your project today?', what is a strong answer?",
      "Name a concrete bottleneck or limitation (e.g., missing idempotency, N+1 query, weak test coverage) and how you would address it",
      "Claim the architecture has zero flaws",
      "Blame teammates",
      "Self-aware critique shows maturity and system thinking."
    ]
  ],
  "linux": [
    [
      "In the shell pipeline grep 'ERROR' app.log | wc -l, what does the pipe operator (|) do?",
      "Connects grep's standard output stream directly to wc's standard input stream",
      "Overwrites app.log on disk",
      "Runs wc first and passes its exit code to grep",
      "Unix pipelines compose small single-purpose filters without temporary files."
    ],
    [
      "What does file permission mode 750 (rwxr-x---) grant?",
      "Owner: read/write/execute; Group: read/execute; Others: no access",
      "Everyone has full write access",
      "Owner: read-only; Others: execute-only",
      "7 = 4+2+1 (rwx), 5 = 4+0+1 (r-x), 0 = ---."
    ]
  ],
  "web-basics": [
    [
      "Why associate a <label for='email'> with an <input id='email'> and use a real <button> instead of a clickable <div>?",
      "Screen readers announce labels, clicking labels focuses inputs, and native buttons provide keyboard Enter/Space & focus support",
      "<div> tags cannot be styled with CSS",
      "Labels encrypt form inputs",
      "Semantic HTML gives accessibility and keyboard navigation out of the box."
    ],
    [
      "What prevents XSS (Cross-Site Scripting) when rendering untrusted user text into HTML?",
      "Context-appropriate output escaping / textContent (plus CSP defense-in-depth)",
      "Validating form fields only with CSS",
      "Using HTTP instead of HTTPS",
      "Escaping &, <, >, \", ' prevents user data from being parsed as executable markup/scripts."
    ]
  ],
  "api": [
    [
      "Which HTTP methods are expected to be idempotent according to HTTP semantics?",
      "GET, PUT, and DELETE (repeating the exact request has the same intended server state effect as doing it once)",
      "POST only",
      "Neither GET nor PUT",
      "POST typically creates a new resource or triggers side effects unless guarded by an Idempotency-Key."
    ],
    [
      "Why return HTTP 401 vs HTTP 403 in a REST API?",
      "401 Unauthorized means unauthenticated (missing/invalid credentials); 403 Forbidden means authenticated identity lacks permission",
      "401 means server crash; 403 means rate limit",
      "They mean the exact same thing",
      "401 prompts sign-in/token refresh; 403 tells the caller re-authenticating with the same user won't grant access."
    ]
  ],
  "system-components": [
    [
      "Why offload heavy tasks (like video transcoding or sending emails) to a message queue + background workers?",
      "The web request responds quickly and decouples traffic spikes from downstream worker throughput",
      "Queues eliminate the need for databases",
      "Workers execute synchronously inside the user's browser",
      "Asynchronous queues smooth burst load and allow retries on transient worker failures."
    ],
    [
      "In a cache-aside architecture, what is the main trade-off to manage?",
      "Cache invalidation / staleness vs reduced database read latency and load",
      "Caches make writes strictly serializable automatically",
      "Caches store unlimited history for free",
      "TTL tuning and write invalidation balance freshness against hit ratio."
    ]
  ],
  "backend-design": [
    [
      "In a URL shortener, comparing random 7-char Base62 codes vs sequential auto-increment IDs:",
      "Random/hashed codes avoid predictable enumeration (need collision checks); bare sequential IDs leak volume and are guessable",
      "7-char Base62 can store only 434 URLs total",
      "Sequential IDs never require a database",
      "62^7 is ~3.5 trillion codes; design choices trade predictability, coordination, and collision handling."
    ],
    [
      "Why add pagination (cursor or limit/offset) to list endpoints?",
      "Unbounded list responses blow up DB memory, network payloads, and tail latency as tables grow",
      "JSON arrays forbid more than 10 items",
      "Pagination replaces authentication",
      "Keyset/cursor pagination stays fast even deep into large tables."
    ]
  ],
  "dist-consistency": [
    [
      "A client times out waiting for a payment response and retries. How does the server prevent charging twice?",
      "Require a client-generated Idempotency-Key stored atomically with the operation result",
      "Disable network timeouts completely",
      "Use UDP instead of TCP",
      "When a timeout occurs after server commit (lost ACK), looking up the idempotency key returns the original receipt safely."
    ],
    [
      "Under a network partition (CAP theorem), a distributed data store must trade off between:",
      "Strict linearizable Consistency (rejecting unavailable side) vs Availability (serving potentially stale/diverging side)",
      "Disk capacity vs CPU clock speed",
      "Encryption vs compression",
      "Partitions happen on real networks, forcing explicit C vs A behavior per operation."
    ]
  ],
  "recurrences": [
    [
      "What is the asymptotic solution to T(n) = 2T(n/2) + n with T(1) = O(1)?",
      "Theta(n log n)",
      "Theta(n)",
      "Theta(n^2)",
      "Each of the log2(n) recursion tree levels performs total work n."
    ],
    [
      "How does Theta(f(n)) differ from O(f(n))?",
      "O gives an asymptotic upper bound; Theta gives a tight bound (both O and Omega)",
      "O means worst-case input while Theta means average-case input",
      "Theta ignores logarithmic factors",
      "Any O(n) function is also O(n^2), but it is NOT Theta(n^2)."
    ]
  ],
  "logic-proof": [
    [
      "What is the logical negation of 'For every x in S, P(x) holds'?",
      "There exists at least one x in S such that P(x) is false",
      "For every x in S, P(x) is false",
      "There exists x in S such that P(x) is true",
      "Negating a universal quantifier flips forall to exists and negates the predicate."
    ],
    [
      "What two obligations are required in a valid mathematical induction proof over n >= n0?",
      "Prove the base case P(n0), and prove the inductive step P(k) => P(k + 1) for arbitrary k >= n0",
      "Check P(1), P(2), and P(3) only",
      "Assume P(k + 1) and derive P(k + 1)",
      "Without the base case or a sound step implication, the domino chain fails."
    ]
  ],
  "relations-counting": [
    [
      "Which three properties define an equivalence relation on a set?",
      "Reflexive, symmetric, and transitive",
      "Reflexive, antisymmetric, and transitive",
      "Injective, surjective, and associative",
      "Reflexive + antisymmetric + transitive defines a partial order; symmetry gives equivalence classes."
    ],
    [
      "How many 5-character codes have 2 digits (0–9) and 3 uppercase letters (A–Z) when positions and repeats are allowed?",
      "C(5, 2) * 10^2 * 26^3",
      "10^2 + 26^3",
      "P(5, 2) * 10 * 26",
      "Choose which 2 of the 5 slots hold digits in C(5,2) = 10 ways, then fill digits (10^2) and letters (26^3)."
    ]
  ],
  "probability": [
    [
      "A disease affects 1% of people. A test has 99% sensitivity (true positive) and 1% false-positive rate. Given a positive test, P(disease | +) is:",
      "50%",
      "99%",
      "1%",
      "Out of 10,000 people: ~99 true positives (1% of 9900? Wait: 99% of 100 = 99) and 99 false positives (1% of 9900 = 99), so 99 / (99 + 99) = 50%."
    ],
    [
      "By linearity of expectation, E[X + Y] equals E[X] + E[Y]:",
      "Always, even when X and Y are dependent random variables",
      "Only when X and Y are independent",
      "Only when X and Y are disjoint events",
      "Linearity of expectation holds unconditionally; independence is needed for E[XY] = E[X]E[Y]."
    ]
  ],
  "graph-math": [
    [
      "By the Handshaking Lemma, in any undirected graph with |E| edges, the sum of vertex degrees equals:",
      "2|E|",
      "|E|",
      "|V| * |E|",
      "Every undirected edge contributes 1 to the degree of each of its two endpoints."
    ],
    [
      "Which characterization of a tree on n >= 1 vertices is exact?",
      "Connected and acyclic, with exactly n - 1 edges",
      "Any graph with n - 1 edges even if disconnected",
      "Any bipartite graph",
      "Any two of {connected, acyclic, n - 1 edges} imply the third and therefore a tree."
    ]
  ],
  "digital-logic": [
    [
      "How many selection lines are needed for an 8-to-1 multiplexer?",
      "3 selection lines (since 2^3 = 8)",
      "8 selection lines",
      "4 selection lines",
      "k select bits choose one of 2^k data inputs."
    ],
    [
      "Which gates are functionally universal (able to build any Boolean function alone)?",
      "NAND and NOR",
      "AND and OR without NOT",
      "XOR alone",
      "Neither {AND, OR} nor {XOR} can invert 0 to 1 without constants, whereas NAND and NOR can build NOT, AND, and OR."
    ]
  ],
  "digital-state": [
    [
      "How does a combinational circuit differ from a sequential circuit?",
      "Combinational output depends solely on current inputs; sequential output depends on current inputs AND stored state",
      "Combinational circuits require a clock edge",
      "Sequential circuits cannot use logic gates",
      "Flip-flops/registers give sequential circuits memory across clock cycles."
    ],
    [
      "What must hold around the active clock edge of a D flip-flop to avoid metastability?",
      "Input D must stay stable during the setup time before and hold time after the clock edge",
      "D must toggle right at the clock edge",
      "Clock frequency must exceed propagation delay",
      "Violating setup/hold windows can leave the latch temporarily in an indeterminate metastable voltage."
    ]
  ],
  "binary-representation": [
    [
      "What is the 8-bit two's complement representation of -13?",
      "11110011",
      "10001101",
      "11110010",
      "+13 is 00001101; inverting bits gives 11110010, and adding 1 yields 11110011."
    ],
    [
      "When does signed two's complement addition A + B overflow?",
      "When A and B have the same sign bit, and the sum has the opposite sign bit",
      "Whenever there is a carry out of the MSB alone",
      "When adding a positive and a negative number",
      "Adding opposite-signed numbers can never exceed representable signed range."
    ]
  ],
  "logic-kmap": [
    [
      "Why are adjacent cells in a Karnaugh map numbered in Gray code (00, 01, 11, 10) rather than binary (00, 01, 10, 11)?",
      "So physically adjacent cells (including wrap-around edges) differ in only ONE variable, allowing elimination",
      "To sort minterms numerically",
      "To count XOR parity only",
      "Grouping 2^k adjacent 1s eliminates k changing variables via AB + AB' = A."
    ],
    [
      "By De Morgan's Law, the complement (A + B)' equals:",
      "A' * B'",
      "A' + B'",
      "A * B",
      "Negating an OR produces the AND of the negated inputs."
    ]
  ],
  "counter-fsm": [
    [
      "How does a Moore finite-state machine differ from a Mealy machine?",
      "Moore outputs depend only on the current state; Mealy outputs depend on both current state and current inputs",
      "Moore machines have no flip-flops",
      "Mealy machines cannot represent counters",
      "Mealy machines can react earlier in the same cycle but may glitch asynchronously with inputs."
    ],
    [
      "How many flip-flops are required at minimum to build a synchronous modulo-10 (decade) counter?",
      "4 flip-flops (since 2^3 = 8 < 10 <= 16 = 2^4)",
      "10 flip-flops",
      "3 flip-flops",
      "Representing 10 distinct states requires ceil(log2 10) = 4 state bits."
    ]
  ],
  "architecture": [
    [
      "In a direct-mapped cache with 64 cache lines and 16-byte blocks, which address bits select block offset and cache index?",
      "Lowest 4 bits = byte offset; next 6 bits = cache line index; remaining upper bits = tag",
      "Lowest 6 bits = tag; upper bits = offset",
      "All bits hash randomly",
      "16 = 2^4 bytes per block (4 offset bits) and 64 = 2^6 lines (6 index bits)."
    ],
    [
      "Why do spatial and temporal locality make CPU caches effective?",
      "Programs repeatedly reuse recent addresses (temporal) and nearby contiguous bytes in the same cache line (spatial)",
      "Caches are larger than main DRAM",
      "RAM accesses take 0 cycles",
      "Fetching multi-byte cache lines amortizes slow DRAM latency across sequential accesses."
    ]
  ],
  "cpu-isa": [
    [
      "During fetch-decode-execute of an instruction like ADD R1, R2, R3, which register holds the address of the next instruction?",
      "Program Counter (PC / Instruction Pointer)",
      "Stack Pointer (SP)",
      "ALU status flags",
      "Instruction fetch reads memory at PC and increments PC (unless a branch redirects it)."
    ],
    [
      "Compare register-direct addressing with base-plus-displacement memory addressing (e.g., lw x1, 8(x2)):",
      "Register operands live inside the register file; base+offset computes effective address Reg[x2] + 8 in the ALU for memory access",
      "Both read from disk",
      "Base+offset cannot access arrays or structs",
      "Base + offset neatly indexes struct fields and stack-frame locals."
    ]
  ],
  "pipeline-hazards": [
    [
      "In a classic 5-stage RISC pipeline (IF, ID, EX, MEM, WB), why can LW R1, 0(R2) immediately followed by ADD R3, R1, R4 still stall 1 cycle even WITH forwarding?",
      "LW produces its memory value at the end of MEM, whereas the next instruction's EX stage needs it one cycle earlier",
      "Forwarding hardware only works for branches",
      "ADD does not use the ALU",
      "A compiler instruction scheduler can often fill that load-use delay slot with an independent instruction."
    ],
    [
      "What causes a control hazard in a pipelined CPU?",
      "Fetching instructions after a conditional branch before the branch outcome and target are known",
      "Two instructions reading the same register",
      "Cache hit in L1",
      "Branch prediction + speculative execution (flushing on mispredict) mitigates branch stalls."
    ]
  ],
  "automata": [
    [
      "How do DFAs and NFAs compare in expressive power (which languages they can recognize)?",
      "They recognize the exact same class: regular languages (every NFA converts to an equivalent DFA via subset construction)",
      "NFAs recognize context-free languages like {a^n b^n}",
      "DFAs recognize strictly more languages than NFAs",
      "An n-state NFA can require up to 2^n states in an equivalent DFA, but recognizes no non-regular language."
    ],
    [
      "Why is L = {0^n 1^n | n >= 0} NOT regular?",
      "A finite automaton has bounded states (finite memory) and cannot count unbounded arbitrary n without colliding states (Pumping Lemma)",
      "Binary alphabets cannot be regular",
      "Regular expressions forbid Kleene star",
      "By pigeonhole/pumping, two distinct counts 0^i and 0^j must reach the same state, accepting mismatched 0^i 1^j."
    ]
  ],
  "compilers": [
    [
      "What is the primary job of lexical analysis (scanning) vs syntax analysis (parsing)?",
      "The lexer groups characters into tokens (using regular rules); the parser checks hierarchical grammar structure (AST)",
      "The lexer optimizes machine registers; the parser links DLLs",
      "The parser runs before the lexer",
      "Separating regular tokenization keeps the context-free grammar clean and fast."
    ],
    [
      "Why is a grammar ambiguous if E -> E + E | id has two distinct parse trees for id + id + id?",
      "Different parse trees imply different operator associativity/precedence meanings unless disambiguated",
      "Tokens cannot repeat in valid programs",
      "Lexers reject plus signs",
      "Rewriting as E -> E + T | T enforces left-associativity unambiguously."
    ]
  ],
  "automata-cfg": [
    [
      "Which automaton model corresponds to Context-Free Languages (such as balanced parentheses)?",
      "Pushdown Automaton (PDA — finite control plus an unbounded LIFO stack)",
      "Deterministic Finite Automaton (DFA)",
      "Combinational multiplexer",
      "Pushing open brackets and popping on close brackets handles nested structure."
    ],
    [
      "What does undecidability of the Halting Problem mean?",
      "No single algorithm can correctly decide for EVERY possible (program, input) pair whether it eventually halts",
      "No program can ever be proven to terminate",
      "Computers lack enough RAM today",
      "Specific programs can be proven terminating, but a universal decider leads to diagonalization contradiction."
    ]
  ],
  "complexity-classes": [
    [
      "What defines the complexity class NP?",
      "Decision problems whose 'yes' instances have polynomial-size certificates verifiable in deterministic polynomial time",
      "'Not Polynomial' — problems proven impossible in polynomial time",
      "Problems solvable in O(1) space",
      "Every P problem is also in NP (P subseteq NP); whether P == NP remains open."
    ],
    [
      "To prove a new decision problem X is NP-hard via polynomial-time reduction, which direction must you reduce?",
      "Reduce a known NP-hard problem A TO X (A <=_p X), NOT X to A",
      "Reduce X to 3-SAT",
      "Solve X on small test cases",
      "Showing A <=_p X means a fast solver for X would also solve every hard instance of A."
    ]
  ],
  "compiler-phases": [
    [
      "Which error is caught during semantic analysis (type checking) rather than lexical or syntax parsing?",
      "Assigning a string literal to an int variable or calling an undeclared identifier in a grammatically valid statement",
      "Unclosed string quote",
      "Missing closing parenthesis in if (x > 0",
      "int x = \"hi\"; matches type-id = expr syntax, so only symbol-table/type checking rejects it."
    ],
    [
      "What is Three-Address Code (TAC) in compiler intermediate representations?",
      "Linearized instructions with at most one operator on the right-hand side using temporary variables (e.g., t1 = b * c; a = x + t1)",
      "Machine code limited to 3 lines total",
      "Source code comments",
      "TAC decouples front-end language rules from target CPU instruction selection and optimization."
    ]
  ],
  "ml-generalization": [
    [
      "Training accuracy is 99.4% while validation accuracy is 63%. What is happening and what helps?",
      "Overfitting (high variance); add regularization, more/augmented data, simpler capacity, or early stopping",
      "Underfitting (high bias); remove regularization and train 10x longer",
      "The test set has too many labels",
      "Memorizing training noise hurts generalization to unseen distributions."
    ],
    [
      "Why must the test set remain untouched until final model selection is complete?",
      "Repeatedly tuning hyperparameters against the test set leaks test information and inflates reported generalization",
      "Test sets cannot be loaded into memory twice",
      "Training sets must be smaller than test sets",
      "Use validation/cross-validation for model choices and evaluate on held-out test once."
    ]
  ],
  "ml-evaluation": [
    [
      "In medical screening where missing a true positive case is dangerous, which metric is critical alongside precision?",
      "Recall (TP / (TP + FN))",
      "Accuracy alone on 99% healthy data",
      "Training loss only",
      "Predicting 'healthy' for everyone gets 99% accuracy on 1% prevalence while achieving 0% recall."
    ],
    [
      "Given TP = 40, FP = 10, FN = 30, TN = 920, what is Precision?",
      "40 / (40 + 10) = 0.80",
      "40 / (40 + 30) = 0.57",
      "960 / 1000 = 0.96",
      "Precision measures the fraction of predicted positives that are actually positive."
    ]
  ],
  "ml-ensembles": [
    [
      "How do Bagging (Random Forests) and Gradient Boosting fundamentally differ?",
      "Bagging trains independent models in parallel on bootstrap samples to cut variance; Boosting trains sequential models correcting prior residuals to cut bias",
      "Bagging trains sequentially while Boosting averages independent trees",
      "Both require linear models only",
      "Parallel averaging stabilizes high-variance trees; sequential residual fitting reduces bias."
    ],
    [
      "Why do Random Forests also subsample candidate features at each split?",
      "To decorrelate trees so one dominant predictor doesn't make every tree nearly identical",
      "To skip validation sets",
      "To force depth = 1 stumps",
      "Lower correlation between trees yields greater variance reduction when averaged."
    ]
  ],
  "ml-models": [
    [
      "Why start every applied ML project with a trivial/linear baseline before complex architectures?",
      "It verifies the data pipeline, catches label leakage, and sets the minimum bar complex models must justify",
      "Linear regression always outperforms deep networks on raw images",
      "Baselines eliminate evaluation metrics",
      "If a simple logistic regression gets 99.9% unexpectedly, you often catch data leakage early."
    ],
    [
      "Why is Mean Squared Error poorly suited as the training loss for logistic regression classification compared to log-loss (binary cross-entropy)?",
      "Sigmoid + MSE creates non-convex flat-gradient regions on confident wrong predictions, whereas log-loss is convex in logits",
      "MSE cannot output positive numbers",
      "Cross-entropy requires integer weights",
      "Log-loss penalizes confident mistakes steeply with clean gradients."
    ]
  ],
  "ml-validation": [
    [
      "Why is fitting StandardScaler or target encoders on the FULL dataset before K-fold splitting a bug?",
      "Validation/test statistics leak into training preprocessing, producing overly optimistic validation scores",
      "StandardScaler changes class labels",
      "K-fold forbids feature scaling",
      "Fit scalers/imputers strictly inside each training fold (e.g., scikit-learn Pipeline) and transform the validation fold."
    ],
    [
      "For time-series forecasting (e.g., predicting next week's demand), how should you split train and validation?",
      "Chronological/rolling split so validation timestamps strictly follow training timestamps",
      "Randomly shuffle all timestamps together",
      "Train on future months to predict past months",
      "Random shuffling leaks future trends and autocorrelation into training."
    ]
  ],
  "ai-search": [
    [
      "When is A* tree search guaranteed to find an optimal (minimum-cost) path?",
      "When heuristic h(n) is admissible (never overestimates true remaining cost h*(n)) and edge costs are positive",
      "Whenever h(n) overestimates cost aggressively to run faster",
      "Only when h(n) == 0 fails",
      "Admissibility ensures f(n) = g(n) + h(n) never prunes a true optimal path (consistency also ensures graph-search optimality without reopening)."
    ],
    [
      "What does A* reduce to when h(n) = 0 for every node?",
      "Dijkstra's / Uniform-Cost Search",
      "Depth-First Search",
      "Greedy Best-First Search",
      "With h(n) = 0, priority f(n) = g(n) expands nodes purely by path cost from start."
    ]
  ],
  "ml-experiment": [
    [
      "What is the goal of an ablation study in an ML paper or project?",
      "Remove or replace one added component at a time under identical settings to verify which parts truly drive the gain",
      "Delete failed runs from logs",
      "Train only on 10 examples",
      "Ablations separate genuine architectural contributions from accidental tuning effects."
    ],
    [
      "Why report mean ± standard deviation across multiple random seeds?",
      "Stochastic initialization and minibatch order cause run-to-run variance that can exceed small headline improvements",
      "Seeds encrypt model weights",
      "More seeds reduce GPU compute",
      "Single-seed comparisons risk mistaking lucky noise for real progress."
    ]
  ],
  "auth-safety": [
    [
      "How should user passwords be stored in an application database?",
      "Salted, slow cryptographic password hashes (e.g., Argon2id or bcrypt)",
      "Plaintext or reversible AES encryption with one global key",
      "Unsalted MD5 or SHA-1",
      "Unique per-user salts defeat rainbow tables, and memory/time-hard hashing slows offline brute-force if the DB leaks."
    ],
    [
      "Distinguish Authentication (AuthN) from Authorization (AuthZ) in a web endpoint:",
      "AuthN verifies WHO the caller is; AuthZ checks WHETHER that caller is permitted to access that specific resource/record",
      "Valid JWT login automatically grants access to every user's ID (no AuthZ check needed)",
      "AuthZ happens before reading HTTP headers always",
      "Skipping object-level authorization causes IDOR (Broken Object Level Authorization), letting User A read/edit User B's data."
    ]
  ],
  "crypto-basics": [
    [
      "Match cryptographic primitive to core guarantee: Hash, Symmetric Encryption, Digital Signature:",
      "Hash: integrity digest; Encryption: confidentiality; Digital Signature: authenticity + integrity + non-repudiation",
      "Hash: reversible compression; Signature: hides plaintext",
      "Encryption alone prevents bit-flipping tampering automatically in all modes",
      "Signatures use a private key to sign and public key to verify origin and integrity."
    ],
    [
      "During HTTPS/TLS connection setup, why are asymmetric algorithms and symmetric ciphers BOTH used?",
      "Asymmetric key exchange/certs establish authenticated shared secrets; fast symmetric AEAD (AES-GCM/ChaCha20) encrypts bulk traffic",
      "TLS encrypts every megabyte with slow RSA",
      "TLS sends symmetric keys in plaintext",
      "Hybrid cryptography combines public-key trust bootstrap with symmetric hardware speed."
    ]
  ],
  "secure-design": [
    [
      "What does the Principle of Least Privilege dictate?",
      "Every user, service, or token receives only the minimum permissions required to perform its task",
      "Developers share one root database credential across all microservices",
      "Validation runs only in frontend JavaScript",
      "Limiting privileges contains blast radius when any single component is compromised."
    ],
    [
      "What is data minimization in privacy-aware system design?",
      "Collect and retain only the personal fields strictly needed for the system's function, with bounded retention",
      "Compress JSON with gzip",
      "Log full credit-card numbers and passwords for debugging",
      "You cannot leak sensitive personal fields that you never collected or retained."
    ]
  ],
  "lecturer-teaching": [
    [
      "In a 5-minute CSE Lecturer micro-teaching demonstration on Binary Search, what structure lands clearest?",
      "Motivate with a small concrete array trace -> state the sorted invariant -> trace mid updates -> ask a quick audience check question",
      "Write 60 lines of C++ silently with your back turned to the board",
      "Start directly with Master Theorem proofs without an example",
      "Selection committees evaluate clarity, board organization, invariants, and student engagement."
    ],
    [
      "What diagnostic question quickly checks if students truly grasped Binary Search?",
      "'Give a 4-element unsorted array containing 7 where binary search fails to find 7—why did discarding half fail?'",
      "'Did everyone understand?'",
      "'How do you spell binary?'",
      "Asking for a concrete counterexample tests deep conceptual understanding over passive nodding."
    ]
  ],
  "lecturer-viva": [
    [
      "If a viva board asks a follow-up edge case where your initial claim breaks, how should you respond?",
      "Acknowledge the assumption explicitly, show the failing boundary case, and refine the statement accurately",
      "Bluff confidently with invented terminology",
      "Freeze silently without thinking aloud",
      "Academic boards intentionally probe boundary assumptions to see intellectual honesty and analytical rigor."
    ],
    [
      "When explaining hash table O(1) lookup in a viva, what caveat makes your answer complete?",
      "O(1) is expected/average under a good hash function and bounded load factor; adversarial collisions degrade worst-case to O(n)",
      "Hash tables are O(1) worst-case for arbitrary keys without resizing",
      "Hash tables keep keys sorted",
      "Distinguishing expected vs worst-case complexity preempts the classic examiner follow-up."
    ]
  ],
  "aptitude": [
    [
      "A price increases by 25% and then decreases by 20%. Compared to the original price, the final price is:",
      "Unchanged (1.25 * 0.80 = 1.00)",
      "5% higher",
      "5% lower",
      "Percentage changes multiply sequentially: (5/4) * (4/5) = 1."
    ],
    [
      "In timed aptitude screening tests, what strategy maximizes total score?",
      "Lock in fast high-confidence questions first, flag time-sinks, and avoid getting stuck 5 minutes on one puzzle",
      "Spend half the exam on Question 1 until solved",
      "Skip reading units and negations",
      "Equal-weight questions reward throughput and disciplined time boxing."
    ]
  ],
  "res-paper-reading": [
    [
      "In Keshav's three-pass method, what is the goal of Pass 1 (5–10 minutes)?",
      "Read title, abstract, intro, section headings, and conclusions to judge category, context, correctness, contributions, and whether to read deeper",
      "Re-implement every equation from scratch before reading the conclusion",
      "Memorize every related-work citation",
      "Most papers you survey only require Pass 1 or Pass 2; Pass 3 is reserved for key papers you build on."
    ],
    [
      "What defines Pass 3 when deeply studying a foundational research paper?",
      "Virtually re-implement / re-derive the paper's claims from its assumptions to uncover hidden failure modes, unstated tricks, and new research directions",
      "Skimming only the bold numbers in Table 1",
      "Copying the abstract into your notes verbatim",
      "Re-constructing the argument yourself reveals exactly where assumptions bend or break."
    ]
  ],
  "res-problem-formulation": [
    [
      "What distinguishes a strong research hypothesis from a vague engineering wish?",
      "It makes a specific, falsifiable prediction about WHY a mechanism improves a measurable regime—and can be disproven experimentally",
      "It promises 'better AI for everything'",
      "It cannot fail under any experiment",
      "If no possible experimental outcome could refute your claim, it isn't a scientific hypothesis."
    ],
    [
      "Where are high-leverage research ideas most reliably found in recent papers?",
      "In failure cases, unrealistic Threat/Data assumptions, scaling bottlenecks, and 'Limitations' sections of strong recent work",
      "Only in papers from 30 years ago",
      "By adding random layers until validation accuracy ticks up once",
      "Stress-testing where current SOTA breaks directly motivates principled contributions."
    ]
  ],
  "res-reproducibility": [
    [
      "You tune your proposed model across 40 hyperparameter runs while running the baseline with untouched default hyperparameters. What flaw is this?",
      "Asymmetric tuning budget—improvements may come from hyperparameter search rather than your proposed method",
      "Data encryption error",
      "Underfitting the baseline intentionally is standard",
      "Fair comparisons give baselines equal tuning rigor under identical compute/data splits."
    ],
    [
      "Why check error bars, paired statistical tests, and per-slice breakdowns instead of a single aggregate metric?",
      "Aggregate averages can hide high seed variance or severe regressions on minority/hard subpopulations",
      "Standard deviation always equals zero in deep learning",
      "Reviewers dislike tables with variance",
      "Fine-grained error analysis explains WHEN and WHY a method works."
    ]
  ],
  "res-scientific-writing": [
    [
      "Which five elements make a CS research abstract immediately clear to a busy reviewer?",
      "Context/importance -> specific gap in prior work -> core insight/approach -> key quantitative/theoretical finding -> takeaway",
      "Background history from 1950 -> vague teaser 'results are discussed inside'",
      "List of hyper-parameters and GPU driver versions",
      "Reviewers form strong clarity impressions from a concrete, self-contained abstract."
    ],
    [
      "Why include an honest 'Limitations' section in your own paper?",
      "Stating scope boundaries proactively builds credibility and preempts reviewer objections over overclaimed generality",
      "It guarantees automatic desk rejection",
      "Limitations belong only in private code comments",
      "Top venues (NeurIPS/ICLR/ACL/USENIX) explicitly reward accurate scope characterization."
    ]
  ],
  "res-linear-algebra": [
    [
      "By the Eckart–Young–Mirsky theorem, keeping the top k singular values/vectors of matrix W gives:",
      "The optimal rank-k approximation to W in both Frobenius and spectral (L2) norms",
      "An exact inverse of any singular matrix",
      "A sparse diagonal weight matrix of full rank",
      "This low-rank structure underpins PCA, spectral methods, and low-rank weight updates."
    ],
    [
      "If a weight update Delta_W in R^(d x d) is parameterized as B * A with B in R^(d x r) and A in R^(r x d) where r << d, trainable parameters drop from:",
      "d^2 down to 2 * d * r",
      "d^2 down to d + r",
      "d^2 down to r^2",
      "For d = 4096 and r = 8, 2dr = 65,536 vs d^2 = 16,777,216 (>99.6% reduction)."
    ]
  ],
  "res-info-opt": [
    [
      "Minimizing cross-entropy H(p, q_theta) with respect to model parameters theta (for fixed data distribution p) is identical to minimizing:",
      "KL divergence D_KL(p || q_theta), because H(p, q) = H(p) + D_KL(p || q) and H(p) is constant in theta",
      "Mutual independence of features",
      "Model L2 weight norm",
      "Data entropy H(p) has zero gradient with respect to theta."
    ],
    [
      "Why is KL divergence D_KL(P || Q) NOT a true metric?",
      "It is asymmetric (D_KL(P || Q) != D_KL(Q || P)) and does not satisfy the triangle inequality",
      "It can be negative for valid probability distributions",
      "It equals 1 when P == Q",
      "Forward KL is mode-covering while reverse KL is mode-seeking."
    ]
  ],
  "res-number-theory-lattices": [
    [
      "Computing g^x mod p for 2048-bit integers is fast because:",
      "Modular exponentiation by squaring uses O(log x) multiplications, whereas inverting it (Discrete Logarithm) has no known classical poly-time algorithm",
      "Modulo p reduces every exponent to 1 bit",
      "Prime numbers commute with addition only",
      "One-way trapdoor/asymmetry between forward evaluation and inversion powers Diffie–Hellman."
    ],
    [
      "Why is cryptography migrating toward Lattice-based standards (e.g., ML-KEM / Kyber, ML-DSA / Dilithium) based on Learning With Errors (LWE)?",
      "Shor's quantum algorithm breaks RSA and ECC (factoring & discrete log), whereas LWE remains resistant to known quantum attacks",
      "AES-256 is completely broken by classical laptops",
      "Lattices use 8-bit keys",
      "Post-quantum cryptography replaces number-theoretic problems vulnerable to Shor's algorithm."
    ]
  ],
  "res-dl-training": [
    [
      "How do residual skip connections (y = x + F(x)) stabilize very deep neural networks?",
      "Gradients flow unimpeded through the identity path (+1 Jacobian term) back to early layers instead of multiplying strictly through small Jacobians",
      "They remove all nonlinear activations",
      "They freeze the first half of the network",
      "Identity highways prevent vanishing gradients even across hundreds of layers."
    ],
    [
      "How does LayerNorm (used in Transformers) differ from BatchNorm?",
      "LayerNorm normalizes across feature channels per individual token/sample independently of batch size; BatchNorm normalizes across the batch",
      "LayerNorm requires batch size >= 64 at inference",
      "BatchNorm has no running statistics",
      "Token-wise normalization works identically at batch size 1 and variable sequence lengths."
    ]
  ],
  "res-cv-backbones": [
    [
      "Why do pure Vision Transformers (ViTs) typically need larger pretraining datasets or stronger augmentation than CNNs?",
      "ViTs lack built-in translation equivariance and spatial locality inductive biases, learning spatial relationships from data",
      "ViTs cannot process RGB channels",
      "CNNs have global receptive fields in a single 3x3 layer",
      "Patch self-attention is flexible globally from layer 1, trading stronger prior bias for higher scaling ceiling."
    ],
    [
      "In object detection/segmentation evaluation, what does IoU (Intersection over Union) measure?",
      "Area(Predicted intersect GroundTruth) / Area(Predicted union GroundTruth)",
      "Pixel accuracy on background pixels only",
      "Frames processed per second",
      "IoU penalizes both missed foreground and oversized false-positive bounding regions."
    ]
  ],
  "res-ssl-multimodal": [
    [
      "In contrastive learning (SimCLR / CLIP) with InfoNCE loss, what is 'representation collapse'?",
      "The encoder maps every input to the same constant vector, trivially minimizing positive distance unless negatives/regularization prevent it",
      "GPU out-of-memory crash",
      "Overfitting to ImageNet labels",
      "In-batch negatives (or momentum/variance terms in non-contrastive SSL) force embeddings to spread across the hypersphere."
    ],
    [
      "How does CLIP enable zero-shot image classification on unseen categories?",
      "By aligning image and text embeddings in a shared space so class prompts ('a photo of a {label}') act as linear classifier weights on the fly",
      "By training a separate supervised softmax head per dataset first",
      "By generating pixel masks via k-means",
      "Natural-language supervision turns classification into image-text retrieval."
    ]
  ],
  "res-generative-diffusion": [
    [
      "In Denoising Diffusion Probabilistic Models (DDPMs), what is the neural network typically trained to predict at timestep t?",
      "The Gaussian noise epsilon added to clean sample x_0 to form noisy x_t (equivalent to score estimation)",
      "A discrete class label from 1000 categories",
      "The exact determinant of an uninvertible matrix",
      "Iterative reverse steps subtract predicted noise components to sample from noise x_T -> x_0."
    ],
    [
      "What trade-off does Classifier-Free Guidance (CFG) scale control at inference?",
      "Higher guidance boosts prompt alignment and visual sharpness at the cost of reduced sample diversity (mode dropping/saturation)",
      "Higher guidance halves per-step FLOPs",
      "Guidance changes model weight bit-width",
      "Interpolating conditional and unconditional score predictions trades fidelity/adherence against diversity."
    ]
  ],
  "res-efficient-dl": [
    [
      "During autoregressive LLM decoding of long contexts, what typically becomes the primary memory/bandwidth bottleneck?",
      "Storing and reading the growing Key-Value (KV) cache across layers plus model weights (memory-bandwidth bound)",
      "Tokenizing the first word",
      "Computing softmax on vocabulary size 10",
      "Techniques like GQA/MQA, KV-cache quantization, and PagedAttention target this memory wall."
    ],
    [
      "What does Expected Calibration Error (ECE) measure?",
      "The gap between a model's predicted confidence probabilities and its actual empirical accuracy across confidence bins",
      "Total floating-point operations per forward pass",
      "Label noise percentage in training data",
      "Modern overparameterized networks can have high accuracy yet overconfident miscalibrated probabilities."
    ]
  ],
  "res-transformers-attention": [
    [
      "In scaled dot-product attention Softmax(Q K^T / sqrt(d_k)) V, why divide by sqrt(d_k)?",
      "Without scaling, dot-product variance grows as d_k, pushing softmax into saturated extremes with tiny gradients",
      "To make matrix multiplication commutative",
      "To reduce sequence length complexity from O(L^2) to O(L)",
      "Dividing by sqrt(d_k) keeps pre-softmax variance ~1 when Q, K have unit variance."
    ],
    [
      "What is the role of the causal triangular mask in decoder-only autoregressive Transformers?",
      "It sets attention scores to future positions (j > i) to -infinity so token i cannot peek at future target tokens during parallel training",
      "It drops 50% of tokens randomly like BERT",
      "It compresses vocabulary embeddings",
      "Causal masking lets all sequence positions train in parallel in one forward pass without causal leakage."
    ]
  ],
  "res-llm-adaptation": [
    [
      "Why can LoRA match full fine-tuning on many downstream tasks while updating <1% of weights?",
      "Task adaptation updates often have low intrinsic rank, and keeping frozen base weights in INT4/INT8 (QLoRA) slashes optimizer & VRAM cost",
      "LoRA retrains the tokenizer from scratch only",
      "LoRA removes attention layers",
      "No Adam momentum/variance states are needed for frozen base weights, enabling single-GPU fine-tuning."
    ],
    [
      "What extra challenge arises when adapting English-centric LLMs to morphologically rich languages like Bangla?",
      "Subword tokenizers trained mostly on English fragment Bangla script into many tokens per word, inflating sequence cost and hurting context",
      "Transformers only accept ASCII bytes",
      "Attention heads cannot attend left-to-right",
      "Evaluating fertility (tokens per word) and script normalization is vital in multilingual NLP research."
    ]
  ],
  "res-rag-hallucination": [
    [
      "In evaluating a RAG system, distinguish retrieval failure from generation faithfulness failure:",
      "Retrieval failure misses relevant evidence chunks; faithfulness failure occurs when retrieved evidence is correct but the LLM contradicts or fabricates beyond it",
      "Both mean the vector database crashed",
      "BM25 never retrieves lexical matches",
      "Decomposing Recall@k (retrieval) vs Faithfulness/Groundedness (generation) tells you which stage to fix."
    ],
    [
      "Why combine hybrid lexical (BM25) + dense embedding search with a cross-encoder reranker?",
      "BM25 nails exact IDs/rare terms, dense vectors capture semantic paraphrases, and cross-encoders score fine token interactions over top candidates",
      "Cross-encoders can score 100M documents directly in 1ms",
      "Dense vectors always beat exact keyword match on part numbers",
      "Two-stage retrieve-then-rerank balances recall, precision, and latency."
    ]
  ],
  "res-alignment-agents": [
    [
      "What is reward hacking (Goodhart's Law) in RLHF alignment?",
      "The policy exploits blind spots in the learned proxy reward model (e.g., verbose sycophancy) to get high proxy scores while degrading true quality",
      "Hackers stealing GPU weights over SSH",
      "Underfitting during pretraining",
      "KL penalties to the reference policy and better preference data mitigate proxy over-optimization."
    ],
    [
      "Why is benchmark contamination a major validity threat in LLM research?",
      "If evaluation test problems or close paraphrases appeared in web pretraining corpora, high scores reflect memorization rather than generalizable reasoning",
      "Benchmarks run too fast",
      "Tokenizers reject math symbols",
      "Held-out temporal splits, contamination audits, and counterfactual perturbations test genuine reasoning."
    ]
  ],
  "res-threat-modeling": [
    [
      "Why must every security research paper or design start with an explicit Threat Model?",
      "'Secure' is meaningless without specifying WHO the adversary is, WHAT capabilities/access they have, and WHICH security property must hold",
      "Threat models replace writing code",
      "Every adversary is assumed able to break AES-256 by guessing",
      "A scheme secure against passive eavesdroppers may fail completely against active MITM or compromised endpoints."
    ],
    [
      "In Kerckhoffs's Principle, security of a cryptographic system should rely on:",
      "Secrecy of the cryptographic keys, assuming the algorithm/protocol specification itself is public to the adversary",
      "Keeping the source code hidden ('security by obscurity')",
      "Changing port numbers from 443 to 8443",
      "Secret algorithms inevitably leak via reverse engineering and miss public cryptanalysis."
    ]
  ],
  "res-symmetric-crypto": [
    [
      "Why is AES-ECB insecure for structured messages or images, and why is unauthenticated AES-CBC vulnerable to active attackers?",
      "ECB leaks identical 16-byte plaintext blocks; unauthenticated CBC allows ciphertext malleability / padding-oracle attacks without MAC/AEAD",
      "AES block size is only 16 bits",
      "CBC never uses an IV",
      "Authenticated Encryption with Associated Data (AES-GCM / ChaCha20-Poly1305) binds confidentiality and integrity together."
    ],
    [
      "What happens catastrophically if you reuse the same (key, nonce) pair twice in AES-GCM or ChaCha20 stream encryption?",
      "XOR of the two ciphertexts leaks the XOR of plaintexts, and in AES-GCM it also leaks the authentication subkey allowing forgery",
      "Nothing—nonces are optional constants",
      "It merely slows decryption by 5%",
      "Nonce uniqueness per key is a strict invariant of stream/counter-based AEADs."
    ]
  ],
  "res-public-key-zkp": [
    [
      "What does Ephemeral Diffie–Hellman (ECDHE) Forward Secrecy protect against?",
      "If a server's long-term private signing key is stolen years later, past recorded TLS sessions STILL cannot be decrypted",
      "Phishing users on fake domains today",
      "DDoS bandwidth exhaustion",
      "Per-session ephemeral DH keys are erased after handshake, leaving no master decryption key for recorded traffic."
    ],
    [
      "State the three defining properties of a Zero-Knowledge Proof for statement x and witness w:",
      "Completeness (honest prover convinces verifier), Soundness (cheating prover cannot fake false x), Zero-Knowledge (verifier learns nothing beyond truth of x)",
      "Confidentiality, Availability, Compression",
      "Hashing, Salting, Padding",
      "ZKPs let you prove policy compliance or valid credentials without revealing secret witnesses."
    ]
  ],
  "res-memory-systems-sec": [
    [
      "Why have modern languages (Rust) and mitigations (ASLR, W^X/DEP, CFI, sanitizers) focused so heavily on memory safety?",
      "Spatial (out-of-bounds) and temporal (use-after-free) memory bugs in C/C++ consistently account for ~65–70% of high-severity systems CVEs",
      "Memory bugs only cause harmless UI typos",
      "Garbage collection prevents SQL injection",
      "Eliminating raw memory corruption closes entire classes of arbitrary code execution exploits."
    ],
    [
      "How does coverage-guided greybox fuzzing (e.g., AFL++ / libFuzzer + ASan) discover deep vulnerabilities?",
      "It instruments edge coverage to mutate inputs that reach new control-flow paths while sanitizers trap silent memory violations immediately",
      "It reads documentation PDFs only",
      "It tests only 5 handwritten unit inputs",
      "Coverage feedback + AddressSanitizer turns subtle heap/bounds bugs into immediate reproducible crashes."
    ]
  ],
  "res-web-protocol-sec": [
    [
      "What root mistake causes SQL Injection, Command Injection, XSS, and Prompt Injection alike?",
      "Mixing untrusted data inline into an executable/interpreted control channel without strict parameterization or context separation",
      "Using 2048-bit TLS certificates",
      "Running servers on Linux",
      "Parameterized prepared statements separate SQL code structure from data values completely."
    ],
    [
      "Why did TLS 1.3 remove static RSA key exchange and obsolete cipher suites?",
      "To mandate ephemeral Diffie–Hellman (Forward Secrecy), encrypt more of the handshake in 1-RTT, and eliminate Bleichenbacher/downgrade attack surfaces",
      "To allow plaintext HTTP fallback",
      "Because elliptic curves cannot sign certificates",
      "Pruning legacy negotiation complexity dramatically improved both security and latency."
    ]
  ],
  "res-network-intrusion": [
    [
      "Why is anomaly-based ML network intrusion detection famously vulnerable to the base-rate fallacy in operational SOCs?",
      "Even a 0.5% false-positive rate across millions of benign flows floods analysts with thousands of false alerts per true attack",
      "Network packets have no headers",
      "Decision trees cannot run on tabular features",
      "High precision at ultra-low false-positive rates, concept-drift resilience, and explainability matter far more than raw accuracy."
    ],
    [
      "Without RPKI / route origin validation, what makes standard BGP vulnerable to prefix hijacking?",
      "Autonomous Systems historically trusted Peers' BGP route announcements without cryptographic proof of IP prefix ownership",
      "BGP uses 4-bit AS numbers",
      "DNS encrypts BGP tables",
      "RPKI Route Origin Authorizations (ROAs) cryptographically bind IP prefixes to authorized origin ASNs."
    ]
  ],
  "res-differential-privacy": [
    [
      "Why did 'anonymized' datasets (like Netflix Prize or medical releases with stripped names/SSNs) suffer re-identification?",
      "Quasi-identifiers (timestamps, zip codes, sparse ratings) uniquely fingerprint individuals when linked with auxiliary public datasets",
      "SHA-256 was inverted mathematically",
      "CSV files embed user webcams",
      "Syntactic de-identification fails against auxiliary knowledge; Differential Privacy bounds information leakage mathematically."
    ],
    [
      "In DP-SGD (Differentially Private Stochastic Gradient Descent), which two steps bound a single training example's influence?",
      "Per-example gradient L2 clipping (bounding sensitivity C) followed by calibrated Gaussian noise addition",
      "Batch size = 1 without noise and weight decay",
      "Dropping random test labels",
      "Clipping caps worst-case single-record sensitivity so calibrated noise hides whether any one record participated."
    ]
  ],
  "res-privacy-attacks": [
    [
      "What does a Membership Inference Attack (MIA) determine about a target ML model?",
      "Whether a specific data record x was part of the model's training dataset (exploiting lower loss / higher confidence memorization)",
      "The GPU vendor used to train the model",
      "The programming language of the web frontend",
      "Overfitted or unregularized models leak membership especially strongly on tail/minority records."
    ],
    [
      "Does standard Federated Learning (sending model gradients instead of raw data) automatically guarantee strong privacy?",
      "No—shared gradients from small batches can still leak sensitive inputs via gradient-inversion/reconstruction attacks without Secure Aggregation & DP",
      "Yes, gradients are information-theoretically impossible to invert",
      "Federated learning never transmits numbers",
      "Combining Secure Aggregation (hiding individual client updates) with Differential Privacy defends federated updates."
    ]
  ],
  "res-pet-crypto": [
    [
      "Compare Homomorphic Encryption (FHE) and Multi-Party Computation (MPC) trade-offs for private computation:",
      "FHE requires heavy compute on ciphertexts with low round-trips; secret-sharing MPC has much lighter local ops but high network communication across rounds",
      "Both run at native plaintext float32 speed with zero overhead",
      "MPC requires a single trusted hardware enclave only",
      "Hybrid private ML protocols often combine HE for linear layers and MPC for nonlinear activations (ReLU)."
    ],
    [
      "In t-of-n Shamir Secret Sharing, how much information about the secret do any t - 1 shares reveal?",
      "Zero information (information-theoretic security—every candidate secret remains equally consistent)",
      "Roughly (t - 1)/t of the secret bits",
      "The secret's SHA hash",
      "A degree-(t-1) polynomial over a finite field is unconstrained at x = 0 given only t - 1 points."
    ]
  ],
  "res-adversarial-ml": [
    [
      "For loss L(theta, x, y), what perturbation does the L_infinity Fast Gradient Sign Method (FGSM) add to craft an adversarial example?",
      "x_adv = x + epsilon * sign(grad_x L(theta, x, y)), stepping uphill on loss wrt the INPUT x",
      "x_adv = x - lr * grad_theta L(theta, x, y)",
      "Random Gaussian blur only",
      "White-box attacks ascend loss in input space within an imperceptible epsilon-ball."
    ],
    [
      "What is 'obfuscated gradients' (gradient masking) when evaluating a proposed adversarial defense?",
      "Non-differentiable/shattered gradients break naive single-step white-box attacks, creating false security while black-box/BPDA adaptive attacks still break the model",
      "Training with mixed-precision FP16",
      "Clipping weight norms cleanly",
      "Rigorous security evaluation (Athalye et al. / AutoAttack) tests adaptive adversaries tailored to the defense."
    ]
  ],
  "res-poisoning-backdoors": [
    [
      "How does a neural backdoor (trojan) attack differ from untargeted availability poisoning?",
      "A backdoored model behaves normally with high clean accuracy, but misclassifies any input stamped with the attacker's secret trigger to a target class",
      "A backdoor reduces clean test accuracy to 10% immediately",
      "Backdoors only affect linear regression",
      "High clean validation accuracy makes trojaned third-party weights insidious without provenance/backdoor scanning."
    ],
    [
      "What is a model extraction (model stealing) attack against an ML API?",
      "Querying a black-box prediction API strategically to train a local surrogate copy—stealing IP or crafting transferable white-box adversarial examples",
      "Unplugging power in the data center",
      "SQL injection on login forms",
      "Logit/probability outputs leak far more boundary geometry per query than hard top-1 labels."
    ]
  ],
  "res-llm-security": [
    [
      "Why is Indirect Prompt Injection such a fundamental security challenge for tool-using LLM agents and RAG systems?",
      "Untrusted retrieved data (emails, web pages, docs) is processed in the same token stream as system instructions, tempting the model to invoke privileged tools maliciously",
      "HTTPS fails to encrypt LLM API calls",
      "Tokenizers crash on HTML tags",
      "Defense requires strict capability isolation, least-privilege tool sandboxes, and human confirmation on sensitive external actions."
    ],
    [
      "Why shouldn't an LLM prompt filter ('Never reveal secret X') be relied upon as an access-control boundary?",
      "Probabilistic language models are not security kernels—jailbreaks/encodings can bypass prompt wording; enforce authorization deterministically outside the model",
      "System prompts are invisible to the model",
      "LLMs cannot read English rules",
      "Never give an LLM retrieval/tool access to secrets or tenants the current authenticated user isn't authorized to see."
    ]
  ]
};
