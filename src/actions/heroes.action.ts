import axiosClient from "@/api/axiosClient"

export const getHeroes = async () => {
	const { data } = await axiosClient.get('/heroes')
	return data
}