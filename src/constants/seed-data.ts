/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * LABFORGE Seed Data
 * Level 1 to 4 Curriculum, Realistic Coding Challenges, and Gamification Data
 */

import { LearningPath, Module, Lesson, Challenge, Achievement, Skill, User } from '../types';

export const DEMO_USERS: Record<string, User> = {
  student: {
    id: 'user-student-01',
    name: 'Alex Vance',
    email: 'alex.vance@labforge.edu',
    role: 'student',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    totalXp: 1450,
    level: 4,
    learningStreak: 5,
    lastActiveAt: new Date().toISOString(),
    createdAt: '2026-09-01T08:00:00Z',
  },
  instructor: {
    id: 'user-instructor-01',
    name: 'Dr. Elena Rostova',
    email: 'elena.rostova@labforge.edu',
    role: 'instructor',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    totalXp: 9800,
    level: 18,
    learningStreak: 42,
    lastActiveAt: new Date().toISOString(),
    createdAt: '2026-01-10T08:00:00Z',
  },
  admin: {
    id: 'user-admin-01',
    name: 'Marcus Chen',
    email: 'marcus.admin@labforge.edu',
    role: 'admin',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    totalXp: 12500,
    level: 25,
    learningStreak: 90,
    lastActiveAt: new Date().toISOString(),
    createdAt: '2025-11-15T08:00:00Z',
  },
};

export const SEED_LEARNING_PATHS: LearningPath[] = [
  {
    id: 'path-level-1',
    slug: 'level-1-fundamentals',
    title: 'Level 1 — Programming Fundamentals',
    description: 'Master core computing concepts: memory variables, control flow, condition gates, and deterministic loops in JavaScript.',
    difficulty: 'Beginner',
    estimatedDuration: '12 Hours',
    modulesCount: 3,
    lessonsCount: 6,
    category: 'Foundations',
    published: true,
    learningObjectives: [
      'Understand lexical structure and variable declarations (let, const)',
      'Master primitive datatypes and dynamic type coercion rules',
      'Construct branching logic using if/else and switch statements',
      'Execute repetitive tasks using for, while, and do-while loops',
    ],
    prerequisites: ['Basic computer literacy', 'Desire to build clean computational logic'],
  },
  {
    id: 'path-level-2',
    slug: 'level-2-intermediate',
    title: 'Level 2 — Intermediate JavaScript',
    description: 'Deep dive into pure functions, lexical closures, array transformations, prototype chaining, and defensive error boundaries.',
    difficulty: 'Intermediate',
    estimatedDuration: '18 Hours',
    modulesCount: 3,
    lessonsCount: 6,
    category: 'Core JavaScript',
    published: true,
    learningObjectives: [
      'Write pure functions with explicit parameter contracts and return signatures',
      'Harness functional array pipelines (.map, .filter, .reduce)',
      'Grasp execution context, lexical environments, and closure scope encapsulation',
      'Implement structured error handling with try/catch/finally blocks',
    ],
    prerequisites: ['Level 1 — Programming Fundamentals'],
  },
  {
    id: 'path-level-3',
    slug: 'level-3-advanced',
    title: 'Level 3 — Advanced JavaScript & Async',
    description: 'Master asynchronous mechanics, event loops, promises, async/await pipelines, and browser API integrations.',
    difficulty: 'Advanced',
    estimatedDuration: '24 Hours',
    modulesCount: 3,
    lessonsCount: 6,
    category: 'Advanced Architecture',
    published: true,
    learningObjectives: [
      'Deconstruct the JavaScript Event Loop, Call Stack, and Microtask queue',
      'Compose asynchronous flows with native Promises and async/await',
      'Execute resilient HTTP network requests with Fetch API and timeout handling',
      'Manipulate the DOM efficiently without unnecessary reflows',
    ],
    prerequisites: ['Level 2 — Intermediate JavaScript'],
  },
  {
    id: 'path-level-4',
    slug: 'level-4-algorithms',
    title: 'Level 4 — Algorithms & Problem Solving',
    description: 'Sharpen computational thinking with binary search, sorting paradigms, recursive decomposition, and Big-O complexity analysis.',
    difficulty: 'Advanced',
    estimatedDuration: '30 Hours',
    modulesCount: 4,
    lessonsCount: 8,
    category: 'Computer Science',
    published: true,
    learningObjectives: [
      'Analyze time and space complexity using Big-O notation',
      'Implement linear and logarithmic divide-and-conquer search algorithms',
      'Understand recursive call stacks and memoized dynamic programming bases',
      'Design optimal two-pointer and sliding window algorithms for arrays',
    ],
    prerequisites: ['Level 2 — Intermediate JavaScript'],
  },
];

