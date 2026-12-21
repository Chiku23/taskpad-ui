import { useQuery } from "@tanstack/react-query";
import { getSprints } from "../api/sprintsApi";

export const useGetSprints = (projectSlug: string) => {
    const {data: sprintsData, isLoading} = useQuery({
        queryKey: ["sprints"],
        queryFn: () => getSprints(projectSlug)
    });

    return {
        sprintsData,
        isLoading
    }
}