import { useMutation } from "@tanstack/react-query";
import { createIssue } from "../api/issuesApi";

export const useCreateIssue = () => {
    const {mutate: mutateCreateIssue, isPending} = useMutation({
        mutationFn: createIssue
    });

    return{
        mutateCreateIssue,
        isPending
    }
}