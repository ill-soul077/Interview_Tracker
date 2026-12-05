import { SHEETS, openUrl } from "./tuf-links.js";

// Honest, research-backed breakdown of TakeUForward (#learning-sheets) + missing CS & Research areas.
export const IMPORTANCE_GUIDE = {
  intro: {
    title: "Strategic Roadmap: What Matters Most vs. What to Skip",
    subtitle:
      "TakeUForward hosts 22+ DSA sheets and 8+ Core CS/SQL tracks—doing everything blindly causes severe overlap and burnout. Use this guide to combine only the highest-ROI sections, fill TUF's blind spots, and transition cleanly into AI/ML & Security research.",
  },

  sheetVerdicts: [
    {
      tier: "must",
      badge: "Core Backbone",
      name: "Striver's A2Z DSA Sheet (Selected Modules)",
      url: openUrl(SHEETS.a2z, [1997, 2027]),
      verdict:
        "Use A2Z when learning a topic properly for the first time (Arrays, Binary Search, Recursion, Linked Lists, Stacks/Queues, Sliding Window, Heaps, Trees, Graphs, 1D/2D DP). Do NOT grind all 495 problems linearly before interviews—finish core patterns first.",
    },
    {
      tier: "must",
      badge: "High-Speed Pattern Revision",
      name: "Striver's 180 (SDE Pattern Sheet) & Striver's 75",
      url: openUrl(SHEETS.s180, [2217, 2218]),
      verdict:
        "Combine with A2Z: once you understand a concept, use Striver's 180 or Striver's 75 before interviews to revise canonical patterns fast without getting bogged down in repetitive variants.",
    },
    {
      tier: "must",
      badge: "Core CS Non-Negotiables",
      name: "SQL 75 + DBMS + OS + Computer Networks + OOPs",
      url: openUrl(SHEETS.sql75, [2369, 2372]),
      verdict:
        "Essential for both Bangladesh SWE interviews (Therap, Brain Station 23, Enosis, Chaldal, bKash, Pathao, Cefalo, Samsung R&D) and BD university CSE Lecturer written/viva exams. Use SQL 75 for hands-on query writing and DBMS/OS/CN for conceptual mastery.",
    },
    {
      tier: "maybe",
      badge: "Important for SWE / Selective for Lecturer",
      name: "Low Level Design (LLD) & SQL Production Engineering",
      url: openUrl(SHEETS.lld, [197, 35, 17]),
      verdict:
        "Focus on SOLID, Strategy/Factory/Observer patterns, UML class relationships, and 3–4 classic design problems. Skip deep enterprise Data Engineering modules unless applying for data/backend-heavy roles.",
    },
    {
      tier: "skip",
      badge: "Redundant / Lower Priority",
      name: "Strivers 150, Blind 75 & 16 Separate Topic-Wise Sheets",
      url: openUrl(SHEETS.s75, [2205]),
      verdict:
        "Nearly 90% overlap with A2Z + Striver's 180 + Striver's 75. Also defer MCM DP, heavy Bit-Manipulation puzzles, advanced String matching (Z-algo/Suffix Automaton), and Segment/Fenwick Trees until every Essential topic is solid.",
    },
  ],

  tiers: [
    {
      id: "high",
      label: "Tier 1 · Crucial (Must Master First)",
      summary: "Asked in 80–90% of SWE technical rounds, written tests, and CSE Lecturer boards—and forms your coding & systems bedrock for research.",
      items: [
        "Code fluency, loop tracing, time/space complexity & C pointers/memory model (especially vital for BD written tests & lecturer exams)",
        "Arrays, Hashing, Prefix Sums, Two Pointers, Sliding Window & Binary Search",
        "Linked Lists, Stacks/Queues, Binary Trees, BSTs, Heaps & Graph BFS/DFS/Cycles",
        "Recursion, Backtracking & Core 1D/2D Dynamic Programming (Knapsack, LCS/LIS, Grid paths)",
        "SQL Joins (INNER/LEFT/Self), GROUP BY/HAVING, Subqueries, NULL traps, ER/Normalization (1NF–3NF) & ACID Transactions",
        "OOP 4 Pillars, Interfaces vs Abstract Classes, Overloading vs Overriding & SOLID Principles",
        "OS Processes vs Threads, CPU Scheduling math, Mutex/Semaphore/Deadlock & Paging/Virtual Memory",
        "Networking OSI/TCP-IP, TCP vs UDP, IPv4 CIDR Subnetting & DNS + HTTPS full request lifecycle",
      ],
    },
    {
      id: "medium",
      label: "Tier 2 · Important Differentiators (Role & Track Dependent)",
      summary: "Separates strong hires from average candidates; prioritize based on whether your next interview is SWE or Lecturer.",
      items: [
        "SWE Priority: Git workflows, Unit/Boundary Testing, REST API design & idempotency, Caching/Queues/Load Balancing, Index selectivity & Isolation anomalies",
        "DSA Next Wave: Monotonic Stack/Deque, Binary Search on Answer, Greedy Intervals, Topo Sort, Dijkstra, MST & Union-Find (DSU)",
        "SQL Next Wave: Window Functions (ROW_NUMBER, DENSE_RANK), CTEs & Set Operations",
        "CSE Lecturer Priority: Recurrences/Master Theorem, Proofs & Bayes' Rule, Boolean Logic/K-Maps/Sequential Flip-Flops, CPU Datapath/Cache/Pipelining, DFA/NFA/CFG & Parsing, plus 5-minute Board Teaching Demo",
        "ML & Security Foundations: Train/Val/Test leakage, Precision/Recall/F1/ROC-AUC, AuthN vs AuthZ & Hashing vs Encryption vs Signatures",
      ],
    },
    {
      id: "low",
      label: "Tier 3 · Lower Priority / Selective (Do Last)",
      summary: "Rarely blocks entry/mid SWE or Lecturer offers; study only after Tiers 1 & 2 are locked into spaced repetition.",
      items: [
        "Tries, KMP/Rabin-Karp string matching, Strongly Connected Components (Kosaraju/Tarjan) & Bridges",
        "Fenwick Trees (BIT), Segment Trees & complex Bit-Manipulation tricks",
        "Advanced Distributed Consensus, Production DB Sharding/Recovery internals & Kernel/Container internals",
        "NP-Completeness reductions (important mainly for Lecturer theory questions & theoretical research)",
      ],
    },
  ],

  missingFromTuf: [
    {
      area: "SWE Practical Engineering (Not on TUF)",
      why: "TUF focuses on DSA & Core CS sheets, but real interviews test Git conflict resolution, HTTP/REST semantics, high-level backend architecture, testing edge cases, and Linux shell fluency.",
      coveredIn: "Software engineering & tools · Web, backend & distributed systems",
    },
    {
      area: "BD CSE Lecturer Core Subjects (Not on TUF)",
      why: "Public & private university CSE Lecturer exams in Bangladesh heavily test Discrete Math, Digital Logic (Mux/Flip-Flops/K-Maps), Computer Architecture (Cache/Pipelining), Theory of Computation (DFA/CFG), Compilers, and a live micro-teaching demo.",
      coveredIn: "Discrete math · Digital logic · Computer architecture · Theory & compilers · Teaching practice",
    },
    {
      area: "Phase 2: AI/ML/DL/NLP/CV & Cybersecurity/Privacy/Crypto Research",
      why: "Once Phase 1 is under spaced-repetition maintenance, research demands paper-reading methodology, experimental rigor, deep learning/transformer mechanics, provable cryptography, differential privacy, and adversarial ML security.",
      coveredIn: "Phase 2 Switch (Research Core · AI/ML/DL · Cybersecurity, Privacy & Crypto · AI Security)",
    },
  ],
};
