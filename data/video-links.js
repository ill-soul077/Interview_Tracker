// Verified videos from the user's YouTube playlist ("BRACU Viva"):
// https://www.youtube.com/playlist?list=PLmjkxrP5CO6Q_6lMLDpzE8gtXoSPEDu6q

export const PLAYLIST_URL =
  "https://www.youtube.com/playlist?list=PLmjkxrP5CO6Q_6lMLDpzE8gtXoSPEDu6q";

const yt = id => `https://www.youtube.com/watch?v=${id}&list=PLmjkxrP5CO6Q_6lMLDpzE8gtXoSPEDu6q`;

export const PLAYLIST_VIDEOS = {
  discreteMath: {
    title: "Discrete Maths One-Shot (GATE · 11h 30m)",
    shortLabel: "▶ Discrete Math Video",
    channel: "KnowledgeGATE by Sanchit Sir",
    url: yt("h4sd7wRcyR0"),
  },
  dsOneShot: {
    title: "Complete Data Structures One-Shot (7h 09m)",
    shortLabel: "▶ DS Video",
    channel: "KnowledgeGATE by Sanchit Sir",
    url: yt("MdG0Vw9f1A4"),
  },
  algoOneShot: {
    title: "Algorithms One-Shot (GATE · 11h 10m)",
    shortLabel: "▶ Algo Video",
    channel: "KnowledgeGATE by Sanchit Sir",
    url: yt("aaHL0KygWqE"),
  },
  oopsApna: {
    title: "OOPs in One Shot in C++ (2h 04m)",
    shortLabel: "▶ OOPs Video (2h)",
    channel: "Apna College",
    url: yt("mlIUKyZIUUU"),
  },
  oops100m: {
    title: "Complete OOPs in 100 Minutes — Java & C++ (1h 42m)",
    shortLabel: "▶ OOPs in 100m",
    channel: "KG Placement Exams",
    url: yt("OQ0En1dQ3zI"),
  },
  oopsCw: {
    title: "C++ OOPs in One Shot (4h 08m)",
    shortLabel: "▶ C++ OOPs (4h)",
    channel: "College Wallah",
    url: yt("T1fkvT1uPj8"),
  },
  sweOneShot: {
    title: "Complete Software Engineering One-Shot (5h 58m)",
    shortLabel: "▶ SE Video",
    channel: "KnowledgeGATE by Sanchit Sir",
    url: yt("NlLM3sVF8wY"),
  },
  dbmsFull: {
    title: "DBMS Complete GATE One-Shot (11h 38m)",
    shortLabel: "▶ DBMS Full Video",
    channel: "KnowledgeGATE by Sanchit Sir",
    url: yt("FchQ6wZVqsA"),
  },
  dbms100m: {
    title: "DBMS in 100 Minutes — Fast Revision (1h 40m)",
    shortLabel: "▶ DBMS 100m Video",
    channel: "KnowledgeGATE by Sanchit Sir",
    url: yt("KWkm1Gip4j4"),
  },
  osOneShot: {
    title: "Complete Operating Systems One-Shot (6h 18m)",
    shortLabel: "▶ OS Video",
    channel: "KnowledgeGATE by Sanchit Sir",
    url: yt("xw_OuOhjauw"),
  },
  tocOneShot: {
    title: "Theory of Computation (TOC) One-Shot (11h 44m)",
    shortLabel: "▶ TOC Video",
    channel: "KnowledgeGATE by Sanchit Sir",
    url: yt("gK_V_lzNQg8"),
  },
  compilerOneShot: {
    title: "Complete Compiler Design (CD) One-Shot (7h 22m)",
    shortLabel: "▶ Compiler Video",
    channel: "KnowledgeGATE by Sanchit Sir",
    url: yt("OQCjakjCJu4"),
  },
};

const V = PLAYLIST_VIDEOS;

// Topic-level mapping: first video is surfaced as the quick `▶ Video` button on the row;
// all listed videos appear inside the Topic Details modal alongside reading links.
export const TOPIC_VIDEOS = {
  // Theory of Computation & Compiler Design (Primary video-first subjects!)
  automata: [V.tocOneShot],
  "automata-cfg": [V.tocOneShot],
  "complexity-classes": [V.tocOneShot, V.algoOneShot],
  compilers: [V.compilerOneShot],
  "compiler-phases": [V.compilerOneShot],

  // Operating Systems (All 9 OS topics)
  "processes-threads": [V.osOneShot],
  scheduling: [V.osOneShot],
  synchronization: [V.osOneShot],
  "ipc-syscalls": [V.osOneShot],
  paging: [V.osOneShot],
  "memory-translation": [V.osOneShot],
  "os-next": [V.osOneShot],
  filesystems: [V.osOneShot],
  "systems-advanced": [V.osOneShot],

  // Discrete Mathematics & Recurrences
  "logic-proof": [V.discreteMath],
  "relations-counting": [V.discreteMath],
  probability: [V.discreteMath],
  "graph-math": [V.discreteMath],
  recurrences: [V.algoOneShot, V.discreteMath],

  // DBMS & Relational Theory (100m fast placement revision + 11.5h deep GATE lecture)
  "db-design": [V.dbms100m, V.dbmsFull],
  "db-transactions": [V.dbms100m, V.dbmsFull],
  "relational-concurrency": [V.dbmsFull, V.dbms100m],
  "db-formal": [V.dbmsFull, V.dbms100m],
  "indexes-plans": [V.dbmsFull, V.dbms100m],
  "sql-basics": [V.dbms100m],
  "sql-joins": [V.dbms100m],
  "sql-subqueries": [V.dbms100m],
  "sql-data-changes": [V.dbms100m],

  // OOP & Design (100m Java/C++ + Apna College C++ + College Wallah C++)
  "oop-principles": [V.oops100m, V.oopsApna, V.oopsCw],
  "oop-java": [V.oops100m, V.oopsApna],
  "oop-object-design": [V.oops100m, V.oopsCw],

  // Software Engineering
  "sdlc-testing": [V.sweOneShot],
  "testing-techniques": [V.sweOneShot],
  requirements: [V.sweOneShot],

  // Core Data Structures & Algorithms Lectures
  "complexity-tracing": [V.algoOneShot],
  "arrays-hashing": [V.dsOneShot],
  "linked-lists": [V.dsOneShot],
  "stacks-queues": [V.dsOneShot],
  trees: [V.dsOneShot],
  heaps: [V.dsOneShot, V.algoOneShot],
  tries: [V.dsOneShot],
  sorting: [V.algoOneShot, V.dsOneShot],
  "binary-search": [V.algoOneShot, V.dsOneShot],
  recursion: [V.algoOneShot, V.dsOneShot],
  greedy: [V.algoOneShot],
  graphs: [V.dsOneShot, V.algoOneShot],
  "graph-extensions": [V.algoOneShot],
  "disjoint-set": [V.algoOneShot],
  "backtracking-dp": [V.algoOneShot],
  "dp-states": [V.algoOneShot],
  "advanced-graph": [V.algoOneShot],
};
