import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activeSprint } from "../api/sprintsApi";
import { useToastStore } from "../../../stores/useToastStore";
export const useActivateSprint = () => {
  const queryClient = useQueryClient();

  const {addToast} = useToastStore();

  const { mutate: mutateActivateSprint, isPending } = useMutation({
    mutationFn: activeSprint,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["sprints"],
      });
      addToast("Sprint started Succesfully !", "success", 5000);
    },

    onError: () => {
      const message = "There is already an active sprint !"
      addToast(message, "warning", 5000);
    },
  });

  return {
    mutateActivateSprint,
    isPending,
  };
};