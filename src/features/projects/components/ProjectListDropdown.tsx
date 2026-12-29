import { useParams } from "react-router-dom";
import { Dropdown } from "../../../components/ui/Dropdown";
import { Icon } from "../../../components/ui/Icon";
import { SearchBar } from "../../../components/ui/SearchBar";

import type { Project } from "../types/projectTypes";

interface ProjectListDropdownProps {
  projects: Project[];
  selectedProject?: string;
  onSelect: (project: Project) => void;
}

export const ProjectListDropdown = ({
  projects,
  selectedProject,
  onSelect,
}: ProjectListDropdownProps) => {
  const {projectSlug = ""} = useParams();
  const activeProject = projects.find((project) => project.slug === projectSlug);
  const selected = projects.find((project) => project.slug === selectedProject);

  return (
    <Dropdown
      id="project-list-dropdown"
      triggerClassName="outline-none"
      dropdownClassName="absolute left-0 top-full z-50 mt-2 w-64 max-h-64 overflow-y-scroll scrollbar-none rounded-lg border border-app-border bg-app-card shadow-xl"
      trigger={
        <div className="flex items-center gap-2 rounded-lg border border-app-border bg-app-input-bg px-3 py-2 text-sm hover:bg-app-hover transition-colors">
          <Icon name="project" className="size-4 text-text-muted" />

          <span className="max-w-40 truncate font-medium text-text-main">
            {activeProject?.key || selected?.key || "Select project"}
          </span>
        </div>
      }
    >
      <div className="flex flex-col gap-1" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-app-card">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-text-ghost">
            Projects
          </p>

          <SearchBar
            iconClassName="size-4 left-1"
            inputClassName="text-sm pl-6 py-2 w-full border-none rounded-none"
            placeholder="Search Projects..."
          />
        </div>

        {projects.length === 0 ? (
          <p className="px-3 py-4 text-center text-sm text-text-muted">
            No projects found
          </p>
        ) : (
          projects.map((project) => {
            const isSelected = project.slug === selectedProject;

            return (
              <button
                key={project.id}
                type="button"
                onClick={() => onSelect(project)}
                className={`flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition-colors ${
                  isSelected
                    ? "bg-blue-900/30 border-l-2 border-blue-500 text-text-main"
                    : "text-text-muted hover:bg-app-hover hover:text-text-main"
                }`}
              >
                <Icon name="project" className="size-4 shrink-0" />

                <span className="min-w-0 flex-1 truncate">
                  {`${project.name} (${project.key})`}
                </span>

                {isSelected && (
                  <Icon
                    name="project"
                    className="size-4 shrink-0 text-blue-500"
                  />
                )}
              </button>
            );
          })
        )}
      </div>
    </Dropdown>
  );
};
