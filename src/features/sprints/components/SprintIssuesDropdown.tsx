interface SprintIssuesDropdownProps {
  sprintId: number;
}

export const SprintIssuesDropdown = ({
  sprintId,
}: SprintIssuesDropdownProps) => {
  return (
    <div className="px-4 py-3 border-t border-app-border">
      <div className="flex flex-col gap-2">
        {/* sample tasks */}
        <div>task1</div>
        <div>task2</div>
        <div>task3</div>
      </div>
    </div>
  );
};