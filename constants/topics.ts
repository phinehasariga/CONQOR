import { Topic } from "@/types";

export const TOPICS: Topic[] = [
  { id: "arrays", title: "1. Arrays", description: "Start here first. Fundamentals of sequence allocation and contiguous structures.", patterns: ["Arrays"], totalProblems: 12, progress: 0 },
  { id: "sliding-window", title: "2. Sliding Window", description: "Very important for placements. Master contiguous subarray and substring dynamic viewports.", patterns: ["Sliding Window"], totalProblems: 8, progress: 0 },
  { id: "prefix-sum", title: "3. Prefix Sum", description: "Precomputing contiguous subarray accumulations for linear queries.", patterns: ["Prefix Sum"], totalProblems: 6, progress: 0 },
  { id: "hashing-hashmap", title: "4. Hashing / HashMap", description: "Utilize constant-time O(1) searches and mappings to track frequency or pairs.", patterns: ["Hashing"], totalProblems: 7, progress: 0 },
  { id: "two-pointers", title: "5. Two Pointers", description: "Solve array/sequence search issues via converging index boundaries.", patterns: ["Two Pointers"], totalProblems: 6, progress: 0 },
  { id: "binary-search", title: "6. Binary Search", description: "O(log N) search on ordered solution spaces and data ranges.", patterns: ["Binary Search"], totalProblems: 7, progress: 0 },
  { id: "stack", title: "7. Stack", description: "LIFO access. Extremely useful for parenthesizing, parsing, and monotonic ranges.", patterns: ["Stack"], totalProblems: 6, progress: 0 },
  { id: "queue-deque", title: "8. Queue / Deque", description: "FIFO access structures and double-ended queues for slide boundaries.", patterns: ["Queue"], totalProblems: 4, progress: 0 },
  { id: "linked-list", title: "9. Linked List", description: "Master sequential node pointer manipulations and cycle detections.", patterns: ["Linked List"], totalProblems: 7, progress: 0 },
  { id: "recursion-backtracking", title: "10. Recursion & Backtracking", description: "Exhaustive exploration, permutation generation, and solution trees.", patterns: ["Backtracking"], totalProblems: 7, progress: 0 },
  { id: "trees", title: "11. Trees", description: "Hierarchical non-linear tree node structures, BFS, and DFS traversal patterns.", patterns: ["Trees"], totalProblems: 7, progress: 0 },
  { id: "bst", title: "12. Binary Search Tree (BST)", description: "Ordered search trees where left < node < right.", patterns: ["BST"], totalProblems: 5, progress: 0 },
  { id: "heap-priority-queue", title: "13. Heap / Priority Queue", description: "Instant access to extremum (min/max) values for tracking K-elements.", patterns: ["Heap"], totalProblems: 5, progress: 0 },
  { id: "greedy", title: "14. Greedy", description: "Making locally optimal choices hoping to reach global optimum.", patterns: ["Greedy"], totalProblems: 6, progress: 0 },
  { id: "graphs", title: "15. Graphs", description: "Networks of nodes and edges, topological orderings, and shortest paths.", patterns: ["Graphs"], totalProblems: 6, progress: 0 },
  { id: "dp", title: "16. Dynamic Programming (DP)", description: "Most important advanced topic. Subproblem overlap tracking and memoization.", patterns: ["Beginner DP", "Intermediate DP", "Advanced DP"], totalProblems: 12, progress: 0 },
  { id: "bit-manipulation", title: "17. Bit Manipulation", description: "Perform low-level bit operations for lightning-fast computations.", patterns: ["Bit Manipulation"], totalProblems: 6, progress: 0 },
  { id: "tries", title: "18. Tries", description: "Efficient prefix trees for fast character storage and dynamic autocomplete queries.", patterns: ["Tries"], totalProblems: 3, progress: 0 },
  { id: "union-find", title: "19. Union Find (Disjoint Set)", description: "Track distinct disjoint network components and merge equivalence relationships.", patterns: ["Union Find"], totalProblems: 3, progress: 0 },
];

export const getTopicById = (topicId: string) => {
  return TOPICS.find(t => t.id === topicId);
};
