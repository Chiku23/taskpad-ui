import { useState } from "react";
import { useParams } from "react-router-dom";

import { SearchBar } from "../../../components/ui/SearchBar";
import { Icon } from "../../../components/ui/Icon";
import { Button } from "../../../components/ui/Button";

import { useModalStore } from "../../../stores/useModalStore";

import { useGetSprints } from "../../sprints/hooks/useGetSprints";
import { useActivateSprint } from "../../sprints/hooks/useActiveSprint";
import { SprintIssuesDropdown } from "../../sprints/components/SprintIssuesDropdown";

import { useGetProjects } from "../hooks/useGetProjects";
import { useGetIssues } from "../../issues/hooks/useGetIssues";

import { formatDate } from "../../../utils/formatDate";

const getDaysLeft = (endDate: string) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const end = new Date(`${endDate}T00:00:00`);
  end.setHours(0, 0, 0, 0);

  return Math.max(
    0,
    Math.ceil((end.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)),
  );
};

export const BacklogPage = () => {
  const [expandedSprints, setExpandedSprints] = useState<
    Record<number, boolean>
  >({});

  const { openModal } = useModalStore();

  const { projectSlug = "", orgSlug = "" } = useParams();

  const { mutateActivateSprint } = useActivateSprint();

  const { sprintsData } = useGetSprints(projectSlug);
  const currentSprints = sprintsData?.data?.sprints || [];

  const { projectsData, isLoading } = useGetProjects(orgSlug);
  const projects = projectsData?.data?.projects || [];

  const { issuesData } = useGetIssues(projectSlug);

  const backlogIssues =
    issuesData?.data?.issues?.filter((issue) => issue.sprint_id === null) ?? [];

  const toggleSprint = (sprintId: number) => {
    setExpandedSprints((prev) => ({
      ...prev,
      [sprintId]: !(prev[sprintId] ?? true),
    }));
  };

  const handleActivateSprint = (sprintId: number) => {
    mutateActivateSprint(sprintId);
  };

  const handleCreateIssue = () => {
    openModal({
      activeModal: "create_task",
      modalData: { projects, isLoading },
    });
  };

  return (
    <div className="w-full">
      <h1 className="text-2xl font-semibold mb-5">Backlog</h1>

      <div className="flex flex-wrap items-center gap-4 w-full border-b pb-4 border-app-border">
        <SearchBar
          inputClassName="w-full pl-10 py-2"
          placeholder="Search..."
          iconClassName="size-5 left-2"
        />

        <Button className="flex items-center gap-2 p-2 rounded-lg">
          <span className="hidden md:block text-sm">Quick filters</span>
          <Icon name="filter" size={16} />
        </Button>

        <Button
          onClick={() => openModal("create_sprint")}
          className="flex items-center gap-2 p-2 bg-app-button text-black rounded-lg"
        >
          <span className="hidden md:block text-sm">Create Sprint</span>
          <Icon name="plus" size={16} />
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* sprint list section */}
        <div className="my-5 flex flex-col gap-4">
          {currentSprints.length > 0 ? (
            currentSprints.map((sprint) => {
              const isExpanded = expandedSprints[sprint.id] ?? true;

              return (
                <section
                  key={sprint.id}
                  className="border border-app-border rounded-lg overflow-hidden"
                >
                  {/* Sprint header */}
                  <div
                    onClick={() => toggleSprint(sprint.id)}
                    className="flex items-center justify-between gap-3 p-3 bg-app-card cursor-pointer hover:bg-app-hover transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon
                        name={isExpanded ? "angleDown" : "angleRight"}
                        size={18}
                      />

                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 min-w-0">
                        <h3 className="font-medium text-text-main">
                          {sprint.name}
                        </h3>

                        <span className="text-xs text-text-ghost">
                          {formatDate(sprint.starts_at)}
                          {" - "}
                          {formatDate(sprint.ends_at)}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      {sprint.status === "planned" && (
                        <>
                          <span className="text-xs px-3 py-1 rounded-full bg-yellow-500/15 text-yellow-600">
                            Planned
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleActivateSprint(sprint.id);
                            }}
                            className="px-3 py-2 rounded-lg bg-app-button text-black text-sm font-medium hover:opacity-80 transition-opacity"
                          >
                            Start sprint
                          </button>
                        </>
                      )}

                      {sprint.status === "active" && (
                        <>
                          <span className="text-xs px-3 py-1 rounded-full bg-green-500/15 text-green-500">
                            Active
                          </span>

                          <span className="text-sm font-medium text-green-500">
                            {getDaysLeft(sprint.ends_at)} days left
                          </span>
                        </>
                      )}

                      {sprint.status === "completed" && (
                        <span className="text-xs px-3 py-1 rounded-full bg-gray-500/15 text-text-muted">
                          Completed
                        </span>
                      )}
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="border-t border-app-border">
                      {/* Sprint issues */}
                      <SprintIssuesDropdown sprintId={sprint.id} />

                      {/* Create issue */}
                      <div className="border-t border-app-border px-3 py-3">
                        <button
                          type="button"
                          onClick={handleCreateIssue}
                          className="flex items-center gap-2 text-sm text-text-muted hover:text-text-main transition-colors"
                        >
                          <Icon name="plus" size={16} />
                          Create issue
                        </button>
                      </div>
                    </div>
                  )}
                </section>
              );
            })
          ) : (
            <div className="border border-dashed border-app-border rounded-lg p-8 text-center">
              <p className="text-text-muted text-sm">No active sprints yet</p>

              <button
                type="button"
                onClick={() => openModal("create_sprint")}
                className="mt-3 text-sm font-medium text-text-main hover:underline"
              >
                Create your first sprint
              </button>
            </div>
          )}
        </div>

        {/* Backlog task section */}
        <div className="my-5 flex flex-col border border-app-border rounded-lg overflow-hidden">
          <div className="p-3 bg-app-card border-b border-app-border">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Backlog</h3>
              <span className="text-xs text-text-muted">
                {backlogIssues.length} issues
              </span>
            </div>
          </div>

          <div className="divide-y divide-app-border">
            {backlogIssues.length > 0 ? (
              backlogIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-app-hover transition-colors"
                >
                  <div className="min-w-0">
                    <p className="text-xs text-text-muted">{issue.code}</p>
                    <p className="text-sm font-medium text-text-main truncate">
                      {issue.title}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="text-xs text-text-muted capitalize">
                      {issue.priority}
                    </span>

                    <span className="rounded-md bg-app-hover px-2 py-1 text-xs text-text-muted capitalize">
                      {issue.status.replace("_", " ")}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="p-5 text-center text-sm text-text-muted">
                No issues in backlog.
              </p>
            )}
          </div>

          <div className="border-t border-app-border px-3 py-3">
            <button
              type="button"
              onClick={handleCreateIssue}
              className="flex items-center gap-2 text-sm text-text-muted hover:text-text-main transition-colors"
            >
              <Icon name="plus" size={16} />
              Create issue
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
