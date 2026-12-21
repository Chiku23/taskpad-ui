import { useMutation } from "@tanstack/react-query"
import { deleteSprint } from "../api/sprintsApi"

export const useDeleteSprint = () => {
    const {mutate: mutateDeleteSprint} = useMutation({
        mutationFn: deleteSprint
    });

    return {
        mutateDeleteSprint
    }
}