export const SEED_MODULES: Module[] = [
  {
    id: 'mod-1-1',
    learningPathId: 'path-level-1',
    title: 'Variables, Constants & Data Representation',
    description: 'How programs store, read, and manipulate values in computer memory.',
    order: 1,
    lessons: [],
  },
  {
    id: 'mod-1-2',
    learningPathId: 'path-level-1',
    title: 'Conditional Flow & Decision Logic',
    description: 'Guiding program execution paths based on evaluated boolean expressions.',
    order: 2,
    lessons: [],
  },
  {
    id: 'mod-1-3',
    learningPathId: 'path-level-1',
    title: 'Repetition & Loop Structures',
    description: 'Automating repetitive logic with deterministic bounds.',
    order: 3,
    lessons: [],
  },
  {
    id: 'mod-2-1',
    learningPathId: 'path-level-2',
    title: 'Functional Decomposition & Scope',
    description: 'Encapsulating reusable logic and managing variable visibility boundaries.',
    order: 1,
    lessons: [],
  },
  {
    id: 'mod-2-2',
    learningPathId: 'path-level-2',
    title: 'Data Collections: Arrays & Objects',
    description: 'Structuring, iterating, and transforming complex data entities.',
    order: 2,
    lessons: [],
  },
  {
    id: 'mod-4-1',
    learningPathId: 'path-level-4',
    title: 'Searching & Array Optimization',
    description: 'Logarithmic search techniques and space-time efficiency trade-offs.',
    order: 1,
    lessons: [],
  },
];

