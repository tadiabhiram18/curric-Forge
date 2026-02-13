
export interface Resource {
  type: 'youtube' | 'article' | 'documentation';
  url: string;
  title: string;
}

export interface PracticeProblem {
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  code_template?: string;
  solution: string;
  points: number;
}

export interface Task {
  id: string;
  description: string;
  question: string;
  expected_outcome: string;
  type: 'code' | 'text';
  points: number;
  deadline_day: number;
  status: 'pending' | 'evaluating' | 'correct' | 'incorrect';
  feedback?: string;
  score?: number;
}

export interface Topic {
  title: string;
  description: string;
  order: number;
  resources: Resource[];
}

export interface Course {
  id: string;
  course_name: string;
  credits: number;
  topics: Topic[];
  real_world_examples: string[];
  learning_outcomes: string[];
  learning_resources: Resource[];
  practice_problems: PracticeProblem[];
  tasks: Task[];
  weekly_test_question: string;
}

export interface Semester {
  semester: number;
  courses: Course[];
}

export interface Curriculum {
  program_title: string;
  duration: string;
  total_days: number;
  total_credits: number | string;
  semesters: Semester[];
  capstone_project: string;
  career_paths: string[];
  generated_at: string;
}

export interface UserPreferences {
  skill: string;
  educationLevel: string;
  semesters: number;
  weeklyHours: number;
  industryFocus: string;
  email: string;
  name: string;
  durationMode: 'ai' | 'manual';
  manualDays?: number;
}

export interface UserState {
  isLoggedIn: boolean;
  user: {
    name: string;
    email: string;
    avatar?: string;
  } | null;
  activeCurriculum: Curriculum | null;
  progress: Record<string, boolean>;
  points: number;
  completedTasks: string[];
}
