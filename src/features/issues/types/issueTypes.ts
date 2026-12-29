
export type IssueType = "epic" | "story" | "task" | "bug" | "subtask";

export type IssueStatus =
  | "backlog"
  | "todo"
  | "in_progress"
  | "in_review"
  | "done";

export type IssuePriority =
  | "lowest"
  | "low"
  | "medium"
  | "high"
  | "highest";

export type Issue = {
  id?: number;
  title: string;
  description: string | null;
  code?: string;
  type: IssueType;
  status: IssueStatus;
  priority: IssuePriority;
  story_points: number | null;
  due_date: string | null;
  parent_id: number | null;
  sprint_id: number | null;
  assignee_ids: number[] | null;
  label_ids: number[] | null;
};

export type IssueAssignee = {
  id: number;
  name: string;
};

export type IssueLabel = {
  id: number;
  name: string;
};

export type IssueResponse = Issue & {
  id: number;
  code: string;
  project_id: number;
  reporter_id: number;
  board_column_id: number | null;
  assignees: IssueAssignee[];
  labels: IssueLabel[];
  created_at: string;
  updated_at: string;
};

export type GetIssuesResponse = {
  status: string;
  message: string;
  data: {
    issues: IssueResponse[];
  };
};

export type IssueFilters = {
  projectSlug: string;
  status?: IssueStatus;
  type?: IssueType;
  assignee?: number;
  sprint_id?: number;
  priority?: IssuePriority;
  label?: number;
  search?: string;
};