export const SEED_LESSONS: Lesson[] = [
  {
    id: 'les-101',
    moduleId: 'mod-1-1',
    title: 'Variables & The Principle of Immutability',
    slug: 'variables-and-immutability',
    order: 1,
    durationMinutes: 15,
    learningObjectives: [
      'Distinguish between var, let, and const declarations',
      'Explain why immutable values (const) prevent side-effect bugs',
      'Inspect primitive memory storage versus object reference addresses',
    ],
    content: `
### Variables & Declarations in Clean Code

In professional software engineering, readability and state predictability are paramount.
Variables are named storage containers allocated in system memory to preserve computational state.

#### The Three Declaration Paradigms
- **\`const\`**: The default choice. Declares a block-scoped, read-only identifier. The identifier cannot be reassigned.
- **\`let\`**: Used strictly when reassignment is mathematically or procedurally required (e.g., an incrementing accumulator).
- **\`var\`**: Function-scoped legacy keyword. **Avoid in modern clean code** due to hoisting hazards and lack of block encapsulation.

#### Why Immutability Matters
When you mark a binding as \`const\`, you declare clear developer intent: *this reference will never be pointed elsewhere*. This removes cognitive load for engineers reviewing your code.
`,
    codeSnippet: `// Clean Code: Prefer const by default
const API_BASE_TIMEOUT_MS = 3000;
const supportedLocales = ['en-US', 'ja-JP', 'de-DE'];

// Use let only when state modification is explicit
let retryCount = 0;
while (retryCount < 3) {
  console.log(\`Attempt \${retryCount + 1}\`);
  retryCount += 1;
}`,
    keyTakeaways: [
      'Default to const for 90%+ of variable declarations.',
      'Use let only when mutation is necessary for iteration or accumulator logic.',
      'Never use var in production modern JavaScript.',
    ],
    relatedChallengeId: 'ch-sum-two',
    quiz: {
      id: 'quiz-101',
      question: 'Which declaration should be your default choice when declaring references in modern clean JavaScript?',
      options: ['var', 'const', 'globalThis', 'let'],
      correctIndex: 1,
      explanation: 'const signals immutable reference binding, eliminating unintentional reassignment and reducing cognitive load.',
    },
    published: true,
  },
  {
    id: 'les-102',
    moduleId: 'mod-1-2',
    title: 'Conditional Branching & Guard Clauses',
    slug: 'conditionals-and-guard-clauses',
    order: 2,
    durationMinutes: 20,
    learningObjectives: [
      'Master strict equality (===) vs loose equality (==)',
      'Refactor deeply nested if/else statements using Early Exit Guard Clauses',
      'Construct safe ternary and nullish coalescing expressions',
    ],
    content: `
### Clean Decision Logic: The Guard Clause Pattern

A common anti-pattern in amateur code is the **"Arrow Anti-Pattern"** or "Pyramid of Doom," where nested \`if\` checks push logic deeper to the right.

Clean Code mandates the use of **Guard Clauses**: evaluate preconditions at the very top of your function, and exit immediately if invalid!

#### Strict Equality (===)
Always use \`===\` (strict equality) instead of \`==\`. Strict equality checks both value and type without silent, error-prone implicit coercion.
`,
    codeSnippet: `// Anti-pattern: Deeply nested conditions
function processPayment(user, amount) {
  if (user) {
    if (user.isVerified) {
      if (amount > 0) {
        return charge(user, amount);
      }
    }
  }
  return false;
}

// Clean Code: Guard Clause pattern with early return
function processPaymentClean(user, amount) {
  if (!user || !user.isVerified) return false;
  if (amount <= 0) return false;

  return charge(user, amount);
}`,
    keyTakeaways: [
      'Exit early from functions as soon as error or invalid preconditions occur.',
      'Always enforce strict equality (===) to prevent unexpected type coercions.',
      'Flatten nested branches to maintain an indentation depth of 1 to 2 levels maximum.',
    ],
    relatedChallengeId: 'ch-even-odd',
    quiz: {
      id: 'quiz-102',
      question: 'Why are guard clauses preferred over nested if/else statements?',
      options: [
        'They execute in parallel on the CPU',
        'They flatten code structure and reduce cognitive indentation complexity',
        'They disable garbage collection',
        'They require TypeScript compiler flags',
      ],
      correctIndex: 1,
      explanation: 'Guard clauses handle edge cases upfront and return early, preventing deep indentation pyramids and keeping primary logic at root level.',
    },
    published: true,
  },
  {
    id: 'les-103',
    moduleId: 'mod-1-3',
    title: 'Deterministic Loops & Avoiding Off-by-One Errors',
    slug: 'loops-and-bounds',
    order: 3,
    durationMinutes: 25,
    learningObjectives: [
      'Master standard for-loops with bounded terminal conditions',
      'Prevent off-by-one errors and unintentional infinite loops',
      'Compare imperative loops with declarative for...of iteration',
    ],
    content: `
### Iteration Mechanics and Boundary Safety

Loops allow algorithms to process collections and repeat computational procedures.
The most frequent bug in loop architecture is the **Off-by-One Error (OBOE)**—running one iteration too many or too few.

#### Anatomy of a Bounded For-Loop
A standard loop consists of three expressions:
1. **Initialization**: \`let i = 0\`
2. **Condition**: \`i < array.length\` (Notice: strict inequality prevents accessing past bounds)
3. **Final-expression**: \`i++\` (deterministic progression towards termination)
`,
    codeSnippet: `const scores = [85, 92, 78, 96, 88];

// Imperative indexed loop:
let total = 0;
for (let i = 0; i < scores.length; i++) {
  total += scores[i];
}

// Clean declarative alternative when index is not required:
let cleanTotal = 0;
for (const score of scores) {
  cleanTotal += score;
}`,
    keyTakeaways: [
      'Use zero-indexed bounds (i = 0; i < length) consistently.',
      'Prefer for...of when index manipulation is not strictly required.',
      'Always ensure progress occurs toward the exit condition to avoid freezing the execution thread.',
    ],
    relatedChallengeId: 'ch-largest-num',
    quiz: {
      id: 'quiz-103',
      question: 'Given an array of length 5, what is the valid index range in zero-indexed JavaScript?',
      options: ['1 to 5', '0 to 4', '0 to 5', '-1 to 4'],
      correctIndex: 1,
      explanation: 'Arrays in JavaScript are 0-indexed, meaning the first element is at 0 and the final element is at length - 1.',
    },
    published: true,
  },
  {
    id: 'les-201',
    moduleId: 'mod-2-1',
    title: 'Pure Functions & Single Responsibility',
    slug: 'pure-functions-and-srp',
    order: 1,
    durationMinutes: 25,
    learningObjectives: [
      'Identify the characteristics of pure mathematical functions',
      'Eliminate hidden side effects that mutate external state',
      'Enforce the Single Responsibility Principle (SRP) in API design',
    ],
    content: `
### Pure Functions: The Building Block of Reliable Systems

A function is considered **pure** if:
1. Given the same inputs, it **always** returns the exact same output (Deterministic).
2. It causes **no observable side effects** (No mutating outer variables, no unexpected console writes, no network calls).

#### Single Responsibility Principle (SRP)
Every function should do exactly **one thing** and do it well. If a function is named \`validateAndSaveUserToDatabaseAndSendWelcomeEmail\`, it violates SRP and becomes impossible to unit test cleanly.
`,
    codeSnippet: `// Impure: mutates outer array and depends on system clock
let globalTax = 0.08;
function calculatePriceImpure(cart) {
  cart.total = cart.items.reduce((s, i) => s + i.price, 0) * (1 + globalTax);
  return cart.total;
}

// Clean & Pure: does not mutate inputs, depends only on explicit parameters
function calculateOrderTotal(subtotal, taxRate) {
  if (subtotal < 0 || taxRate < 0) {
    throw new RangeError('Financial calculations require positive values');
  }
  return Number((subtotal * (1 + taxRate)).toFixed(2));
}`,
    keyTakeaways: [
      'Pure functions are trivial to unit test because they have no external dependencies.',
      'Treat incoming arguments as read-only.',
      'One function = One single, clearly articulated responsibility.',
    ],
    relatedChallengeId: 'ch-count-elements',
    quiz: {
      id: 'quiz-201',
      question: 'What defines a function as "pure"?',
      options: [
        'It runs in under 1 millisecond',
        'It has no parameters and returns void',
        'It produces no side effects and returns the same output for identical inputs',
        'It uses async/await keywords',
      ],
      correctIndex: 2,
      explanation: 'Pure functions produce deterministic output solely from their parameters with zero external side effects.',
    },
    published: true,
  },
  {
    id: 'les-401',
    moduleId: 'mod-4-1',
    title: 'Binary Search & Logarithmic Time Complexity',
    slug: 'binary-search-logarithmic',
    order: 1,
    durationMinutes: 30,
    learningObjectives: [
      'Understand the prerequisite of ordered data for divide-and-conquer algorithms',
      'Trace low, mid, and high pointers through iteration',
      'Demonstrate why O(log n) outperforms O(n) on million-element datasets',
    ],
    content: `
### Divide and Conquer: The Power of O(log n)

Linear search (\`Array.prototype.indexOf\` or \`find\`) inspects elements one by one from left to right. For an array of 1,000,000 items, worst-case inspection takes 1,000,000 comparisons.

If the array is **sorted**, we can discard half the remaining search space on every iteration!
- Step 1: 1,000,000 items
- Step 2: 500,000 items
- Step 3: 250,000 items
- ...
- Step 20: 1 item!
At most 20 comparisons are needed to find any element among 1,000,000 records.
`,
    codeSnippet: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    // Avoid potential 32-bit integer overflow in other languages:
    const mid = Math.floor(left + (right - left) / 2);

    if (arr[mid] === target) {
      return mid; // Target discovered!
    } else if (arr[mid] < target) {
      left = mid + 1; // Discard left half
    } else {
      right = mid - 1; // Discard right half
    }
  }

  return -1; // Target not present in collection
}`,
    keyTakeaways: [
      'Binary search requires the input array to be pre-sorted in ascending order.',
      'Time complexity is O(log n), space complexity is O(1) iterative.',
      'Each comparison splits the candidate window strictly in half.',
    ],
    relatedChallengeId: 'ch-binary-search',
    quiz: {
      id: 'quiz-401',
      question: 'What is the absolute prerequisite for executing Binary Search on a dataset?',
      options: [
        'All elements must be positive integers',
        'The collection must be pre-sorted in order',
        'The array length must be an even number',
        'The array must fit in GPU VRAM',
      ],
      correctIndex: 1,
      explanation: 'Binary search fundamentally relies on the collection being sorted to determine whether to search the left or right partition.',
    },
    published: true,
  },
];

export const SEED_CHALLENGES: Challenge[] = [
  {
    id: 'ch-sum-two',
    title: 'Sum Two Numbers',
    slug: 'sum-two-numbers',
    description: 'Implement a function `sum(a, b)` that calculates and returns the mathematical sum of two given numbers `a` and `b`. Ensure clean argument verification.',
    difficulty: 'Beginner',
    category: 'Fundamentals',
    starterCode: `/**
 * Calculates the sum of two numbers.
 * @param {number} a - First operand
 * @param {number} b - Second operand
 * @returns {number} The sum of a and b
 */
