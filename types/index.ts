export type Difficulty = "Easy" | "Medium" | "Hard";

export interface TestCase {
  input: any[];
  expected: any;
  inputString: string;
  isHidden?: boolean;
}

export interface Example {
  id: number;
  input: string;
  output: string;
  explanation?: string;
}

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  topicId: string;
  completed?: boolean;
  tags: string[];
  description?: string;
  examples?: Example[];
  constraints?: string[];
  defaultTemplates?: {
    [key: string]: string;
  };
  functionName?: string;
  testCases?: TestCase[];
  hints?: string[];
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  patterns: string[];
  totalProblems: number;
  progress: number;
  subtopics?: string[];
}
