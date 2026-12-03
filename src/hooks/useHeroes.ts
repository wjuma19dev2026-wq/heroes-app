import { useQuery } from "@tanstack/react-query"
import { getHeroes } from "@/actions"

export const useHeroes = () => {

	const { data, isLoading, error, isFetching } = useQuery({
		queryKey: ['heroes'],
		queryFn: getHeroes,
		staleTime: 60_000
	})

	return { data, isLoading, error, isFetching }
}