function sum(a, b) {
  // Write your clean solution here:
  
}
`,
    solutionCode: `function sum(a, b) {
  return a + b;
}`,
    constraints: [
      '-10^9 <= a, b <= 10^9',
      'Both arguments are guaranteed to be finite numbers',
    ],
    examples: [
      { input: 'sum(3, 7)', output: '10', explanation: '3 + 7 = 10' },
      { input: 'sum(-5, 5)', output: '0', explanation: '-5 + 5 = 0' },
    ],
    hints: [
      'Use the standard addition operator (+).',
      'Ensure the function returns the value directly rather than logging to console.',
    ],
    testCases: [
      { id: 'tc-sum-1', challengeId: 'ch-sum-two', name: 'Positive integers', input: '[3, 7]', expectedOutput: '10', isHidden: false, points: 25 },
      { id: 'tc-sum-2', challengeId: 'ch-sum-two', name: 'Zero and negative', input: '[-5, 5]', expectedOutput: '0', isHidden: false, points: 25 },
      { id: 'tc-sum-3', challengeId: 'ch-sum-two', name: 'Floating point precision', input: '[12.5, 3.5]', expectedOutput: '16', isHidden: true, points: 25 },
      { id: 'tc-sum-4', challengeId: 'ch-sum-two', name: 'Large magnitude numbers', input: '[1000000, 2500000]', expectedOutput: '3500000', isHidden: true, points: 25 },
    ],
    published: true,
    tags: ['Arithmetic', 'Basics', 'Math'],
  },
  {
    id: 'ch-even-odd',
    title: 'Even or Odd',
    slug: 'even-or-odd',
    description: 'Write a function `isEven(n)` that accepts an integer `n` and returns boolean `true` if the number is even, or `false` if it is odd.',
    difficulty: 'Beginner',
    category: 'Logic & Conditionals',
    starterCode: `/**
 * Determines if a number is even.
 * @param {number} n - The integer to test
 * @returns {boolean} True if even, false otherwise
 */
