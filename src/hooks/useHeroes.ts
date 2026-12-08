import { useQuery } from "@tanstack/react-query"
import { getHeroes } from "@/actions"

type Props = {
	category?: string,
	offset?: number,
	limit?: number 
}

export const useHeroes = ({ category='', offset, limit }: Props ) => {
	return useQuery({
		queryKey: ['heroes',{ offset, limit, category}],
		queryFn: () => getHeroes({ category, offset, limit }),
		staleTime: 60_000
	})
}