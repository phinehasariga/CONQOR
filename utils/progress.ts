"use client";

// Check if window is defined to avoid SSR errors in Next.js
const isBrowser = () => typeof window !== "undefined";

export interface SolvedProblemData {
  solvedAt: string;
}

export interface SolvedMap {
  [problemId: string]: SolvedProblemData;
}

const SOLVED_KEY = "dsa_solved_problems";
const DRAFT_PREFIX = "dsa_draft_";
const EVENT_NAME = "dsa_progress_updated";

/**
 * Fetch all solved problems from localStorage
 */
export function getCompletedProblems(): SolvedMap {
  if (!isBrowser()) return {};
  try {
    const data = localStorage.getItem(SOLVED_KEY);
    return data ? JSON.parse(data) : {};
  } catch (e) {
    console.error("Failed to read completed problems from localStorage", e);
    return {};
  }
}

/**
 * Mark a problem as solved or unsolved
 */
export function setProblemCompleted(problemId: string, completed: boolean): void {
  if (!isBrowser()) return;
  try {
    const solved = getCompletedProblems();
    if (completed) {
      solved[problemId] = { solvedAt: new Date().toISOString() };
    } else {
      delete solved[problemId];
    }
    localStorage.setItem(SOLVED_KEY, JSON.stringify(solved));
    
    // Dispatch a custom event to notify other components on the page
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
  } catch (e) {
    console.error("Failed to set problem completion status", e);
  }
}

/**
 * Save code draft in Monaco Editor
 */
export function saveCodeDraft(problemId: string, language: string, code: string): void {
  if (!isBrowser()) return;
  try {
    localStorage.setItem(`${DRAFT_PREFIX}${problemId}_${language}`, code);
  } catch (e) {
    console.error("Failed to save draft", e);
  }
}

/**
 * Retrieve saved code draft
 */
export function getCodeDraft(problemId: string, language: string): string | null {
  if (!isBrowser()) return null;
  try {
    return localStorage.getItem(`${DRAFT_PREFIX}${problemId}_${language}`);
  } catch (e) {
    console.error("Failed to retrieve draft", e);
    return null;
  }
}

/**
 * Helper to get unique, sorted day timestamps in descending order.
 * Day timestamps represent midnight local time.
 */
function getUniqueSolvedDays(): number[] {
  const solved = getCompletedProblems();
  const uniqueDates = Object.values(solved)
    .map(p => {
      const d = new Date(p.solvedAt);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      return `${yyyy}-${mm}-${dd}`;
    })
    .filter((val, index, self) => self.indexOf(val) === index);

  if (uniqueDates.length === 0) return [];

  return uniqueDates.map(dString => {
    const [yyyy, mm, dd] = dString.split('-').map(Number);
    const d = new Date(yyyy, mm - 1, dd, 0, 0, 0, 0);
    return d.getTime();
  }).sort((a, b) => b - a); // latest first
}

/**
 * Calculate dynamic streak count based on completed problem timestamps.
 * A streak is the number of consecutive calendar days up to today (or yesterday)
 * that have at least one solved problem.
 */
export function getStreakCount(): number {
  if (!isBrowser()) return 0;
  try {
    const days = getUniqueSolvedDays();
    if (days.length === 0) return 0;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayMs = today.getTime();

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    yesterday.setHours(0, 0, 0, 0);
    const yesterdayMs = yesterday.getTime();

    const latestSolvedMs = days[0];

    // If latest solve was before yesterday, streak is broken
    if (latestSolvedMs < yesterdayMs) {
      return 0;
    }

    let streak = 0;
    let expectedMs = latestSolvedMs;

    for (let i = 0; i < days.length; i++) {
      if (days[i] === expectedMs) {
        streak++;
        // Move expected day back by exactly 24 hours
        expectedMs -= 24 * 60 * 60 * 1000;
      } else if (days[i] < expectedMs) {
        // Gap in dates, streak stops
        break;
      }
    }

    return streak;
  } catch (e) {
    console.error("Failed to calculate streak", e);
    return 0;
  }
}

/**
 * Calculate the maximum historical streak achieved by the user.
 * Traverses all consecutive date ranges and returns the length of the longest range.
 */
export function getMaxStreakCount(): number {
  if (!isBrowser()) return 0;
  try {
    const days = getUniqueSolvedDays();
    if (days.length === 0) return 0;

    // Sort ascending for chronological calculation
    const ascDays = [...days].sort((a, b) => a - b);
    
    let maxStreak = 0;
    let currentSegment = 0;
    let expectedMs = null;

    for (let i = 0; i < ascDays.length; i++) {
      const dayMs = ascDays[i];
      if (expectedMs === null) {
        currentSegment = 1;
        expectedMs = dayMs + 24 * 60 * 60 * 1000;
      } else if (dayMs === expectedMs) {
        currentSegment++;
        expectedMs = dayMs + 24 * 60 * 60 * 1000;
      } else {
        // Gap found: record max segment and start a new one
        if (currentSegment > maxStreak) {
          maxStreak = currentSegment;
        }
        currentSegment = 1;
        expectedMs = dayMs + 24 * 60 * 60 * 1000;
      }
    }

    if (currentSegment > maxStreak) {
      maxStreak = currentSegment;
    }

    return maxStreak;
  } catch (e) {
    console.error("Failed to calculate max streak", e);
    return 0;
  }
}

/**
 * Check if a problem is completed
 */
export function isProblemCompleted(problemId: string): boolean {
  return !!getCompletedProblems()[problemId];
}

/**
 * Subscribe to progress changes (reactive hook replacement)
 */
export function subscribeToProgress(callback: () => void): () => void {
  if (!isBrowser()) return () => {};
  window.addEventListener(EVENT_NAME, callback);
  return () => window.removeEventListener(EVENT_NAME, callback);
}

const TODO_KEY = "dsa_todo_problems";

/**
 * Fetch all bookmarked/to-do problem IDs from localStorage
 */
export function getTodoProblems(): string[] {
  if (!isBrowser()) return [];
  try {
    const data = localStorage.getItem(TODO_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Failed to read todo problems from localStorage", e);
    return [];
  }
}

/**
 * Toggle a problem's presence in the to-do list
 */
export function toggleTodoProblem(problemId: string): boolean {
  if (!isBrowser()) return false;
  try {
    const todo = getTodoProblems();
    const index = todo.indexOf(problemId);
    let added = false;
    if (index > -1) {
      todo.splice(index, 1);
    } else {
      todo.push(problemId);
      added = true;
    }
    localStorage.setItem(TODO_KEY, JSON.stringify(todo));
    
    // Dispatch event so other components refresh instantly
    window.dispatchEvent(new CustomEvent(EVENT_NAME));
    return added;
  } catch (e) {
    console.error("Failed to toggle todo problem status", e);
    return false;
  }
}

/**
 * Check if a problem is currently in the to-do list
 */
export function isTodoProblem(problemId: string): boolean {
  return getTodoProblems().includes(problemId);
}