function isEven(n) {
  // Your code here:
  
}
`,
    solutionCode: `function isEven(n) {
  return n % 2 === 0;
}`,
    constraints: [
      '-10^9 <= n <= 10^9',
      'n is an integer',
    ],
    examples: [
      { input: 'isEven(4)', output: 'true', explanation: '4 is divisible by 2 with remainder 0' },
      { input: 'isEven(7)', output: 'false', explanation: '7 divided by 2 leaves remainder 1' },
      { input: 'isEven(0)', output: 'true', explanation: '0 is an even number' },
    ],
    hints: [
      'The modulo operator (%) yields the remainder of integer division.',
      'A number is even if n % 2 === 0.',
    ],
    testCases: [
      { id: 'tc-eo-1', challengeId: 'ch-even-odd', name: 'Standard even number', input: '[4]', expectedOutput: 'true', isHidden: false, points: 25 },
      { id: 'tc-eo-2', challengeId: 'ch-even-odd', name: 'Standard odd number', input: '[7]', expectedOutput: 'false', isHidden: false, points: 25 },
      { id: 'tc-eo-3', challengeId: 'ch-even-odd', name: 'Zero edge case', input: '[0]', expectedOutput: 'true', isHidden: true, points: 25 },
      { id: 'tc-eo-4', challengeId: 'ch-even-odd', name: 'Negative odd number', input: '[-13]', expectedOutput: 'false', isHidden: true, points: 25 },
    ],
    published: true,
    tags: ['Modulo', 'Boolean', 'Conditionals'],
  },
  {
    id: 'ch-largest-num',
    title: 'Find the Largest Number',
    slug: 'find-largest-number',
    description: 'Write a function `findMax(a, b, c)` that takes three numbers and returns the greatest among them without using built-in `Math.max`.',
    difficulty: 'Beginner',
    category: 'Logic & Conditionals',
    starterCode: `/**
 * Returns the largest of three numbers.
 * Do not use Math.max.
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @returns {number}
 */
function findMax(a, b, c) {
  // Your code here:
  
}
`,
    solutionCode: `function findMax(a, b, c) {
  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  return max;
}`,
    constraints: [
      'Arguments are valid numbers',
    ],
    examples: [
      { input: 'findMax(1, 5, 3)', output: '5' },
      { input: 'findMax(-10, -2, -5)', output: '-2' },
    ],
    hints: [
      'Initialize a candidate variable to `a`, then check if `b` or `c` exceeds it.',
    ],
    testCases: [
      { id: 'tc-max-1', challengeId: 'ch-largest-num', name: 'Distinct positive values', input: '[1, 5, 3]', expectedOutput: '5', isHidden: false, points: 25 },
      { id: 'tc-max-2', challengeId: 'ch-largest-num', name: 'Negative numbers', input: '[-10, -2, -5]', expectedOutput: '-2', isHidden: false, points: 25 },
      { id: 'tc-max-3', challengeId: 'ch-largest-num', name: 'Identical numbers', input: '[7, 7, 7]', expectedOutput: '7', isHidden: true, points: 25 },
      { id: 'tc-max-4', challengeId: 'ch-largest-num', name: 'First parameter is max', input: '[99, 12, 45]', expectedOutput: '99', isHidden: true, points: 25 },
    ],
    published: true,
    tags: ['Conditionals', 'Comparison'],
  },
  {
    id: 'ch-reverse-str',
    title: 'Reverse a String',
    slug: 'reverse-a-string',
    description: 'Create a function `reverseString(str)` that accepts a string and returns the reversed string sequence.',
    difficulty: 'Beginner',
    category: 'Loops & Strings',
    starterCode: `/**
 * Reverses a string character by character.
 * @param {string} str
 * @returns {string}
 */
function reverseString(str) {
  // Your code here:
  
}
`,
    solutionCode: `function reverseString(str) {
  let reversed = '';
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}`,
    constraints: [
      '0 <= str.length <= 10^5',
      'String may contain whitespace, punctuation, and casing',
    ],
    examples: [
      { input: 'reverseString("hello")', output: '"olleh"' },
      { input: 'reverseString("LabForge")', output: '"egroFbaL"' },
    ],
    hints: [
      'You can iterate backwards from str.length - 1 down to 0.',
      'Alternatively, consider splitting into array, reversing, and joining.',
    ],
    testCases: [
      { id: 'tc-rev-1', challengeId: 'ch-reverse-str', name: 'Standard word', input: '["hello"]', expectedOutput: '"olleh"', isHidden: false, points: 25 },
      { id: 'tc-rev-2', challengeId: 'ch-reverse-str', name: 'Platform name', input: '["LabForge"]', expectedOutput: '"egroFbaL"', isHidden: false, points: 25 },
      { id: 'tc-rev-3', challengeId: 'ch-reverse-str', name: 'Empty string', input: '[""]', expectedOutput: '""', isHidden: true, points: 25 },
      { id: 'tc-rev-4', challengeId: 'ch-reverse-str', name: 'Palindromic word', input: '["racecar"]', expectedOutput: '"racecar"', isHidden: true, points: 25 },
    ],
    published: true,
    tags: ['Strings', 'Iteration'],
  },
  {
    id: 'ch-count-elements',
    title: 'Count Array Elements',
    slug: 'count-array-elements',
    description: 'Implement a function `countOccurrences(arr, target)` that returns the total count of times `target` appears in array `arr`.',
    difficulty: 'Intermediate',
    category: 'Arrays & Collections',
    starterCode: `/**
 * Counts occurrences of a target item in an array.
 * @param {Array} arr
 * @param {*} target
 * @returns {number}
 */
