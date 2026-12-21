import { useMutation } from "@tanstack/react-query"
import { completeSprint } from "../api/sprintsApi"

export const useCompleteSprint = () => {
    const {mutate: mutateCompleteSprint, isPending} = useMutation({
        mutationFn: completeSprint
    });

    return {
        mutateCompleteSprint,
        isPending
    }
}