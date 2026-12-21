import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createSprint } from "../api/sprintsApi"

export const useCreateSprint = () => {
    const queryClient = useQueryClient();
    const {mutate: mutateCreateSprint, isPending} = useMutation({
        mutationFn: createSprint,
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ["sprints"]});
        }
    });

    return {
        mutateCreateSprint,
        isPending
    }
}