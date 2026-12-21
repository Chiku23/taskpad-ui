import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateSprint } from "../api/sprintsApi";

export const useUpdateSprint = () => {
    const queryClient = useQueryClient();
    const {mutate: mutateUpdateSprint, isPending} = useMutation({
        mutationFn: updateSprint,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["sprints"]})
        }
    });

    return {
        mutateUpdateSprint,
        isPending
    }
}