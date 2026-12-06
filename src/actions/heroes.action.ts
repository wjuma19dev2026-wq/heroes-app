import axiosClient from "@/api/axiosClient"
import type { HeroesResponse } from "@/interfaces/hero-response.interface"

const SERVER_URL = import.meta.env.VITE_SERVER_URL

export const getHeroes = async (): Promise<HeroesResponse> => {
	const { data } = await axiosClient.get<HeroesResponse>('/heroes')
	data.heroes = data.heroes.map(hero => ({...hero, image: `${SERVER_URL}/images/${hero.image}` }))
	return data
}