import { useQuery } from "@tanstack/react-query"
import { getIssues } from "../api/issuesApi"

export const useGetIssues = (slug: string) => {
    const {data: issuesData, isLoading} = useQuery({
        queryKey: ["issues"],
        queryFn: () => getIssues(slug)
    });

    return {
        issuesData,
        isLoading
    }
}