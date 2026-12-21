import { useState } from "react";
import { useParams } from "react-router-dom";

import { useCreateSprint } from "../hooks/useCreateSprint";

interface CreateSprintModalProps {
  onSuccess: () => void;
}

export const CreateSprintModal = ({ onSuccess }: CreateSprintModalProps) => {
  const { mutateCreateSprint } = useCreateSprint();
  const { projectSlug = "" } = useParams();

  const [sprintFormData, setSprintFormData] = useState({
    name: "",
    goal: "",
    starts_at: "",
    ends_at: "",
  });

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleCreateSprint = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    mutateCreateSprint(
      { projectSlug, sprintFormData },
      {onSuccess},
    );
  };

  return (
    <form
      onSubmit={handleCreateSprint}
      className="flex flex-col gap-3 border-app-border"
    >
      <input
        type="text"
        required
        value={sprintFormData.name}
        onChange={(e) =>
          setSprintFormData({
            ...sprintFormData,
            name: e.target.value,
          })
        }
        placeholder="Sprint name..."
        className="border p-2 border-app-border rounded-md"
      />

      <input
        type="text"
        value={sprintFormData.goal}
        onChange={(e) =>
          setSprintFormData({
            ...sprintFormData,
            goal: e.target.value,
          })
        }
        placeholder="Set sprint goal"
        className="border p-2 border-app-border rounded-md"
      />

      <div className="flex flex-col gap-1">
        <label className="text-sm text-text-muted">Start date</label>
        <input
          type="date"
          required
          min={minDate}
          value={sprintFormData.starts_at}
          onChange={(e) =>
            setSprintFormData({
              ...sprintFormData,
              starts_at: e.target.value,
              ends_at:
                sprintFormData.ends_at &&
                sprintFormData.ends_at < e.target.value
                  ? ""
                  : sprintFormData.ends_at,
            })
          }
          className="border p-2 border-app-border rounded-md"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-text-muted">End date</label>
        <input
          type="date"
          required
          min={sprintFormData.starts_at || minDate}
          value={sprintFormData.ends_at}
          onChange={(e) =>
            setSprintFormData({
              ...sprintFormData,
              ends_at: e.target.value,
            })
          }
          className="border p-2 border-app-border rounded-md"
        />
      </div>

      <button type="submit" className="bg-app-button p-2 mt-2 rounded-lg">
        Create Sprint
      </button>
    </form>
  );
};
