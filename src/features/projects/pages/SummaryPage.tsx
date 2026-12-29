import { useParams } from "react-router-dom";

import { StatCard } from "../components/StatCard";
import { useGetIssues } from "../../issues/hooks/useGetIssues";
import type { IssueResponse } from "../../issues/types/issueTypes";

export const SummaryPage = () => {
  const { projectSlug = "" } = useParams();
  const { issuesData, isLoading } = useGetIssues(projectSlug);

  const issues: IssueResponse[] = issuesData?.data?.issues ?? [];

  const today = new Date().toDateString();

  const completed = issues.filter((issue) => issue.status === "done").length;

  const createdToday = issues.filter(
    (issue) => new Date(issue.created_at).toDateString() === today
  ).length;

  const updatedToday = issues.filter(
    (issue) => new Date(issue.updated_at).toDateString() === today
  ).length;

  const dueSoon = issues.filter((issue) => {
    if (!issue.due_date || issue.status === "done") return false;

    const days = Math.ceil(
      (new Date(issue.due_date).getTime() - Date.now()) /
        (1000 * 60 * 60 * 24)
    );

    return days >= 0 && days <= 7;
  }).length;

  if (isLoading) return <div className="p-6">Loading...</div>;

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard name="Completed" icon="done" data={completed} />
        <StatCard name="Created today" icon="created" data={createdToday} />
        <StatCard name="Updated today" icon="updated" data={updatedToday} />
        <StatCard name="Due soon" icon="due" data={dueSoon} />
      </div>

      {/*overview */}
      <div className="rounded-lg border border-app-border bg-app-card p-5">
        <h3 className="mb-5 font-semibold text-text-main">
          Status overview
        </h3>

        {["backlog", "todo", "in_progress", "in_review", "done"].map(
          (status) => {
            const count = issues.filter(
              (issue) => issue.status === status
            ).length;

            return (
              <div key={status} className="mb-4">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-text-muted">
                    {status.replace("_", " ")}
                  </span>
                  <span>{count}</span>
                </div>

                <div className="h-2 rounded-full bg-app-hover">
                  <div
                    className="h-2 rounded-full bg-app-brand"
                    style={{
                      width: `${
                        issues.length ? (count / issues.length) * 100 : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            );
          }
        )}
      </div>
    </div>
  );
};