function countOccurrences(arr, target) {
  // Your code here:
  
}
`,
    solutionCode: `function countOccurrences(arr, target) {
  let count = 0;
  for (const item of arr) {
    if (item === target) count++;
  }
  return count;
}`,
    constraints: [
      '0 <= arr.length <= 10^4',
    ],
    examples: [
      { input: 'countOccurrences([1, 2, 4, 2, 5, 2], 2)', output: '3' },
      { input: 'countOccurrences(["apple", "banana", "apple"], "orange")', output: '0' },
    ],
    hints: [
      'Use strict equality to compare each element with the target.',
      'A simple counter variable or array.reduce works cleanly.',
    ],
    testCases: [
      { id: 'tc-cnt-1', challengeId: 'ch-count-elements', name: 'Multiple occurrences', input: '[[1, 2, 4, 2, 5, 2], 2]', expectedOutput: '3', isHidden: false, points: 25 },
      { id: 'tc-cnt-2', challengeId: 'ch-count-elements', name: 'Zero occurrences', input: '[["apple", "banana"], "orange"]', expectedOutput: '0', isHidden: false, points: 25 },
      { id: 'tc-cnt-3', challengeId: 'ch-count-elements', name: 'Empty array', input: '[[], 42]', expectedOutput: '0', isHidden: true, points: 25 },
      { id: 'tc-cnt-4', challengeId: 'ch-count-elements', name: 'All matching elements', input: '[[7, 7, 7, 7], 7]', expectedOutput: '4', isHidden: true, points: 25 },
    ],
    published: true,
    tags: ['Arrays', 'Counting', 'Iteration'],
  },
  {
    id: 'ch-remove-duplicates',
    title: 'Remove Duplicate Values',
    slug: 'remove-duplicate-values',
    description: 'Write a function `uniqueValues(arr)` that returns a new array with all duplicate values removed, preserving original first-occurrence order.',
    difficulty: 'Intermediate',
    category: 'Arrays & Collections',
    starterCode: `/**
 * Returns an array of unique items in original order.
 * @param {Array} arr
 * @returns {Array}
 */
function uniqueValues(arr) {
  // Your code here:
  
}
`,
    solutionCode: `function uniqueValues(arr) {
  return [...new Set(arr)];
}`,
    constraints: [
      '0 <= arr.length <= 10^5',
    ],
    examples: [
      { input: 'uniqueValues([1, 2, 2, 3, 4, 4, 5])', output: '[1, 2, 3, 4, 5]' },
      { input: 'uniqueValues(["a", "b", "a", "c"])', output: '["a", "b", "c"]' },
    ],
    hints: [
      'Consider using the native JavaScript Set data structure.',
      'Alternatively, filter with array.indexOf(item) === index.',
    ],
    testCases: [
      { id: 'tc-dup-1', challengeId: 'ch-remove-duplicates', name: 'Numeric duplicates', input: '[[1, 2, 2, 3, 4, 4, 5]]', expectedOutput: '[1,2,3,4,5]', isHidden: false, points: 25 },
      { id: 'tc-dup-2', challengeId: 'ch-remove-duplicates', name: 'String duplicates', input: '[["a", "b", "a", "c"]]', expectedOutput: '["a","b","c"]', isHidden: false, points: 25 },
      { id: 'tc-dup-3', challengeId: 'ch-remove-duplicates', name: 'Already unique', input: '[[10, 20, 30]]', expectedOutput: '[10,20,30]', isHidden: true, points: 25 },
      { id: 'tc-dup-4', challengeId: 'ch-remove-duplicates', name: 'Empty list', input: '[[]]', expectedOutput: '[]', isHidden: true, points: 25 },
    ],
    published: true,
    tags: ['Arrays', 'Set', 'Data Structures'],
  },
  {
    id: 'ch-max-array-value',
    title: 'Find Maximum Array Value',
    slug: 'find-maximum-array-value',
    description: 'Write a function `findMaxInArray(numbers)` that finds and returns the largest value in an array of numbers. If the array is empty, return `null`.',
    difficulty: 'Intermediate',
    category: 'Arrays & Math',
    starterCode: `/**
 * Finds the maximum number in an array.
 * Returns null if array is empty.
 * @param {number[]} numbers
 * @returns {number|null}
 */
