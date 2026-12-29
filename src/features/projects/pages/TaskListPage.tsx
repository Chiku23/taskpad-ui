
import { useParams } from "react-router-dom";
import { useGetIssues } from "../../issues/hooks/useGetIssues";
import type { IssueResponse } from "../../issues/types/issueTypes";

export const TaskListPage = () => {
  const { projectSlug = "" } = useParams();
  const { issuesData } = useGetIssues(projectSlug);

  const issues: IssueResponse[] = issuesData?.data?.issues ?? [];

  return (
    <div className="w-full">
      <div className="mb-5">
        <h1 className="text-2xl font-semibold text-text-main">
          All issues
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          {issues.length} issues
        </p>
      </div>

      <div className="overflow-x-auto border border-app-border">
        <table className="w-full text-left text-sm">
          <thead className="bg-app-card text-text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Key</th>
              <th className="px-4 py-3 font-medium">Title</th>
              <th className="px-4 py-3 font-medium">Assignee</th>
              <th className="px-4 py-3 font-medium">Priority</th>
              <th className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-app-border">
            {issues.length > 0 ? (
              issues.map((issue) => (
                <tr
                  key={issue.id}
                  className="hover:bg-app-hover transition-colors"
                >
                  <td className="whitespace-nowrap px-4 py-3 text-text-muted">
                    {issue.code}
                  </td>

                  <td className="min-w-52 px-4 py-3 font-medium text-text-main">
                    {issue.title}
                  </td>

                  <td className="px-4 py-3 text-text-muted">
                    {issue.assignees?.length
                      ? issue.assignees.map((user) => user.name).join(", ")
                      : "Unassigned"}
                  </td>

                  <td className="px-4 py-3 capitalize text-text-muted">
                    {issue.priority}
                  </td>

                  <td className="px-4 py-3">
                    <span className="rounded-md bg-app-hover px-2 py-1 text-xs font-medium capitalize text-text-main">
                      {issue.status.replace("_", " ")}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-10 text-center text-text-muted"
                >
                  No issues found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
