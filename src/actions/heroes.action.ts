import axiosClient from '@/api/axiosClient'
import type { HeroesResponse } from '@/interfaces/hero-response.interface'

const SERVER_URL = import.meta.env.VITE_SERVER_URL

type Props = {
	category: string
	limit?: number
	offset?: number
}

export const getHeroes = async ({ offset, limit, category }: Props): Promise<HeroesResponse> => {
	const { data } = await axiosClient.get<HeroesResponse>('/heroes', {
		params: {
			category,
			offset,
			limit,
		},
	})

	data.heroes = data.heroes.map((hero) => ({
		...hero,
		image: `${SERVER_URL}/images/${hero.image}`,
	}))

	console.log(data)
	return data
}