function findMaxInArray(numbers) {
  // Your code here:
  
}
`,
    solutionCode: `function findMaxInArray(numbers) {
  if (!numbers || numbers.length === 0) return null;
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) max = numbers[i];
  }
  return max;
}`,
    constraints: [
      '0 <= numbers.length <= 10^5',
    ],
    examples: [
      { input: 'findMaxInArray([3, 7, 2, 9, 4])', output: '9' },
      { input: 'findMaxInArray([])', output: 'null' },
    ],
    hints: [
      'Check for length === 0 first (Guard clause).',
      'Initialize max with the first element, not 0 (in case of all negative numbers).',
    ],
    testCases: [
      { id: 'tc-arrmax-1', challengeId: 'ch-max-array-value', name: 'Standard mixed array', input: '[[3, 7, 2, 9, 4]]', expectedOutput: '9', isHidden: false, points: 25 },
      { id: 'tc-arrmax-2', challengeId: 'ch-max-array-value', name: 'Empty array returns null', input: '[[]]', expectedOutput: 'null', isHidden: false, points: 25 },
      { id: 'tc-arrmax-3', challengeId: 'ch-max-array-value', name: 'All negative numbers', input: '[[-15, -3, -40, -100]]', expectedOutput: '-3', isHidden: true, points: 25 },
      { id: 'tc-arrmax-4', challengeId: 'ch-max-array-value', name: 'Single item array', input: '[[42]]', expectedOutput: '42', isHidden: true, points: 25 },
    ],
    published: true,
    tags: ['Arrays', 'Optimization'],
  },
  {
    id: 'ch-fizzbuzz',
    title: 'FizzBuzz Generator',
    slug: 'fizzbuzz-generator',
    description: 'Implement `fizzBuzz(n)` returning an array of strings from 1 to `n`: multiples of 3 become "Fizz", multiples of 5 become "Buzz", multiples of both 3 and 5 become "FizzBuzz", else the number as a string.',
    difficulty: 'Intermediate',
    category: 'Logic & Loops',
    starterCode: `/**
 * Generates the classic FizzBuzz sequence up to n.
 * @param {number} n
 * @returns {string[]}
 */
function fizzBuzz(n) {
  // Your code here:
  
}
`,
    solutionCode: `function fizzBuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) {
      result.push('FizzBuzz');
    } else if (i % 3 === 0) {
      result.push('Fizz');
    } else if (i % 5 === 0) {
      result.push('Buzz');
    } else {
      result.push(String(i));
    }
  }
  return result;
}`,
    constraints: [
      '1 <= n <= 1000',
    ],
    examples: [
      { input: 'fizzBuzz(5)', output: '["1","2","Fizz","4","Buzz"]' },
    ],
    hints: [
      'Check divisible by 15 (both 3 and 5) first!',
    ],
    testCases: [
      { id: 'tc-fb-1', challengeId: 'ch-fizzbuzz', name: 'First 5 elements', input: '[5]', expectedOutput: '["1","2","Fizz","4","Buzz"]', isHidden: false, points: 25 },
      { id: 'tc-fb-2', challengeId: 'ch-fizzbuzz', name: 'Up to 15 (inclusive of FizzBuzz)', input: '[15]', expectedOutput: '["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]', isHidden: false, points: 25 },
      { id: 'tc-fb-3', challengeId: 'ch-fizzbuzz', name: 'Single element n=1', input: '[1]', expectedOutput: '["1"]', isHidden: true, points: 25 },
      { id: 'tc-fb-4', challengeId: 'ch-fizzbuzz', name: 'Up to 6', input: '[6]', expectedOutput: '["1","2","Fizz","4","Buzz","Fizz"]', isHidden: true, points: 25 },
    ],
    published: true,
    tags: ['Classical', 'Interview', 'Conditionals'],
  },
  {
    id: 'ch-palindrome',
    title: 'Palindrome Checker',
    slug: 'palindrome-checker',
    description: 'Write a function `isPalindrome(str)` that checks if a string reads the same forwards and backwards, ignoring casing and non-alphanumeric characters.',
    difficulty: 'Intermediate',
    category: 'Strings & Algorithms',
    starterCode: `/**
 * Determines whether a string is a valid palindrome.
 * Case-insensitive, ignoring non-alphanumeric characters.
 * @param {string} str
 * @returns {boolean}
 */
function isPalindrome(str) {
  // Your code here:
  
}
`,
    solutionCode: `function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  let left = 0;
  let right = cleaned.length - 1;
  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false;
    left++;
    right--;
  }
  return true;
}`,
    constraints: [
      '0 <= str.length <= 10^5',
    ],
    examples: [
      { input: 'isPalindrome("A man, a plan, a canal: Panama")', output: 'true' },
      { input: 'isPalindrome("race a car")', output: 'false' },
    ],
    hints: [
      'Use a regex like /[^a-z0-9]/g to strip punctuation.',
      'Two pointers moving towards center is optimal O(n) time and O(1) space.',
    ],
    testCases: [
      { id: 'tc-pal-1', challengeId: 'ch-palindrome', name: 'Classic Panama palindrome', input: '["A man, a plan, a canal: Panama"]', expectedOutput: 'true', isHidden: false, points: 25 },
      { id: 'tc-pal-2', challengeId: 'ch-palindrome', name: 'Non-palindrome phrase', input: '["race a car"]', expectedOutput: 'false', isHidden: false, points: 25 },
      { id: 'tc-pal-3', challengeId: 'ch-palindrome', name: 'Single character string', input: '["x"]', expectedOutput: 'true', isHidden: true, points: 25 },
      { id: 'tc-pal-4', challengeId: 'ch-palindrome', name: 'Empty string', input: '[""]', expectedOutput: 'true', isHidden: true, points: 25 },
    ],
    published: true,
    tags: ['Two Pointers', 'Regex', 'Strings'],
  },
  {
    id: 'ch-binary-search',
    title: 'Implement Binary Search',
    slug: 'implement-binary-search',
    description: 'Implement `binarySearch(arr, target)` on a sorted array of distinct integers in ascending order. Return the index of `target` if found, or `-1` if not found. Must achieve O(log n) time.',
    difficulty: 'Advanced',
    category: 'Algorithms & Search',
    starterCode: `/**
 * Searches for target in a sorted array in O(log n) time.
 * @param {number[]} arr - Sorted array in ascending order
 * @param {number} target - Value to locate
 * @returns {number} Index of target or -1
 */
