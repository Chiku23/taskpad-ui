
import { useParams } from "react-router-dom";

import { useGetIssues } from "../../issues/hooks/useGetIssues";
import type { IssueResponse, IssueStatus } from "../../issues/types/issueTypes";

import { Icon } from "../../../components/ui/Icon";

const COLUMNS: { id: IssueStatus; title: string }[] = [
  { id: "todo", title: "To Do" },
  { id: "in_progress", title: "In Progress" },
  { id: "in_review", title: "In Review" },
  { id: "done", title: "Done" },
];

export const TaskBoardPage = () => {
  const { projectSlug = "" } = useParams();
  const { issuesData, isLoading } = useGetIssues(projectSlug);

  const issues: IssueResponse[] = issuesData?.data?.issues ?? [];

  if (isLoading) {
    return (
      <div className="p-6 text-sm text-text-muted">
        Loading board...
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mb-6">
        <h1 className="text-xl font-semibold text-text-main">
          Board
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Manage and track your project tasks.
        </p>
      </div>

      <div className="h-full grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {COLUMNS.map((column) => {
          const columnIssues = issues.filter(
            (issue) => issue.status === column.id
          );

          return (
            <div
              key={column.id}
              className="h-full rounded-lg border border-app-border bg-app-card"
            >
              {/* Column header */}
              <div className="flex items-center justify-between border-b border-app-border p-4">
                <h3 className="text-sm font-semibold text-text-main">
                  {column.title}
                </h3>

                <span className="rounded-md bg-app-hover px-2 py-1 text-xs text-text-muted">
                  {columnIssues.length}
                </span>
              </div>

              {/* Issue cards */}
              <div className="flex flex-col gap-3 p-3">
                {columnIssues.length > 0 ? (
                  columnIssues.map((issue) => (
                    <div
                      key={issue.id}
                      className="rounded-lg border border-app-border bg-app-input-bg p-3 transition-colors hover:border-text-ghost"
                    >
                      <p className="mb-2 text-xs text-text-muted">
                        {issue.code}
                      </p>

                      <p className="text-sm font-medium text-text-main">
                        {issue.title}
                      </p>

                      <div className="mt-4 flex items-center justify-between gap-2">
                        <span className="text-xs capitalize text-text-muted">
                          {issue.priority}
                        </span>

                        <Icon
                          name="issue"
                          size={16}
                          className="text-text-muted"
                        />
                      </div>
                    </div>
                  ))
                ) : (
                  <button>
                    <Icon name="plus" size={35} className="border border-dashed w-full border-app-border py-2"/>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
