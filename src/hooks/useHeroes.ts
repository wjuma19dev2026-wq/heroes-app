import { useQuery } from "@tanstack/react-query"
import { getHeroes } from "@/actions"

export const useHeroes = () => {
	return useQuery({
		queryKey: ['heroes'],
		queryFn: getHeroes,
		staleTime: 60_000
	})
}