function binarySearch(arr, target) {
  // Your O(log n) code here:
  
}
`,
    solutionCode: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor(left + (right - left) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
    constraints: [
      '1 <= arr.length <= 10^5',
      'All integers in arr are unique and sorted ascending',
    ],
    examples: [
      { input: 'binarySearch([-1, 0, 3, 5, 9, 12], 9)', output: '4' },
      { input: 'binarySearch([-1, 0, 3, 5, 9, 12], 2)', output: '-1' },
    ],
    hints: [
      'Maintain left and right boundaries.',
      'Compute mid = Math.floor(left + (right - left) / 2).',
      'Shift left or right pointer based on whether arr[mid] is smaller or larger than target.',
    ],
    testCases: [
      { id: 'tc-bs-1', challengeId: 'ch-binary-search', name: 'Target present in upper half', input: '[[-1, 0, 3, 5, 9, 12], 9]', expectedOutput: '4', isHidden: false, points: 25 },
      { id: 'tc-bs-2', challengeId: 'ch-binary-search', name: 'Target absent', input: '[[-1, 0, 3, 5, 9, 12], 2]', expectedOutput: '-1', isHidden: false, points: 25 },
      { id: 'tc-bs-3', challengeId: 'ch-binary-search', name: 'First element target', input: '[[2, 4, 6, 8, 10], 2]', expectedOutput: '0', isHidden: true, points: 25 },
      { id: 'tc-bs-4', challengeId: 'ch-binary-search', name: 'Last element target', input: '[[2, 4, 6, 8, 10], 10]', expectedOutput: '4', isHidden: true, points: 25 },
    ],
    published: true,
    tags: ['Binary Search', 'Divide and Conquer', 'Big-O'],
  },
];

export const SEED_ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ach-first-step',
    name: 'First Step',
    description: 'Submitted your first coding challenge solution to the automated evaluation engine.',
    icon: 'Terminal',
    xpReward: 100,
    category: 'milestone',
    requirement: 'Submit at least 1 challenge solution',
  },
  {
    id: 'ach-code-explorer',
    name: 'Code Explorer',
    description: 'Explored and enrolled in your first programming learning path.',
    icon: 'Compass',
    xpReward: 150,
    category: 'milestone',
    requirement: 'Enroll in any learning path',
  },
  {
    id: 'ach-debugging-apprentice',
    name: 'Debugging Apprentice',
    description: 'Consulted the AI Tutor to diagnose code errors or receive educational hints.',
    icon: 'Cpu',
    xpReward: 200,
    category: 'skill',
    requirement: 'Interact with AI Tutor',
  },
  {
    id: 'ach-function-master',
    name: 'Function Master',
    description: 'Successfully solved 3 functional programming or intermediate challenges.',
    icon: 'Code2',
    xpReward: 300,
    category: 'challenge',
    requirement: 'Solve 3 challenges with accepted status',
  },
  {
    id: 'ach-algorithm-thinker',
    name: 'Algorithm Thinker',
    description: 'Mastered logarithmic search and complex array manipulation challenges.',
    icon: 'Brain',
    xpReward: 400,
    category: 'challenge',
    requirement: 'Solve an Advanced challenge (e.g. Binary Search)',
  },
  {
    id: 'ach-problem-solver',
    name: 'Problem Solver',
    description: 'Maintained a 100% test pass rate across all test cases on a submission.',
    icon: 'Zap',
    xpReward: 250,
    category: 'challenge',
    requirement: 'Achieve 100% score on any challenge',
  },
  {
    id: 'ach-consistent-learner',
    name: 'Consistent Learner',
    description: 'Maintained an active continuous learning streak of 3 or more days.',
    icon: 'Flame',
    xpReward: 350,
    category: 'streak',
    requirement: 'Reach a 3-day learning streak',
  },
];

export const SEED_SKILLS: Skill[] = [
  { id: 'skill-fundamentals', name: 'Variables & Types', description: 'Lexical declaration, scopes, immutability, type safety', category: 'Fundamentals' },
  { id: 'skill-logic', name: 'Logic & Conditionals', description: 'Guard clauses, boolean algebra, equality semantics', category: 'Fundamentals' },
  { id: 'skill-loops', name: 'Loops & Iteration', description: 'Deterministic bounds, loop invariants, off-by-one prevention', category: 'Fundamentals' },
  { id: 'skill-functions', name: 'Functions & Scope', description: 'Pure functions, parameter contracts, closures, SRP', category: 'Functions' },
  { id: 'skill-collections', name: 'Arrays & Data Structures', description: 'Linear lists, Hash Sets, iteration pipelines, deduplication', category: 'DataStructures' },
  { id: 'skill-algorithms', name: 'Algorithms & Search', description: 'Divide and conquer, logarithmic search, two pointers', category: 'Algorithms' },
];
