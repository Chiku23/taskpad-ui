
import { useState } from "react";
import { useParams } from "react-router-dom";

import { Button } from "../../../components/ui/Button";
import { Input } from "../../../components/ui/Input";
import { TaskPill } from "../../../components/ui/SelectPill";
import { SearchBar } from "../../../components/ui/SearchBar";

import { ProjectListDropdown } from "../../projects/components/ProjectListDropdown";

import type { Project } from "../../projects/types/projectTypes";
import type {
  Issue,
  IssuePriority,
  IssueStatus,
  IssueType,
} from "../types/issueTypes";

import { useCreateIssue } from "../hooks/useCreateIssue";

interface CreateTaskModalProps {
  onSuccess: () => void;
  projectData: Project[];
  isLoading: boolean;
}

export const CreateTaskModal = ({
  onSuccess,
  projectData,
  isLoading,
}: CreateTaskModalProps) => {
  // Basic fields
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Issue properties
  const [type, setType] = useState<IssueType>("task");
  const [status, setStatus] = useState<IssueStatus>("backlog");
  const [priority, setPriority] = useState<IssuePriority>("medium");

  // Additional fields
  const [storyPoints, setStoryPoints] = useState<number | null>(null);
  const [assignee, setAssignee] = useState<number[]>([]);
  const [parent, setParent] = useState<number | null>(null);
  const [sprintId, setSprintId] = useState<number | null>(null);
  const [labelIds, setLabelIds] = useState<number[]>([]);
  const [dueDate, setDueDate] = useState("");

  // Project selection
  const { projectSlug = "" } = useParams();

  const [selectedProject, setSelectedProject] = useState(projectSlug);

  const { mutateCreateIssue, isPending } = useCreateIssue();

  const activeProject = projectData.find(
    (project) => project.slug === (selectedProject || projectSlug),
  );

  const priorities: IssuePriority[] = [
    "highest",
    "high",
    "medium",
    "low",
    "lowest",
  ];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const slug = selectedProject || projectSlug;

    const issueData: Issue = {
      title: title.trim(),
      description: description.trim() || null,
      type,
      status,
      priority,
      story_points: storyPoints,
      due_date: dueDate || null,
      parent_id: parent,
      sprint_id: sprintId,
      assignee_ids: assignee,
      label_ids: labelIds,
    };

    mutateCreateIssue({
      slug,
      issueData,
    });

    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="px-5 py-5">
        <div className="flex flex-col gap-5">

          {/* Project */}
          <ProjectListDropdown
            selectedProject={selectedProject || projectSlug}
            projects={projectData}
            onSelect={(project) => setSelectedProject(project.slug)}
          />

          {/* Title */}
          <Input
            label="Title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give a title..."
          />

          {/* Description */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium text-text-main">
              Description
            </label>

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add a description..."
              rows={4}
              className="w-full resize-y rounded-lg border border-app-border bg-app-input-bg px-3 py-2 text-sm text-text-main outline-none placeholder:text-text-ghost transition-colors focus:border-blue-500"
            />
          </div>

          <div className="border-t border-app-border" />

          {/* Task Properties */}
          <div className="relative z-20">
            <div className="flex flex-wrap gap-3">

              {/* Assignee */}
              <TaskPill
                id="create-task-assignee"
                label={assignee.length ? `${assignee.length} assigned` : "Unassigned"}
                icon="user"
              >
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => setAssignee([])}
                    className="rounded-md px-3 py-2 text-left text-sm text-text-main hover:bg-app-hover"
                  >
                    Unassigned
                  </button>
                </div>
              </TaskPill>

              {/* Parent */}
              <TaskPill
                id="create-task-parent"
                label={parent ? `Parent #${parent}` : "Parent"}
                icon="zap"
              >
                <div
                  className="p-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="number"
                    value={parent ?? ""}
                    onChange={(e) =>
                      setParent(e.target.value ? Number(e.target.value) : null)
                    }
                    placeholder="Parent task ID..."
                    className="w-full text-sm text-text-main outline-none focus:border-blue-500"
                  />
                </div>
              </TaskPill>

              {/* Issue Type */}
              <TaskPill
                id="create-task-type"
                label={type}
                icon="user"
              >
                <div className="flex flex-col gap-1">
                  {(["epic", "story", "task", "bug", "subtask"] as IssueType[]).map(
                    (item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setType(item)}
                        className={`rounded-md px-3 py-2 text-left text-sm capitalize hover:bg-app-hover ${
                          type === item
                            ? "bg-app-hover text-text-main"
                            : "text-text-muted"
                        }`}
                      >
                        {item}
                      </button>
                    ),
                  )}
                </div>
              </TaskPill>

              {/* Status */}
              <TaskPill
                id="create-task-status"
                label={status.replace("_", " ")}
                icon="done"
              >
                <div className="flex flex-col gap-1">
                  {(
                    ["backlog", "todo", "in_progress", "in_review", "done"] as IssueStatus[]
                  ).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setStatus(item)}
                      className={`rounded-md px-3 py-2 text-left text-sm capitalize hover:bg-app-hover ${
                        status === item
                          ? "bg-app-hover text-text-main"
                          : "text-text-muted"
                      }`}
                    >
                      {item.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </TaskPill>

              {/* Priority */}
              <TaskPill
                id="create-task-priority"
                label={priority}
                icon="equal"
                isActive
              >
                <div className="flex flex-col gap-1">
                  {priorities.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPriority(item)}
                      className={`rounded-md px-3 py-2 text-left text-sm capitalize hover:bg-app-hover ${
                        priority === item
                          ? "bg-app-hover text-text-main"
                          : "text-text-muted"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </TaskPill>

              {/* Story Points */}
              <TaskPill
                id="create-task-story-points"
                label={storyPoints !== null ? `${storyPoints} points` : "Story points"}
                icon="chart"
              >
                <div
                  className="w-40 p-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="number"
                    min="0"
                    value={storyPoints ?? ""}
                    onChange={(e) =>
                      setStoryPoints(
                        e.target.value ? Number(e.target.value) : null,
                      )
                    }
                    placeholder="Story points"
                    className="w-full rounded-md border border-app-border bg-app-card px-2 py-2 text-sm text-text-main outline-none"
                  />
                </div>
              </TaskPill>

              {/* Due Date */}
              <TaskPill
                id="create-task-due-date"
                label={dueDate || "Due date"}
                icon="calender"
              >
                <div
                  className="w-56 p-2"
                  onClick={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                >
                  <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    className="w-full rounded-md border border-app-border bg-app-card px-2 py-2 text-sm text-text-main"
                  />

                  {dueDate && (
                    <button
                      type="button"
                      onClick={() => setDueDate("")}
                      className="mt-2 text-xs text-text-muted hover:text-text-main"
                    >
                      Clear date
                    </button>
                  )}
                </div>
              </TaskPill>

              {/* Labels */}
              <TaskPill
                id="add-label"
                label={labelIds.length ? `${labelIds.length} labels` : "Labels"}
                icon="tag"
              >
                <div
                  className="w-64 p-2"
                  onClick={(e) => e.stopPropagation()}
                  onMouseDown={(e) => e.stopPropagation()}
                >
                  <SearchBar
                    inputClassName="pl-8 py-1 text-sm"
                    iconClassName="size-4 left-6"
                    placeholder="Search Labels..."
                  />
                </div>
              </TaskPill>

            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-0 flex items-center gap-3 border-t border-app-border bg-app-card px-5 py-4">
        <div className="ml-auto flex gap-2">
          <Button
            type="button"
            onClick={onSuccess}
            className="rounded-lg border border-app-border px-4 py-2 text-sm hover:bg-app-hover"
          >
            Cancel
          </Button>

          <Button
            type="submit"
            disabled={!title.trim() || isPending || isLoading || !activeProject}
            className="rounded-lg bg-app-button px-5 py-2 text-sm font-medium text-black hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? "Creating..." : "Create task"}
          </Button>
        </div>
      </div>
    </form>
  );
};
