import { useQuery } from "@tanstack/react-query"
import { getSprint } from "../api/sprintsApi"

export const useGetSprint = (sprintId: number) => {
    const {data: sprintData, isLoading} = useQuery({
        queryKey: ["sprint"],
        queryFn: () => getSprint(sprintId)
    });

    return{
        sprintData,
        isLoading
    }
}